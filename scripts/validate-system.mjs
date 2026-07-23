import { createHash } from "node:crypto";
import { access, readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

async function readJson(relativePath) {
  try {
    return JSON.parse(await readFile(path.join(root, relativePath), "utf8"));
  } catch (error) {
    errors.push(`${relativePath}: ${error.message}`);
    return null;
  }
}

async function fileExists(relativePath) {
  try {
    await access(path.join(root, relativePath));
    return true;
  } catch {
    return false;
  }
}

async function sha256(relativePath) {
  const bytes = await readFile(path.join(root, relativePath));
  return createHash("sha256").update(bytes).digest("hex");
}

const manifest = await readJson("design-system.manifest.json");
const assets = await readJson("assets/manifest.json");
const inventory = await readJson("source/inventory.json");

const required = [
  "README.md",
  "CLAUDE.md",
  "CLAUDE_DESIGN_SETUP.md",
  "docs/DESIGN_SYSTEM.md",
  "docs/PCKUP_DESIGN_SYSTEM.txt",
  "tokens/pckup.tokens.json",
  "tokens/pckup.css",
  "assets/manifest.json",
  "components/catalog.json",
  "src/App.tsx",
  "src/components/index.ts",
  "source/inventory.json",
];

for (const file of required) {
  if (!(await fileExists(file))) errors.push(`Missing required file: ${file}`);
}

if (manifest) {
  if (manifest.status !== "canonical") {
    errors.push("Manifest status must be canonical.");
  }
  if (
    manifest.primarySignature?.path !==
    "assets/logos/pckup-powered-by-senpex.svg"
  ) {
    errors.push("The bigger Powered by Senpex lockup must be primary.");
  }
  if (manifest.sourceArchive?.includedInPublicRepository !== false) {
    errors.push("Private source must be marked as excluded from the public repo.");
  }
}

if (await fileExists("source/official-2025")) {
  errors.push("Raw private source archive must not be committed.");
}

if (await fileExists("examples/reference")) {
  errors.push("Unlicensed source-reference imagery must not be committed.");
}

if (assets) {
  if (assets.defaults?.logo !== "logo.powered-by-senpex.official-final") {
    errors.push("Asset manifest default must be the bigger Senpex lockup.");
  }

  const canonicalPaths = new Set();
  for (const asset of assets.assets ?? []) {
    if (canonicalPaths.has(asset.path)) {
      errors.push(`Duplicate canonical asset path: ${asset.path}`);
      continue;
    }
    canonicalPaths.add(asset.path);

    if (!(await fileExists(asset.path))) {
      errors.push(`Missing canonical asset: ${asset.path}`);
      continue;
    }

    const info = await stat(path.join(root, asset.path));
    if (info.size !== asset.bytes) {
      errors.push(`Size mismatch for ${asset.path}`);
    }
    if ((await sha256(asset.path)) !== asset.sha256) {
      errors.push(`Checksum mismatch for ${asset.path}`);
    }
  }

  if (
    [...canonicalPaths].some((assetPath) =>
      /anything|anytime|tagline/i.test(assetPath),
    )
  ) {
    errors.push("Archived tagline artwork cannot be a canonical asset.");
  }
}

if (inventory) {
  if (inventory.summary?.fileCount !== 273) {
    errors.push("Public source inventory must retain all 273 approved provenance records.");
  }
  const sourceFiles = inventory.files ?? [];
  if (sourceFiles.some((file) => file.includedInPublicRepo !== false)) {
    errors.push("Every private source record must be excluded from publication.");
  }
  const pdfCount = sourceFiles.filter(
    (file) => file.mediaType === "application/pdf",
  ).length;
  if (pdfCount !== 2) errors.push("Private source inventory must record two PDFs.");
}

const componentFiles = [
  "src/components/Button.tsx",
  "src/components/Card.tsx",
  "src/components/Logo.tsx",
  "src/components/StatusBadge.tsx",
  "src/components/TextField.tsx",
  "src/components/TopNav.tsx",
  "src/components/TrackingTimeline.tsx",
];

for (const componentFile of componentFiles) {
  const source = await readFile(path.join(root, componentFile), "utf8");
  if (/#[0-9a-f]{3,8}\b/i.test(source)) {
    errors.push(`Raw hexadecimal color in component: ${componentFile}`);
  }
}

const portableSpec = await readFile(
  path.join(root, "docs", "PCKUP_DESIGN_SYSTEM.txt"),
  "utf8",
);
if (!/powered by senpex/i.test(portableSpec)) {
  errors.push("Portable specification is missing the primary signature rule.");
}

if (errors.length) {
  console.error("Design-system validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `Design-system validation passed: ${required.length} required files, ` +
    `${assets.assets.length} canonical assets, ` +
    `${inventory.summary.fileCount} private-source provenance records.`,
);
