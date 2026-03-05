const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const repoRoot = path.resolve(__dirname, "..");
const target = process.argv[2];
const clean = process.argv.includes("--clean");

if (!target) {
  console.log("Usage: node scripts/sync-flutter.js <flutter_project_path> [--clean]");
  process.exit(1);
}

const destRoot = path.join(target, "assets", "brand");

function rmrf(p) {
  if (fs.existsSync(p)) fs.rmSync(p, { recursive: true, force: true });
}

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src)) {
    const s = path.join(src, entry);
    const d = path.join(dst, entry);
    const st = fs.statSync(s);
    if (st.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

async function main() {
  if (clean) rmrf(destRoot);
  fs.mkdirSync(destRoot, { recursive: true });

  // assets/exports -> assets/brand/exports
  const exportsSrc = path.join(repoRoot, "assets", "exports");
  if (fs.existsSync(exportsSrc)) {
    copyDir(exportsSrc, path.join(destRoot, "exports"));
  }

  // assets/svg -> assets/brand/svg
  const svgSrc = path.join(repoRoot, "assets", "svg");
  if (fs.existsSync(svgSrc)) {
    copyDir(svgSrc, path.join(destRoot, "svg"));
  }

  // verasaha.css (opsiyonel, web/desktop için)
  const cssSrc = path.join(repoRoot, "assets", "verasaha.css");
  if (fs.existsSync(cssSrc)) {
    fs.copyFileSync(cssSrc, path.join(destRoot, "verasaha.css"));
  }

  // Flutter-specific adaptive foreground (transparent, icon only)
  const flutterDir = path.join(destRoot, "flutter");
  fs.mkdirSync(flutterDir, { recursive: true });

  const iconSvg = path.join(repoRoot, "assets", "svg", "verasaha-icon-master.svg");
  const adaptivePng = path.join(flutterDir, "adaptive_foreground.png");

  if (fs.existsSync(iconSvg)) {
    const size = 1024;
    const scale = 0.66;
    const iconSize = Math.round(size * scale);
    const iconBuf = await sharp(iconSvg)
      .resize({ width: iconSize, height: iconSize, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer();

    const base = sharp({
      create: {
        width: size,
        height: size,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      },
    });

    const left = Math.floor((size - iconSize) / 2);
    const top = Math.floor((size - iconSize) / 2);

    const buf = await base
      .composite([{ input: iconBuf, left, top }])
      .png()
      .toBuffer();

    fs.writeFileSync(adaptivePng, buf);
  } else {
    console.warn("⚠ verasaha-icon-master.svg not found; skipping adaptive_foreground.png generation");
  }

  console.log("✅ Brand synced for Flutter:", destRoot);
  console.log();
  console.log("pubspec.yaml assets example:");
  console.log("  assets:");
  console.log("    - assets/brand/exports/");
  console.log("    - assets/brand/svg/");
  console.log("    - assets/brand/flutter/");
  console.log();
  console.log("flutter_launcher_icons setup:");
  console.log("  flutter pub add dev:flutter_launcher_icons");
  console.log("  flutter pub run flutter_launcher_icons:main -f assets/brand/flutter_launcher_icons.yaml");
}

main().catch(err => {
  console.error("❌ sync-flutter failed");
  console.error(err);
  process.exit(1);
});

