import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const repositoryRoot = path.resolve(scriptDirectory, "..");
const tokenFile = path.join(repositoryRoot, "tokens", "pckup.tokens.json");
const cssFile = path.join(repositoryRoot, "tokens", "pckup.css");
const readmeFile = path.join(repositoryRoot, "tokens", "README.md");

const failures = [];

function fail(message) {
  failures.push(message);
}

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

function aliasPath(value) {
  return value.slice(1, -1);
}

function validateDimension(value, pathName) {
  if (
    !isPlainObject(value) ||
    typeof value.value !== "number" ||
    !["px", "rem"].includes(value.unit)
  ) {
    fail(`${pathName} must be a dimension with a numeric value and px/rem unit`);
  }
}

function validateColor(value, pathName) {
  if (!isPlainObject(value)) {
    fail(`${pathName} must be a structured color value`);
    return;
  }

  if (value.colorSpace !== "srgb") {
    fail(`${pathName} must use the sRGB color space`);
  }

  if (
    !Array.isArray(value.components) ||
    value.components.length !== 3 ||
    value.components.some(
      (component) =>
        typeof component !== "number" || component < 0 || component > 1
    )
  ) {
    fail(`${pathName} must contain three normalized sRGB components`);
    return;
  }

  if (
    typeof value.alpha !== "number" ||
    value.alpha < 0 ||
    value.alpha > 1
  ) {
    fail(`${pathName} must contain an alpha value from 0 to 1`);
  }

  if (typeof value.hex !== "string" || !/^#[0-9a-f]{6}$/i.test(value.hex)) {
    fail(`${pathName} must contain a six-digit hex fallback`);
    return;
  }

  const expectedComponents = [0, 2, 4].map(
    (offset) =>
      Number.parseInt(value.hex.slice(offset + 1, offset + 3), 16) / 255
  );

  expectedComponents.forEach((expected, index) => {
    if (Math.abs(expected - value.components[index]) > 0.000001) {
      fail(`${pathName} sRGB components do not match ${value.hex}`);
    }
  });
}

function validateTypography(value, pathName, tokenMap) {
  if (!isPlainObject(value)) {
    fail(`${pathName} must be a typography object`);
    return;
  }

  const requiredProperties = [
    "fontFamily",
    "fontSize",
    "fontWeight",
    "letterSpacing",
    "lineHeight"
  ];

  for (const property of requiredProperties) {
    if (!(property in value)) {
      fail(`${pathName} is missing typography property ${property}`);
    }
  }

  for (const [property, memberValue] of Object.entries(value)) {
    if (isAlias(memberValue)) {
      const referencedPath = aliasPath(memberValue);
      if (!tokenMap.has(referencedPath)) {
        fail(`${pathName}.${property} references missing token ${referencedPath}`);
      }
    }
  }

  if (
    !isAlias(value.fontFamily) &&
    typeof value.fontFamily !== "string" &&
    !(
      Array.isArray(value.fontFamily) &&
      value.fontFamily.every((font) => typeof font === "string")
    )
  ) {
    fail(`${pathName}.fontFamily must be a font family value or alias`);
  }

  if (!isAlias(value.fontSize)) {
    validateDimension(value.fontSize, `${pathName}.fontSize`);
  }

  if (
    !isAlias(value.fontWeight) &&
    !(
      typeof value.fontWeight === "number" &&
      value.fontWeight >= 1 &&
      value.fontWeight <= 1000
    )
  ) {
    fail(`${pathName}.fontWeight must be a valid weight or alias`);
  }

  if (!isAlias(value.letterSpacing)) {
    validateDimension(value.letterSpacing, `${pathName}.letterSpacing`);
  }

  if (
    !isAlias(value.lineHeight) &&
    typeof value.lineHeight !== "number"
  ) {
    fail(`${pathName}.lineHeight must be a number or alias`);
  }
}

