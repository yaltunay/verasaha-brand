/**
 * VeraSaha design token generator.
 * Source: config/design-tokens.json
 * Outputs: assets/verasaha.css, exports/flutter/verasaha_tokens.dart, exports/tailwind/vs-preset.js
 */
const fs = require("fs");
const path = require("path");

const repoRoot = path.resolve(__dirname, "..");
const tokensPath = path.join(repoRoot, "config", "design-tokens.json");

const GENERATED_BANNER = [
  "/*",
  " * GENERATED FILE — DO NOT EDIT MANUALLY",
  " * Source: config/design-tokens.json",
  " * Regenerate: npm run build:tokens",
  " */",
  "",
].join("\n");

const DART_BANNER = [
  "// GENERATED FILE — DO NOT EDIT MANUALLY",
  "// Source: config/design-tokens.json",
  "// Regenerate: npm run build:tokens",
  "",
].join("\n");

function loadTokens() {
  const raw = fs.readFileSync(tokensPath, "utf8");
  return JSON.parse(raw);
}

function cssVarName(category, key) {
  return `--vs-sys-${category}-${key}`;
}

function emitColorBlock(colors, indent = "  ") {
  return Object.entries(colors)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${indent}${cssVarName("color", key)}: ${value};`)
    .join("\n");
}

function emitLegacyBlock(legacy, indent = "  ") {
  return Object.entries(legacy)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${indent}${key}: ${value};`)
    .join("\n");
}

function emitShapeBlock(shape, indent = "  ") {
  return Object.entries(shape)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${indent}${cssVarName("shape", key)}: ${value};`)
    .join("\n");
}

function emitSpaceBlock(space, indent = "  ") {
  return Object.entries(space)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([key, value]) => `${indent}${cssVarName("space", key)}: ${value};`)
    .join("\n");
}

function emitTypeBlock(type, indent = "  ") {
  return Object.entries(type)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${indent}${cssVarName("type", key)}: ${value};`)
    .join("\n");
}

function buildThemeBlock(themeName, themeData, sharedSys) {
  const lines = [];
  lines.push(`/* ${themeName} theme */`);
  lines.push(emitColorBlock(themeData.sys.color));
  lines.push("");
  lines.push(emitLegacyBlock(themeData.legacy));
  lines.push("");
  lines.push(emitShapeBlock(sharedSys.shape));
  lines.push("");
  lines.push(emitSpaceBlock(sharedSys.space));
  lines.push("");
  lines.push(emitTypeBlock(sharedSys.type));
  return lines.join("\n");
}

function generateCss(tokens) {
  const light = tokens.themes.light;
  const dark = tokens.themes.dark;
  const shared = tokens.sys;

  const lightBlock = buildThemeBlock("Light", light, shared);
  const darkBlock = buildThemeBlock("Dark", dark, shared);

  return [
    GENERATED_BANNER,
    ":root,",
    '[data-theme="light"] {',
    lightBlock,
    "}",
    "",
    '[data-theme="dark"] {',
    darkBlock,
    "}",
    "",
  ].join("\n");
}

function hexToFlutterColor(hex) {
  const normalized = hex.replace("#", "").toUpperCase();
  if (normalized.length !== 6 && normalized.length !== 8) {
    throw new Error(`Unsupported color format for Flutter export: ${hex}`);
  }
  return `0xFF${normalized.slice(0, 6)}`;
}

function dartConst(name, hex) {
  return `  static const Color ${name} = Color(${hexToFlutterColor(hex)});`;
}

function emitDartColorClass(className, colors) {
  const lines = [`abstract final class ${className} {`];
  for (const [key, value] of Object.entries(colors).sort(([a], [b]) => a.localeCompare(b))) {
    const dartKey = key.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    lines.push(dartConst(dartKey, value));
  }
  lines.push("}");
  return lines.join("\n");
}

function toDartMember(prefix, key) {
  const stripped =
    prefix && key.startsWith(`${prefix}-`) ? key.slice(prefix.length + 1) : key;
  const camel = stripped.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
  if (!prefix) {
    return camel;
  }
  if (/^\d/.test(camel)) {
    return `${prefix}${camel}`;
  }
  return `${prefix}${camel.charAt(0).toUpperCase()}${camel.slice(1)}`;
}

function emitDartDoubleClass(className, prefix, values) {
  const lines = [`abstract final class ${className} {`];
  for (const [key, value] of Object.entries(values).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))) {
    const dartKey = toDartMember(prefix, key);
    const numeric = parseFloat(String(value).replace("px", ""));
    lines.push(`  static const double ${dartKey} = ${numeric};`);
  }
  lines.push("}");
  return lines.join("\n");
}

function emitDartStringClass(className, prefix, values) {
  const lines = [`abstract final class ${className} {`];
  for (const [key, value] of Object.entries(values).sort(([a], [b]) => a.localeCompare(b))) {
    const dartKey = toDartMember(prefix, key);
    lines.push(`  static const String ${dartKey} = '${value.replace(/'/g, "\\'")}';`);
  }
  lines.push("}");
  return lines.join("\n");
}

