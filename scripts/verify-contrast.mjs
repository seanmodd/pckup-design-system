import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const repositoryRoot = path.resolve(scriptDirectory, "..");
const tokenFile = path.join(repositoryRoot, "tokens", "pckup.tokens.json");

function isPlainObject(value) {
  return (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value)
  );
}

function isAlias(value) {
  return typeof value === "string" && /^\{[^{}]+\}$/.test(value);
}

function collectTokens(node, segments, tokenMap) {
  if (!isPlainObject(node)) {
    return;
  }

  if (Object.hasOwn(node, "$value")) {
    tokenMap.set(segments.join("."), node);
    return;
  }

  for (const [key, value] of Object.entries(node)) {
    if (!key.startsWith("$")) {
      collectTokens(value, [...segments, key], tokenMap);
    }
  }
}

function resolveValue(pathName, tokenMap, stack = []) {
  if (stack.includes(pathName)) {
    throw new Error(`Circular alias: ${[...stack, pathName].join(" -> ")}`);
  }

  const token = tokenMap.get(pathName);
  if (!token) {
    throw new Error(`Missing token: ${pathName}`);
  }

  if (isAlias(token.$value)) {
    return resolveValue(
      token.$value.slice(1, -1),
      tokenMap,
      [...stack, pathName]
    );
  }

  return token.$value;
}

function resolveHex(pathName, tokenMap) {
  const value = resolveValue(pathName, tokenMap);
  if (
    !isPlainObject(value) ||
    typeof value.hex !== "string" ||
    !/^#[0-9a-f]{6}$/i.test(value.hex)
  ) {
    throw new Error(`${pathName} does not resolve to a color`);
  }
  return value.hex.toUpperCase();
}

function relativeLuminance(hex) {
  const normalized = hex.replace("#", "");
  const channels = [0, 2, 4]
    .map((offset) => Number.parseInt(normalized.slice(offset, offset + 2), 16) / 255)
    .map((channel) =>
      channel <= 0.04045
        ? channel / 12.92
        : ((channel + 0.055) / 1.055) ** 2.4
    );

  return (
    0.2126 * channels[0] +
    0.7152 * channels[1] +
    0.0722 * channels[2]
  );
}

function contrastRatio(foreground, background) {
  const foregroundLuminance = relativeLuminance(foreground);
  const backgroundLuminance = relativeLuminance(background);
  const lighter = Math.max(foregroundLuminance, backgroundLuminance);
  const darker = Math.min(foregroundLuminance, backgroundLuminance);
  return (lighter + 0.05) / (darker + 0.05);
}

let document;
try {
  document = JSON.parse(await readFile(tokenFile, "utf8"));
} catch (error) {
  console.error(`Contrast verification could not read tokens: ${error.message}`);
  process.exit(1);
}

const tokenMap = new Map();
collectTokens(document, [], tokenMap);

const lightSurfaces = [
  ["canvas", "color.semantic.surface.canvas"],
  ["subtle", "color.semantic.surface.subtle"],
  ["warm", "color.semantic.surface.warm"],
  ["muted", "color.semantic.surface.muted"]
];

const checks = [];

function requireContrast(
  label,
  foregroundPath,
  backgroundPath,
  minimum
) {
  checks.push({
    label,
    foregroundPath,
    backgroundPath,
    minimum
  });
}

for (const [surfaceName, surfacePath] of lightSurfaces) {
  requireContrast(
    `Primary text on ${surfaceName}`,
    "color.semantic.text.primary",
    surfacePath,
    4.5
  );
  requireContrast(
    `Secondary text on ${surfaceName}`,
    "color.semantic.text.secondary",
    surfacePath,
    4.5
  );
  requireContrast(
    `Muted text on ${surfaceName}`,
    "color.semantic.text.muted",
    surfacePath,
    4.5
  );
  requireContrast(
    `Link text on ${surfaceName}`,
    "color.semantic.text.link",
    surfacePath,
    4.5
  );
  requireContrast(
    `Control border on ${surfaceName}`,
    "color.semantic.border.default",
    surfacePath,
    3
  );
  requireContrast(
    `Focus outer ring on ${surfaceName}`,
    "color.semantic.focus.outer",
    surfacePath,
    3
  );
}

requireContrast(
  "Text on canonical Orange",
  "color.semantic.text.on-brand",
  "color.semantic.surface.brand",
  4.5
);

