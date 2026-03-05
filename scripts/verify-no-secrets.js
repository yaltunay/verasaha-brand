const fs = require("fs");
const path = require("path");

const repoRoot = path.resolve(__dirname, "..");
const bannedExt = [".key", ".pem", ".pfx", ".p12", ".crt", ".cer", ".env"];

function walk(dir, hits) {
  for (const entry of fs.readdirSync(dir)) {
    const p = path.join(dir, entry);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, hits);
    else {
      const lower = entry.toLowerCase();
      const ext = path.extname(entry).toLowerCase();
      if (bannedExt.includes(ext) || lower.startsWith(".env")) hits.push(p);
    }
  }
}

const hits = [];
walk(repoRoot, hits);

if (hits.length) {
  console.error("❌ Forbidden files found in verasaha-brand:");
  hits.forEach(h => console.error(" - " + h));
  process.exit(1);
}
console.log("✅ verify-no-secrets: OK");
