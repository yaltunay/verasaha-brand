/**
 * build-icons.js
 * Re-exports icon PNGs from assets/svg/verasaha-icon-master.svg
 * Requires: npm i -D sharp png-to-ico
 */
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const pngToIco = require("png-to-ico");

const repoRoot = path.resolve(__dirname, "..");
const svgPath = path.join(repoRoot, "assets", "svg", "verasaha-icon-master.svg");

const out = {
  png: path.join(repoRoot, "assets", "exports", "png"),
  favicon: path.join(repoRoot, "assets", "exports", "favicon"),
  ios: path.join(repoRoot, "assets", "exports", "ios"),
  android: path.join(repoRoot, "assets", "exports", "android"),
  pwa: path.join(repoRoot, "assets", "exports", "pwa"),
  androidAdaptive: path.join(repoRoot, "assets", "exports", "android", "adaptive"),
};

Object.values(out).forEach(d => fs.mkdirSync(d, { recursive: true }));

const general = [16, 32, 48, 64, 128, 180, 192, 256, 512, 1024];
const ios = [20, 29, 40, 60, 76, 83, 1024];
const android = [48, 72, 96, 144, 192, 512];

function hexToRgba(hex) {
  if (!hex) return { r: 0, g: 0, b: 0, alpha: 0 };
  const h = hex.replace("#", "");
  const bigint = parseInt(h, 16);
  if (h.length === 6) {
    return {
      r: (bigint >> 16) & 255,
      g: (bigint >> 8) & 255,
      b: bigint & 255,
      alpha: 1,
    };
  }
  return { r: 0, g: 0, b: 0, alpha: 1 };
}

async function render(size, dest, options = {}) {
  const scale = options.scale ?? 1;
  const background = options.background;

  // Eski davranış: tam tuval, transparan arka plan
  if (scale === 1 && !background) {
    const buf = await sharp(Buffer.from(fs.readFileSync(svgPath)))
      .resize(size, size, { fit: "contain" })
      .png()
      .toBuffer();
    fs.writeFileSync(dest, buf);
    return;
  }

  // Safe-zone: ikon daha küçük, ortalanmış; opsiyonel arka plan
  const iconSize = Math.round(size * scale);
  const iconBuf = await sharp(Buffer.from(fs.readFileSync(svgPath)))
    .resize(iconSize, iconSize, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  const bg = background ? hexToRgba(background) : { r: 0, g: 0, b: 0, alpha: 0 };
  const base = sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: bg,
    },
  });

  const left = Math.floor((size - iconSize) / 2);
  const top = Math.floor((size - iconSize) / 2);

  const buf = await base
    .composite([{ input: iconBuf, left, top }])
    .png()
    .toBuffer();

  fs.writeFileSync(dest, buf);
}

async function main() {
  // Base PNG exports
  for (const s of general) await render(s, path.join(out.png, `verasaha-icon-${s}.png`));
  for (const s of ios) await render(s, path.join(out.ios, `Icon-${s}.png`));
  for (const s of android) await render(s, path.join(out.android, `Icon-${s}.png`));
  await render(192, path.join(out.pwa, "icon-192.png"));
  await render(512, path.join(out.pwa, "icon-512.png"));
  // PWA maskable: safe-zone ~%66, dark navy background
  await render(192, path.join(out.pwa, "maskable-192.png"), { scale: 0.66, background: "#0B1220" });
  await render(512, path.join(out.pwa, "maskable-512.png"), { scale: 0.66, background: "#0B1220" });

  // Favicon PNG (48x48)
  const faviconPngPath = path.join(out.favicon, "favicon.png");
  await render(48, faviconPngPath);

  // Favicon ICO from 16/32/48 PNGs
  const icoPath = path.join(out.favicon, "favicon.ico");
  const icoPngs = [
    path.join(out.png, "verasaha-icon-16.png"),
    path.join(out.png, "verasaha-icon-32.png"),
    path.join(out.png, "verasaha-icon-48.png"),
  ];

  try {
    const icoBuffer = await pngToIco(icoPngs);
    fs.writeFileSync(icoPath, icoBuffer);
  } catch (err) {
    console.error("❌ build-icons: failed to generate favicon.ico");
    console.error(err);
    process.exit(1);
  }

  // Android adaptive foregrounds (safe-zone ~%66, transparan zemin)
  const densities = [
    { name: "mdpi", size: 48 },
    { name: "hdpi", size: 72 },
    { name: "xhdpi", size: 96 },
    { name: "xxhdpi", size: 144 },
    { name: "xxxhdpi", size: 192 },
  ];

  for (const d of densities) {
    const dir = path.join(out.androidAdaptive, d.name);
    fs.mkdirSync(dir, { recursive: true });
    await render(d.size, path.join(dir, "ic_launcher_foreground.png"), { scale: 0.66 });
  }

  // Post-build assertions
  const required = [
    path.join(out.favicon, "favicon.ico"),
    path.join(out.png, "verasaha-icon-16.png"),
    path.join(out.pwa, "icon-512.png"),
    path.join(out.pwa, "maskable-192.png"),
    path.join(out.pwa, "maskable-512.png"),
    path.join(out.ios, "Icon-1024.png"),
    path.join(out.android, "Icon-192.png"),
  ];

  const missing = required.filter(p => !fs.existsSync(p));
  if (missing.length) {
    console.error("❌ build-icons: missing required outputs:");
    missing.forEach(m => console.error(" - " + m));
    process.exit(1);
  }

  console.log("✅ build-icons: done");
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