function generateDartClean(tokens) {
  const light = tokens.themes.light.sys.color;
  const dark = tokens.themes.dark.sys.color;
  const { shape, space, type } = tokens.sys;

  function legacyDartLines(themeLabel, legacy) {
    return Object.entries(legacy)
      .filter(([, value]) => value.startsWith("#"))
      .map(([key, value]) => {
        const raw = key.replace(/^--vs-/, "");
        const dartKey = raw.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
        return `  static const Color ${themeLabel}${dartKey.charAt(0).toUpperCase()}${dartKey.slice(1)} = Color(${hexToFlutterColor(value)});`;
      });
  }

  return [
    DART_BANNER,
    'import "dart:ui" show Color;',
    "",
    "/// VeraSaha Standard Material 3 Theme — generated token export.",
    "/// Consumer wiring (ThemeData / ColorScheme) is a separate migration task.",
    "",
    emitDartColorClass("VeraSahaColorLight", light),
    "",
    emitDartColorClass("VeraSahaColorDark", dark),
    "",
    emitDartDoubleClass("VeraSahaShape", "corner", shape),
    "",
    emitDartDoubleClass("VeraSahaSpace", "space", space),
    "",
    emitDartStringClass("VeraSahaType", "", type),
    "",
    "/// Legacy alias colors for gradual consumer migration.",
    "abstract final class VeraSahaLegacyColors {",
    ...legacyDartLines("light", tokens.themes.light.legacy),
    ...legacyDartLines("dark", tokens.themes.dark.legacy),
    "",
    `  static const String brandGradient = '${tokens.ref.gradient.brand}';`,
    "}",
    "",
  ].join("\n");
}

function generateTailwindPreset(tokens) {
  const light = tokens.themes.light.sys.color;
  const shape = tokens.sys.shape;
  const space = tokens.sys.space;

  const colorEntries = Object.fromEntries(
    Object.keys(light).map((key) => [
      key,
      `var(${cssVarName("color", key)})`,
    ])
  );

  const shapeEntries = Object.fromEntries(
    Object.entries(shape).map(([key, value]) => [
      key.replace(/^corner-/, ""),
      value,
    ])
  );

  const spaceEntries = Object.fromEntries(
    Object.entries(space).map(([key, value]) => [key, value])
  );

  const jsonExport = {
    generated: true,
    source: "config/design-tokens.json",
    colors: colorEntries,
    shape: shapeEntries,
    space: spaceEntries,
  };

  const presetJs = [
    "/**",
    " * GENERATED FILE — DO NOT EDIT MANUALLY",
    " * Source: config/design-tokens.json",
    " * Regenerate: npm run build:tokens",
    " */",
    "",
    "/** @type {import('tailwindcss').Config}['theme']} */",
    "module.exports = {",
    "  extend: {",
    "    colors: {",
    '      vs: {',
    "        sys: {",
    "          color: {",
    ...Object.keys(light)
      .sort()
      .map((key) => `            '${key}': 'var(${cssVarName("color", key)})',`),
    "          },",
    "        },",
    "      },",
    "    },",
    "    borderRadius: {",
    ...Object.entries(shape)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, value]) => {
        const tailwindKey = key.replace(/^corner-/, "vs-");
        return `      '${tailwindKey}': 'var(${cssVarName("shape", key)})',`;
      }),
    "    },",
    "    spacing: {",
    ...Object.entries(space)
      .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
      .map(([key, value]) => `      'vs-${key}': 'var(${cssVarName("space", key)})',`),
    "    },",
    "  },",
    "};",
    "",
  ].join("\n");

  return { presetJs, jsonExport };
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function writeFileEnsuringDir(filePath, content) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, content, "utf8");
}

function main() {
  const tokens = loadTokens();

  if (!tokens.themes?.light || !tokens.themes?.dark) {
    console.error("❌ design-tokens.json must define themes.light and themes.dark");
    process.exit(1);
  }

  const css = generateCss(tokens);
  const dart = generateDartClean(tokens);
  const { presetJs, jsonExport } = generateTailwindPreset(tokens);

  writeFileEnsuringDir(path.join(repoRoot, "assets", "verasaha.css"), css);
  writeFileEnsuringDir(path.join(repoRoot, "exports", "flutter", "verasaha_tokens.dart"), dart);
  writeFileEnsuringDir(path.join(repoRoot, "exports", "tailwind", "vs-preset.js"), presetJs);
  writeFileEnsuringDir(
    path.join(repoRoot, "exports", "tailwind", "verasaha-tailwind-tokens.json"),
    JSON.stringify(jsonExport, null, 2) + "\n"
  );

  console.log("✅ Generated assets/verasaha.css");
  console.log("✅ Generated exports/flutter/verasaha_tokens.dart");
  console.log("✅ Generated exports/tailwind/vs-preset.js");
  console.log("✅ Generated exports/tailwind/verasaha-tailwind-tokens.json");
}

main();
