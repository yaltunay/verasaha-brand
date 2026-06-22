const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");
const archiver = require("archiver");

const repoRoot = path.resolve(__dirname, "..");
const distDir = path.join(repoRoot, "dist");
const zipPath = path.join(distDir, "verasaha-brand-release.zip");

function runStep(label, cmd) {
  try {
    console.log(`▶ ${label}: ${cmd}`);
    execSync(cmd, { stdio: "inherit", cwd: repoRoot });
  } catch (err) {
    console.error(`❌ ${label} failed: ${cmd}`);
    process.exit(1);
  }
}

async function createZip() {
  if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
  }
  if (fs.existsSync(zipPath)) {
    fs.rmSync(zipPath, { force: true });
  }

  const output = fs.createWriteStream(zipPath);
  const archive = archiver("zip", { zlib: { level: 9 } });

  return new Promise((resolve, reject) => {
    output.on("close", () => {
      console.log(`✅ Release zip created at: ${zipPath} (${archive.pointer()} bytes)`);
      resolve();
    });
    archive.on("error", err => reject(err));

    archive.pipe(output);

    const includeGlobs = [
      "assets/**",
      "config/**",
      "exports/**",
      "examples/**",
      "scripts/**",
      "site.webmanifest",
      "browserconfig.xml",
      "LICENSE",
      "TRADEMARK.md",
      "BRAND_GUIDELINES.md",
      "README.md",
      "CHANGELOG.md",
      "package.json",
      ".gitattributes",
      ".gitignore",
    ];

    const ignore = [
      "node_modules/**",
      "dist/**",
      ".git/**",
      "**/*.key",
      "**/*.pem",
      "**/*.pfx",
      "**/*.p12",
      "**/*.crt",
      "**/*.cer",
      ".env",
      ".env.*",
    ];

    for (const pattern of includeGlobs) {
      archive.glob(pattern, {
        cwd: repoRoot,
        dot: true,
        ignore,
      });
    }

    archive.finalize();
  });
}

async function main() {
  runStep("build:tokens", "npm run build:tokens");
  runStep("verify:tokens", "npm run verify:tokens");
  runStep("build:meta", "npm run build:meta");
  runStep("verify", "npm run verify");
  runStep("build:icons", "npm run build:icons");
  runStep("build:web", "npm run build:web");

  try {
    await createZip();
  } catch (err) {
    console.error("❌ Failed to create release zip");
    console.error(err);
    process.exit(1);
  }
}

main().catch(err => {
  console.error("❌ package-release failed");
  console.error(err);
  process.exit(1);
});