function collectTokens(node, segments, inheritedType, tokenMap) {
  if (!isPlainObject(node)) {
    fail(`${segments.join(".") || "root"} must be an object`);
    return;
  }

  const currentType = node.$type ?? inheritedType;
  const isToken = Object.hasOwn(node, "$value");

  if (isToken) {
    const childKeys = Object.keys(node).filter((key) => !key.startsWith("$"));
    if (childKeys.length > 0) {
      fail(
        `${segments.join(".")} cannot be both a token and a group (${childKeys.join(", ")})`
      );
    }

    if (!currentType && !isAlias(node.$value)) {
      fail(`${segments.join(".")} has no explicit or inherited type`);
    }

    tokenMap.set(segments.join("."), {
      node,
      type: currentType
    });
    return;
  }

  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith("$")) {
      continue;
    }
    collectTokens(value, [...segments, key], currentType, tokenMap);
  }
}

function resolveToken(pathName, tokenMap, stack = []) {
  if (stack.includes(pathName)) {
    fail(`Circular alias: ${[...stack, pathName].join(" -> ")}`);
    return null;
  }

  const record = tokenMap.get(pathName);
  if (!record) {
    fail(`Missing token reference: ${pathName}`);
    return null;
  }

  if (!isAlias(record.node.$value)) {
    return record;
  }

  const targetPath = aliasPath(record.node.$value);
  const target = resolveToken(targetPath, tokenMap, [...stack, pathName]);
  if (
    target &&
    record.type &&
    target.type &&
    record.type !== target.type
  ) {
    fail(
      `${pathName} has type ${record.type} but references ${targetPath} (${target.type})`
    );
  }
  return target;
}

function validateTokenValue(pathName, record, tokenMap) {
  const { node, type } = record;
  const value = node.$value;

  if (isAlias(value)) {
    const targetPath = aliasPath(value);
    if (!tokenMap.has(targetPath)) {
      fail(`${pathName} references missing token ${targetPath}`);
    }
    resolveToken(pathName, tokenMap);
    return;
  }

  switch (type) {
    case "color":
      validateColor(value, pathName);
      break;
    case "dimension":
      validateDimension(value, pathName);
      break;
    case "fontFamily":
      if (
        typeof value !== "string" &&
        !(
          Array.isArray(value) &&
          value.length > 0 &&
          value.every((font) => typeof font === "string")
        )
      ) {
        fail(`${pathName} must be a font name or ordered font-family array`);
      }
      break;
    case "fontWeight":
      if (
        typeof value !== "number" ||
        value < 1 ||
        value > 1000
      ) {
        fail(`${pathName} must be a numeric font weight from 1 to 1000`);
      }
      break;
    case "number":
      if (typeof value !== "number" || !Number.isFinite(value)) {
        fail(`${pathName} must be a finite number`);
      }
      break;
    case "duration":
      if (
        !isPlainObject(value) ||
        typeof value.value !== "number" ||
        !["ms", "s"].includes(value.unit)
      ) {
        fail(`${pathName} must be a duration with an ms/s unit`);
      }
      break;
    case "cubicBezier":
      if (
        !Array.isArray(value) ||
        value.length !== 4 ||
        value.some((coordinate) => typeof coordinate !== "number") ||
        value[0] < 0 ||
        value[0] > 1 ||
        value[2] < 0 ||
        value[2] > 1
      ) {
        fail(`${pathName} must be a valid cubic Bézier array`);
      }
      break;
    case "typography":
      validateTypography(value, pathName, tokenMap);
      break;
    default:
      fail(`${pathName} uses unsupported or missing token type ${type}`);
  }
}

let tokenDocument;
let css;
let readme;

try {
  [tokenDocument, css, readme] = await Promise.all([
    readFile(tokenFile, "utf8").then(JSON.parse),
    readFile(cssFile, "utf8"),
    readFile(readmeFile, "utf8")
  ]);
} catch (error) {
  console.error(`Token validation failed while reading files: ${error.message}`);
  process.exit(1);
}

if (
  tokenDocument.$schema !==
  "https://www.designtokens.org/schemas/2025.10/format.json"
) {
  fail("The canonical file must target the DTCG 2025.10 schema");
}