requireContrast(
  "Primary action",
  "color.semantic.action.primary-foreground",
  "color.semantic.action.primary-background",
  4.5
);
requireContrast(
  "Primary action hover",
  "color.semantic.action.primary-foreground",
  "color.semantic.action.primary-background-hover",
  4.5
);
requireContrast(
  "Primary action pressed",
  "color.semantic.action.primary-foreground",
  "color.semantic.action.primary-background-pressed",
  4.5
);
requireContrast(
  "Secondary action",
  "color.semantic.action.secondary-foreground",
  "color.semantic.action.secondary-background",
  4.5
);
requireContrast(
  "Secondary action border",
  "color.semantic.action.secondary-border",
  "color.semantic.action.secondary-background",
  3
);

for (const status of ["success", "warning", "danger", "information"]) {
  requireContrast(
    `${status[0].toUpperCase()}${status.slice(1)} status`,
    `color.semantic.status.${status}-foreground`,
    `color.semantic.status.${status}-background`,
    4.5
  );
}

requireContrast(
  "White focus separation on primary action",
  "color.semantic.focus.inner",
  "color.semantic.action.primary-background",
  3
);
requireContrast(
  "White focus separation on inverse surface",
  "color.semantic.focus.inner",
  "color.semantic.surface.inverse",
  3
);
requireContrast(
  "Black focus ring against brand surface",
  "color.semantic.focus.outer",
  "color.semantic.surface.brand",
  3
);

const failures = [];

const expectedStatusPairs = [
  {
    name: "success",
    foreground: "#FFFFFF",
    background: "#2D2D2D"
  },
  {
    name: "warning",
    foreground: "#2D2D2D",
    background: "#F78129"
  },
  {
    name: "danger",
    foreground: "#FFFFFF",
    background: "#B12D00"
  },
  {
    name: "information",
    foreground: "#FFFFFF",
    background: "#175CD3"
  }
];

for (const expected of expectedStatusPairs) {
  const foreground = resolveHex(
    `color.semantic.status.${expected.name}-foreground`,
    tokenMap
  );
  const background = resolveHex(
    `color.semantic.status.${expected.name}-background`,
    tokenMap
  );

  if (
    foreground !== expected.foreground ||
    background !== expected.background
  ) {
    failures.push(
      `${expected.name} status must be ${expected.foreground} on ` +
        `${expected.background}, found ${foreground} on ${background}`
    );
  }
}

for (const check of checks) {
  try {
    const foreground = resolveHex(check.foregroundPath, tokenMap);
    const background = resolveHex(check.backgroundPath, tokenMap);
    const ratio = contrastRatio(foreground, background);
    const passes = ratio >= check.minimum;

    console.log(
      `${passes ? "PASS" : "FAIL"} ${check.label}: ` +
        `${foreground} on ${background} = ${ratio.toFixed(6)}:1 ` +
        `(minimum ${check.minimum}:1)`
    );

    if (!passes) {
      failures.push(
        `${check.label} is ${ratio.toFixed(6)}:1; requires ${check.minimum}:1`
      );
    }
  } catch (error) {
    failures.push(`${check.label}: ${error.message}`);
  }
}

const intentionallyUnsafe = [
  {
    label: "White normal text on canonical Orange",
    foregroundPath: "color.primitive.digital.white",
    backgroundPath: "color.primitive.brand.orange"
  },
  {
    label: "Pckup Black normal text on canonical Orange",
    foregroundPath: "color.primitive.brand.black",
    backgroundPath: "color.primitive.brand.orange"
  }
];

for (const check of intentionallyUnsafe) {
  const foreground = resolveHex(check.foregroundPath, tokenMap);
  const background = resolveHex(check.backgroundPath, tokenMap);
  const ratio = contrastRatio(foreground, background);
  const correctlyBlocked = ratio < 4.5;

  console.log(
    `${correctlyBlocked ? "BLOCK" : "FAIL"} ${check.label}: ` +
      `${foreground} on ${background} = ${ratio.toFixed(6)}:1`
  );

  if (!correctlyBlocked) {
    failures.push(
      `${check.label} is no longer below 4.5:1; review canonical usage rules`
    );
  }
}

if (failures.length > 0) {
  console.error(`\nContrast verification failed with ${failures.length} issue(s):`);
  failures.forEach((message) => console.error(`- ${message}`));
  process.exit(1);
}

console.log(
  `\nContrast verification passed: ${checks.length} required pairs and ` +
    `${intentionallyUnsafe.length} blocked pairings verified.`
);
