import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = path.join(root, "docs", "DESIGN_SYSTEM.md");
const outputPath = path.join(root, "docs", "PCKUP_DESIGN_SYSTEM.txt");

const markdown = await readFile(sourcePath, "utf8");
const text = markdown
  .replace(/^#{1,6}\s+/gm, "")
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1 ($2)")
  .replace(/\*\*([^*]+)\*\*/g, "$1")
  .replace(/`([^`]+)`/g, "$1")
  .replace(/^\|(?:\s*:?-+:?\s*\|)+\s*$/gm, "")
  .replace(/\n{3,}/g, "\n\n")
  .trim();

const preamble = [
  "PCKUP DESIGN SYSTEM",
  "Definitive implementation specification",
  "Version 1.0.0",
  "",
  "Machine-readable tokens: tokens/pckup.tokens.json",
  "Canonical assets: assets/manifest.json",
  "Agent instructions: CLAUDE.md",
  "",
].join("\n");

await writeFile(outputPath, `${preamble}${text}\n`, "utf8");
console.log(`Built ${path.relative(root, outputPath)} from docs/DESIGN_SYSTEM.md.`);
