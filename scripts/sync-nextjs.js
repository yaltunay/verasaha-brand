const fs = require("fs");
const path = require("path");

const repoRoot = path.resolve(__dirname, "..");
const target = process.argv[2];
const clean = process.argv.includes("--clean");

if (!target) {
  console.log("Usage: node scripts/sync-nextjs.js <next_project_path> [--clean]");
  process.exit(1);
}

const dest = path.join(target, "public", "brand");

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

if (clean) rmrf(dest);
fs.mkdirSync(dest, { recursive: true });

copyDir(path.join(repoRoot, "assets"), path.join(dest, "assets"));
const exportsSrc = path.join(repoRoot, "exports");
if (fs.existsSync(exportsSrc)) {
  copyDir(exportsSrc, path.join(dest, "exports"));
}
fs.copyFileSync(path.join(repoRoot, "site.webmanifest"), path.join(dest, "site.webmanifest"));
fs.copyFileSync(path.join(repoRoot, "assets", "verasaha.css"), path.join(dest, "verasaha.css"));

console.log("✅ Brand synced for Next.js:", dest);