const identity = tokenDocument.$extensions?.["com.pckup.identity"];
if (identity?.primarySignature !== "powered-by-senpex") {
  fail("Powered by Senpex must be the primary signature");
}
if (identity?.taglineCanonical !== false) {
  fail("The tagline must be excluded from the canonical identity system");
}

const forbiddenLabels = /\b(proposal|proposed|pending|suggestion|suggested)\b/i;
for (const [name, content] of [
  ["pckup.tokens.json", JSON.stringify(tokenDocument)],
  ["pckup.css", css],
  ["tokens/README.md", readme]
]) {
  if (forbiddenLabels.test(content)) {
    fail(`${name} contains a non-canonical status label`);
  }
}

const tokenMap = new Map();
collectTokens(tokenDocument, [], undefined, tokenMap);

for (const [pathName, record] of tokenMap) {
  validateTokenValue(pathName, record, tokenMap);
}

const officialPalette = {
  "color.primitive.brand.orange": "#f14108",
  "color.primitive.brand.creme": "#efecd9",
  "color.primitive.brand.orange-light": "#f78129",
  "color.primitive.brand.black": "#2d2d2d",
  "color.primitive.brand.light-grey": "#f6f6f6",
  "color.primitive.brand.stone": "#ededed"
};

for (const [pathName, expectedHex] of Object.entries(officialPalette)) {
  const record = tokenMap.get(pathName);
  if (!record) {
    fail(`Official palette token missing: ${pathName}`);
    continue;
  }
  if (record.node.$value.hex?.toLowerCase() !== expectedHex) {
    fail(
      `${pathName} must be ${expectedHex.toUpperCase()}, found ${record.node.$value.hex}`
    );
  }
}

const brandPrimitivePaths = [...tokenMap.keys()].filter((pathName) =>
  pathName.startsWith("color.primitive.brand.")
);
if (brandPrimitivePaths.length !== Object.keys(officialPalette).length) {
  fail(
    `The official palette must contain exactly ${Object.keys(officialPalette).length} colors`
  );
}

const requiredPaths = [
  "color.semantic.text.primary",
  "color.semantic.text.on-brand",
  "color.semantic.action.primary-background",
  "color.semantic.focus.outer",
  "color.semantic.status.success-background",
  "color.semantic.status.danger-background",
  "typography.hero",
  "typography.display-l",
  "typography.heading-2",
  "typography.body",
  "typography.caption",
  "space.1",
  "radius.control",
  "breakpoint.tablet",
  "motion.duration.standard",
  "size.target-minimum",
  "component.button.color.primary-background",
  "component.field.color.border"
];

for (const pathName of requiredPaths) {
  if (!tokenMap.has(pathName)) {
    fail(`Required canonical token missing: ${pathName}`);
  }
}

const cssPaletteVariables = {
  "--pckup-color-brand-orange": "#F14108",
  "--pckup-color-brand-creme": "#EFECD9",
  "--pckup-color-brand-orange-light": "#F78129",
  "--pckup-color-brand-black": "#2D2D2D",
  "--pckup-color-brand-light-grey": "#F6F6F6",
  "--pckup-color-brand-stone": "#EDEDED"
};

for (const [variable, value] of Object.entries(cssPaletteVariables)) {
  const pattern = new RegExp(
    `${variable.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*:\\s*${value}\\s*;`,
    "i"
  );
  if (!pattern.test(css)) {
    fail(`pckup.css is missing ${variable}: ${value}`);
  }
}

if (!css.includes("@media (prefers-reduced-motion: reduce)")) {
  fail("pckup.css must include the reduced-motion override");
}

if (!css.includes("--pckup-size-target-minimum: 2.75rem;")) {
  fail("pckup.css must expose the 44 px standard target size");
}

if (failures.length > 0) {
  console.error(`Token validation failed with ${failures.length} issue(s):`);
  failures.forEach((message) => console.error(`- ${message}`));
  process.exit(1);
}

const aliasCount = [...tokenMap.values()].filter(({ node }) =>
  isAlias(node.$value)
).length;

console.log(
  `Token validation passed: ${tokenMap.size} tokens, ${aliasCount} aliases, ` +
    `${Object.keys(officialPalette).length} official colors, CSS parity confirmed.`
);
