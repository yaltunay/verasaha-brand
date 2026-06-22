/**
 * Lightweight smoke check for generated design token artifacts.
 */
const fs = require("fs");
const path = require("path");

const repoRoot = path.resolve(__dirname, "..");

const requiredCssVars = [
  "--vs-sys-color-primary",
  "--vs-sys-color-on-surface",
  "--vs-sys-color-surface-container",
  "--vs-sys-color-success",
  "--vs-sys-color-warning",
  "--vs-sys-color-info",
  "--vs-sys-shape-corner-medium",
  "--vs-sys-space-4",
  "--vs-sys-type-font-family",
  "--vs-blue",
  "--vs-dark",
  "--vs-bg",
];

const requiredDartSymbols = [
  "VeraSahaColorLight",
  "VeraSahaColorDark",
  "VeraSahaShape",
  "VeraSahaSpace",
  "VeraSahaType",
  "VeraSahaLegacyColors",
  "primary",
  "onSurface",
  "success",
  "warning",
  "info",
];

const files = {
  css: path.join(repoRoot, "assets", "verasaha.css"),
  dart: path.join(repoRoot, "exports", "flutter", "verasaha_tokens.dart"),
  tailwind: path.join(repoRoot, "exports", "tailwind", "vs-preset.js"),
  tailwindJson: path.join(repoRoot, "exports", "tailwind", "verasaha-tailwind-tokens.json"),
  source: path.join(repoRoot, "config", "design-tokens.json"),
};

function fail(message) {
  console.error(`❌ ${message}`);
  process.exit(1);
}

function main() {
  for (const [label, filePath] of Object.entries(files)) {
    if (!fs.existsSync(filePath)) {
      fail(`Missing ${label} file: ${filePath}`);
    }
  }

  const css = fs.readFileSync(files.css, "utf8");
  if (!css.includes("GENERATED FILE")) {
    fail("assets/verasaha.css is missing generated banner");
  }
  if (!css.includes(":root,") || !css.includes('[data-theme="dark"]')) {
    fail("assets/verasaha.css must define :root/light and dark selectors");
  }
  for (const varName of requiredCssVars) {
    if (!css.includes(varName)) {
      fail(`assets/verasaha.css missing ${varName}`);
    }
  }

  const dart = fs.readFileSync(files.dart, "utf8");
  if (!dart.includes("GENERATED FILE")) {
    fail("exports/flutter/verasaha_tokens.dart is missing generated banner");
  }
  for (const symbol of requiredDartSymbols) {
    if (!dart.includes(symbol)) {
      fail(`verasaha_tokens.dart missing symbol: ${symbol}`);
    }
  }

  const tokens = JSON.parse(fs.readFileSync(files.source, "utf8"));
  if (!tokens.themes?.light?.sys?.color?.primary) {
    fail("config/design-tokens.json missing light.sys.color.primary");
  }
  if (!tokens.themes?.dark?.sys?.color?.["on-surface"]) {
    fail("config/design-tokens.json missing dark.sys.color.on-surface");
  }

  console.log("✅ Token artifact smoke check passed");
}

main();
