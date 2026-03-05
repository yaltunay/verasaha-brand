/**
 * build-web-assets.js
 * Renders web header / lockup PNG exports from SVG sources using sharp.
 */
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const repoRoot = path.resolve(__dirname, "..");
const svg = {
  lockupLight: path.join(repoRoot, "assets", "svg", "verasaha-lockup-horizontal.svg"),
  lockupDark: path.join(repoRoot, "assets", "svg", "verasaha-lockup-horizontal-dark.svg"),
  lockupNoTagLight: path.join(repoRoot, "assets", "svg", "verasaha-lockup-horizontal-notag.svg"),
  lockupNoTagDark: path.join(repoRoot, "assets", "svg", "verasaha-lockup-horizontal-notag-dark.svg"),
  wordmarkLight: path.join(repoRoot, "assets", "svg", "verasaha-wordmark.svg"),
  wordmarkDark: path.join(repoRoot, "assets", "svg", "verasaha-wordmark-dark.svg"),
};

const outDir = path.join(repoRoot, "assets", "exports", "web");
fs.mkdirSync(outDir, { recursive: true });

async function renderSvgToPng(input, output, width, height, opts = {}) {
  const { background, flatten } = opts;
  let img = sharp(input).resize({ width, height, fit: "contain", background: background || { r: 0, g: 0, b: 0, alpha: 0 } });
  if (flatten && background) {
    img = img.flatten({ background });
  }
  const buf = await img.png().toBuffer();
  fs.writeFileSync(output, buf);
}

async function main() {
  // Light headers (transparent)
  await renderSvgToPng(svg.lockupLight, path.join(outDir, "verasaha-header-light-1200x240.png"), 1200, 240);
  await renderSvgToPng(svg.lockupLight, path.join(outDir, "verasaha-header-light-2400x480.png"), 2400, 480);

  // Dark background headers
  const darkBg = "#0B1220";
  await renderSvgToPng(svg.lockupDark, path.join(outDir, "verasaha-header-darkbg-1200x240.png"), 1200, 240, {
    background: darkBg,
    flatten: true,
  });
  await renderSvgToPng(svg.lockupDark, path.join(outDir, "verasaha-header-darkbg-2400x480.png"), 2400, 480, {
    background: darkBg,
    flatten: true,
  });

  // No-tagline headers
  await renderSvgToPng(svg.lockupNoTagLight, path.join(outDir, "verasaha-header-notag-light-1200x220.png"), 1200, 220);
  await renderSvgToPng(svg.lockupNoTagDark, path.join(outDir, "verasaha-header-notag-darkbg-1200x220.png"), 1200, 220, {
    background: darkBg,
    flatten: true,
  });

  // Wordmark only
  await renderSvgToPng(svg.wordmarkLight, path.join(outDir, "verasaha-wordmark-light-900x220.png"), 900, 220);
  await renderSvgToPng(svg.wordmarkDark, path.join(outDir, "verasaha-wordmark-darkbg-900x220.png"), 900, 220, {
    background: darkBg,
    flatten: true,
  });

  console.log("✅ build-web-assets: done");
}

main().catch(err => {
  console.error("❌ build-web-assets: failed");
  console.error(err);
  process.exit(1);
});

