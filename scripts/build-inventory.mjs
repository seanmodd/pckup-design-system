/**
 * Maintainer-only provenance utility.
 *
 * Do not add this script to normal public-repository validation or CI. Without
 * PCKUP_SOURCE_DIR it uses the checked-in private-source inventory and verifies
 * only public canonical assets. Authorized maintainers may set
 * PCKUP_SOURCE_DIR to regenerate provenance from the external/private archive.
 */
import { createHash } from "node:crypto";
import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const repositoryRoot = path.resolve(scriptDirectory, "..");
const historicalSourceRoot = "source/official-2025";
const externalSourceRoot = process.env.PCKUP_SOURCE_DIR
  ? path.resolve(process.env.PCKUP_SOURCE_DIR)
  : null;
const expectedPrivateSourceRecordCount = 273;
const withdrawnPrivateSourceChecksums = new Set([
  "52d210da0bd6be54fcf0c95bf0cfd969c2ddb6134ad24295a5bb005a0cf096c0",
  "e46a61d81d35ab27d8a2450a64d3ceac6d8b2f728fbb33f75ccd3608c2648207",
  "7853f0c332ed28ca851ccd97260b5da151907b317a3a82a068ce3f77bb6b8e4d",
  "2f9d7e5e1b32aac717a9653d20a098852b05761dae8505a5d2e9558dfb87e445",
]);
const sourceInventoryPath = path.join(
  repositoryRoot,
  "source",
  "inventory.json",
);
const assetManifestPath = path.join(repositoryRoot, "assets", "manifest.json");

const MEDIA_TYPES = new Map([
  [".aep", "application/octet-stream"],
  [".eot", "application/vnd.ms-fontobject"],
  [".mp4", "video/mp4"],
  [".otf", "font/otf"],
  [".pdf", "application/pdf"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".ttf", "font/ttf"],
  [".txt", "text/plain"],
  [".woff", "font/woff"],
  [".woff2", "font/woff2"],
  [".zip", "application/zip"],
]);

const assetDefinitions = [
  {
    id: "logo.powered-by-senpex.official-final",
    category: "logo",
    role: "primary-corporate-lockup",
    priority: 1,
    path: "assets/logos/pckup-powered-by-senpex.svg",
    sourcePath:
      "source/official-2025/Brand Identity/Logos/Powered By Logo (Bigger Senpex Sublogo)/SVG/Pckup-Powered by-logo-official-final.svg",
    usage: {
      purpose: "Default Pckup identity with the Powered by Senpex endorsement.",
      useWhen: [
        "A full horizontal lockup fits.",
        "The background is white or a sufficiently light neutral.",
      ],
      avoid: [
        "Do not replace it with the archived tagline.",
        "Do not use an older, smaller-Senpex lockup.",
      ],
    },
  },
  {
    id: "logo.powered-by-senpex.reverse",
    category: "logo",
    role: "primary-corporate-lockup-variant",
    priority: 2,
    path: "assets/logos/pckup-powered-by-senpex-reverse.svg",
    sourcePath:
      "source/official-2025/Brand Identity/Logos/Powered By Logo (Bigger Senpex Sublogo)/SVG/Pckup-Powered by-logo-white-letters.svg",
    usage: {
      purpose:
        "Reverse corporate lockup with orange symbol and light lettering.",
      useWhen: ["The background is dark and provides sufficient contrast."],
      avoid: ["Do not place on light or visually busy backgrounds."],
    },
  },
  {
    id: "logo.powered-by-senpex.monochrome-dark",
    category: "logo",
    role: "primary-corporate-lockup-variant",
    priority: 3,
    path:
      "assets/logos/pckup-powered-by-senpex-monochrome-dark.svg",
    sourcePath:
      "source/official-2025/Brand Identity/Logos/Powered By Logo (Bigger Senpex Sublogo)/SVG/Pckup-Powered by-logo-all-gray.svg",
    usage: {
      purpose: "Single-color dark corporate lockup.",
      useWhen: [
        "A one-color reproduction is required on a white or light surface.",
      ],
      avoid: ["Do not use where the dark treatment loses contrast."],
    },
  },
  {
    id: "logo.powered-by-senpex.monochrome-light",
    category: "logo",
    role: "primary-corporate-lockup-variant",
    priority: 4,
    path:
      "assets/logos/pckup-powered-by-senpex-monochrome-light.svg",
    sourcePath:
      "source/official-2025/Brand Identity/Logos/Powered By Logo (Bigger Senpex Sublogo)/SVG/Pckup-Powered by-logo-all-white.svg",
    usage: {
      purpose: "Single-color light corporate lockup.",
      useWhen: [
        "A one-color reproduction is required on a dark surface or approved photography overlay.",
      ],
      avoid: ["Do not use on white or other light surfaces."],
    },
  },
  {
    id: "logo.powered-by-senpex.orange",
    category: "logo",
    role: "primary-corporate-lockup-variant",
    priority: 5,
    path: "assets/logos/pckup-powered-by-senpex-orange.svg",
    sourcePath:
      "source/official-2025/Brand Identity/Logos/Powered By Logo (Bigger Senpex Sublogo)/SVG/Pckup-Powered by-logo-all-orange.svg",
    usage: {
      purpose: "Single-color orange corporate lockup.",
      useWhen: [
        "An approved single-orange reproduction is required and final contrast is sufficient.",
      ],
      avoid: [
        "Do not use for normal-size text-equivalent content where contrast fails.",
      ],
    },
  },
  {
    id: "logo.standalone.dark",
    category: "logo",
    role: "standalone-lockup",
    priority: 20,
    path: "assets/logos/pckup-logo-dark.svg",
    sourcePath:
      "source/official-2025/Brand Identity/Logos/Logo/SVG/pckup-logo-dark.svg",
    usage: {
      purpose: "Standalone Pckup logo for light surfaces.",
      useWhen: [
        "An approved application explicitly omits the Senpex endorsement.",
      ],
      avoid: [
        "Do not prefer this over the canonical Powered by Senpex lockup.",
      ],
    },
  },
  {
    id: "logo.standalone.light",
    category: "logo",
    role: "standalone-lockup",
    priority: 21,
    path: "assets/logos/pckup-logo-light.svg",
    sourcePath:
      "source/official-2025/Brand Identity/Logos/Logo/SVG/pckup-logo-light.svg",
    usage: {
      purpose: "Standalone Pckup logo for dark surfaces.",
      useWhen: [
        "An approved application explicitly omits the Senpex endorsement.",
        "The background provides sufficient contrast.",
      ],
      avoid: [
        "Do not prefer this over the canonical Powered by Senpex lockup.",
      ],
    },
  },
  {
    id: "icon.tile.orange",
    category: "icon",
    role: "primary-icon-tile",
    priority: 1,
    path: "assets/logos/pckup-icon-orange.svg",
    sourcePath:
      "source/official-2025/Brand Identity/Logos/Icon/SVG/Icon-Orange.svg",
    usage: {
      purpose:
        "Default self-contained orange app, avatar, or social icon tile.",
      useWhen: ["A compact square identity is required."],
      avoid: ["Do not extract, recolor, or rearrange the symbol within the tile."],
    },
  },
  {
    id: "icon.tile.dark",
    category: "icon",
    role: "icon-tile-variant",
    priority: 2,
    path: "assets/logos/pckup-icon-dark.svg",
    sourcePath:
      "source/official-2025/Brand Identity/Logos/Icon/SVG/Icon-Dark.svg",
    usage: {
      purpose: "Dark self-contained icon tile.",
      useWhen: ["The dark tile treatment is approved for the application."],
      avoid: ["Do not recolor or rearrange the artwork."],
    },
  },
  {
    id: "icon.tile.light",
    category: "icon",
    role: "icon-tile-variant",
    priority: 3,
    path: "assets/logos/pckup-icon-light.svg",
    sourcePath:
      "source/official-2025/Brand Identity/Logos/Icon/SVG/Icon-Light.svg",
    usage: {
      purpose: "Light self-contained icon tile.",
      useWhen: ["The light tile treatment is approved for the application."],
      avoid: ["Do not recolor or rearrange the artwork."],
    },
  },
  {
    id: "motif.four-corners",
    category: "motif",
    role: "decorative-brand-device",
    priority: 1,
    path: "assets/logos/pckup-four-corners.svg",
    sourcePath:
      "source/official-2025/Brand Identity/Logos/Icon/4 Corners.svg",
    usage: {
      purpose: "Decorative four-corners brand motif.",
      useWhen: ["An approved composition calls for the complete motif."],
      avoid: ["Do not substitute it for the Pckup logo or icon."],
    },
  },
  {
    id: "motion.logo.full",
    category: "motion",
    role: "full-lockup-animation",
    priority: 1,
    path: "assets/motion/pckup-logo-full.mp4",
    sourcePath:
      "source/official-2025/Brand Identity/Motion/Pckup_LogoAni_Full.mp4",
    usage: {
      purpose: "Official full-logo animation.",
      useWhen: [
        "Motion is appropriate, playback is finite, and a static reduced-motion alternative is provided.",
      ],
      avoid: ["Do not loop indefinitely or modify timing and artwork."],
    },
  },
  {
    id: "motion.logo.icon",
    category: "motion",
    role: "icon-animation",
    priority: 2,
    path: "assets/motion/pckup-logo-icon.mp4",
    sourcePath:
      "source/official-2025/Brand Identity/Motion/Pckup_LogoAni_Icon.mp4",
    usage: {
      purpose: "Official icon-only animation.",
      useWhen: [
        "A compact motion identity is appropriate and a static reduced-motion alternative is provided.",
      ],
      avoid: ["Do not loop indefinitely or modify timing and artwork."],
    },
  },
  {
    id: "font.tasa-orbiter.variable",
    category: "font",
    role: "display-typeface",
    priority: 1,
    path:
      "assets/fonts/tasa-orbiter/TASAOrbiter-VariableFont_wght.ttf",
    sourcePath:
      "source/official-2025/Brand Identity/Fonts/TASA_Orbiter/TASAOrbiter-VariableFont_wght.ttf",
    usage: {
      purpose: "Canonical TASA Orbiter display-font source.",
      useWhen: ["Rendering approved display, headline, or stat roles."],
      avoid: ["Do not synthesize unavailable styles."],
    },
  },
  {
    id: "font.tasa-orbiter.license",
    category: "license",
    role: "font-license",
    priority: 1,
    path: "assets/fonts/tasa-orbiter/OFL.txt",
    sourcePath:
      "source/official-2025/Brand Identity/Fonts/TASA_Orbiter/OFL.txt",
    usage: {
      purpose: "License accompanying the canonical TASA Orbiter font.",
      useWhen: ["Distributing or reviewing font licensing."],
      avoid: ["Do not remove from redistributed font packages."],
    },
  },
  {
    id: "font.ibm-plex-sans.regular",
    category: "font",
    role: "body-typeface",
    priority: 1,
    path:
      "assets/fonts/ibm-plex-sans/IBMPlexSans-Regular.otf",
    sourcePath:
      "source/official-2025/Brand Identity/Fonts/IBM Plex/Sans/desktop/IBMPlexSans-Regular.otf",
    usage: {
      purpose: "IBM Plex Sans Regular for body and interface text.",
      useWhen: ["Rendering regular body, caption, or interface roles."],
      avoid: ["Do not synthesize italics or other missing styles."],
    },
  },
  {
    id: "font.ibm-plex-sans.medium",
    category: "font",
    role: "body-typeface",
    priority: 2,
    path: "assets/fonts/ibm-plex-sans/IBMPlexSans-Medium.otf",
    sourcePath:
      "source/official-2025/Brand Identity/Fonts/IBM Plex/Sans/desktop/IBMPlexSans-Medium.otf",
    usage: {
      purpose: "IBM Plex Sans Medium for emphasized interface text.",
      useWhen: ["Rendering approved medium-weight interface roles."],
      avoid: ["Do not synthesize unavailable styles."],
    },
  },
  {
    id: "font.ibm-plex-sans.semibold",
    category: "font",
    role: "body-typeface",
    priority: 3,
    path:
      "assets/fonts/ibm-plex-sans/IBMPlexSans-SemiBold.otf",
    sourcePath:
      "source/official-2025/Brand Identity/Fonts/IBM Plex/Sans/desktop/IBMPlexSans-SemiBold.otf",
    usage: {
      purpose: "IBM Plex Sans SemiBold for strong interface emphasis.",
      useWhen: ["Rendering approved semibold interface roles."],
      avoid: ["Do not synthesize unavailable styles."],
    },
  },
  {
    id: "font.ibm-plex-sans.bold",
    category: "font",
    role: "body-typeface",
    priority: 4,
    path: "assets/fonts/ibm-plex-sans/IBMPlexSans-Bold.otf",
    sourcePath:
      "source/official-2025/Brand Identity/Fonts/IBM Plex/Sans/desktop/IBMPlexSans-Bold.otf",
    usage: {
      purpose: "IBM Plex Sans Bold for strong body-copy emphasis.",
      useWhen: ["Rendering approved bold body or interface roles."],
      avoid: ["Do not synthesize unavailable styles."],
    },
  },
  {
    id: "font.ibm-plex-sans.license",
    category: "license",
    role: "font-license",
    priority: 1,
    path: "assets/fonts/ibm-plex-sans/license.txt",
    sourcePath:
      "source/official-2025/Brand Identity/Fonts/IBM Plex/Sans/web/woff/license.txt",
    usage: {
      purpose: "License accompanying the canonical IBM Plex Sans fonts.",
      useWhen: ["Distributing or reviewing font licensing."],
      avoid: ["Do not remove from redistributed font packages."],
    },
  },
];

function repositoryPath(absolutePath) {
  return path.relative(repositoryRoot, absolutePath).split(path.sep).join("/");
}

function mediaTypeFor(filePath) {
  return (
    MEDIA_TYPES.get(path.extname(filePath).toLowerCase()) ??
    "application/octet-stream"
  );
}

async function walkFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.name === ".DS_Store") {
      continue;
    }
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walkFiles(absolutePath)));
    } else if (entry.isFile()) {
      files.push(absolutePath);
    }
  }

  return files.sort();
}

async function hashFile(absolutePath) {
  const contents = await readFile(absolutePath);
  return createHash("sha256").update(contents).digest("hex");
}

async function describeFile(
  absolutePath,
  recordedPath = repositoryPath(absolutePath),
) {
  const metadata = await stat(absolutePath);
  return {
    path: recordedPath,
    bytes: metadata.size,
    mediaType: mediaTypeFor(absolutePath),
    sha256: await hashFile(absolutePath),
  };
}

function summarize(records) {
  const byMediaType = {};
  let totalBytes = 0;

  for (const record of records) {
    totalBytes += record.bytes;
    byMediaType[record.mediaType] =
      (byMediaType[record.mediaType] ?? 0) + 1;
  }

  return {
    fileCount: records.length,
    totalBytes,
    byMediaType: Object.fromEntries(
      Object.entries(byMediaType).sort(([a], [b]) => a.localeCompare(b)),
    ),
  };
}

async function buildSourceInventory(sourceDirectory) {
  const sourceFiles = await walkFiles(sourceDirectory);
  const records = [];

  for (const file of sourceFiles) {
    const sourceRelativePath = path
      .relative(sourceDirectory, file)
      .split(path.sep)
      .join("/");
    const recordedPath = `${historicalSourceRoot}/${sourceRelativePath}`;
    const record = await describeFile(file, recordedPath);
    if (withdrawnPrivateSourceChecksums.has(record.sha256)) {
      continue;
    }
    records.push({
      ...record,
      includedInPublicRepo: false,
    });
  }

  const brandGuidelinesPath =
    "source/official-2025/Brand Identity/Guidelines/Pckup Brand Guidelines.pdf";
  const brandStrategyPath =
    "source/official-2025/Brand Strategy/Pckup Brand Strategy.pdf";
  const indexedPaths = new Set(records.map((record) => record.path));

  if (
    !indexedPaths.has(brandGuidelinesPath) ||
    !indexedPaths.has(brandStrategyPath)
  ) {
    throw new Error("Both required official PDFs must be present.");
  }
  if (records.length !== expectedPrivateSourceRecordCount) {
    throw new Error(
      `Expected ${expectedPrivateSourceRecordCount} public provenance records after withdrawn variants were omitted; found ${records.length}.`,
    );
  }

  return {
    schemaVersion: "1.0.0",
    sourceSet: "pckup-official-2025",
    historicalArchiveRoot: historicalSourceRoot,
    status: "external-private-provenance",
    includedInPublicRepo: false,
    storage: {
      classification: "external-private",
      repositoryCopyPermitted: false,
      regenerationEnvironmentVariable: "PCKUP_SOURCE_DIR",
    },
    generatedBy: "scripts/build-inventory.mjs",
    documents: {
      bothOfficialPdfsPresent: true,
      includedInPublicRepo: false,
      brandGuidelines: brandGuidelinesPath,
      brandStrategy: brandStrategyPath,
    },
    summary: summarize(records),
    files: records,
  };
}

async function loadCheckedInSourceInventory() {
  const inventory = JSON.parse(await readFile(sourceInventoryPath, "utf8"));

  if (
    inventory.includedInPublicRepo !== false ||
    inventory.files.some((file) => file.includedInPublicRepo !== false)
  ) {
    throw new Error(
      "The checked-in source inventory must mark the private source and every file includedInPublicRepo: false.",
    );
  }
  if (
    inventory.summary.fileCount !== expectedPrivateSourceRecordCount ||
    inventory.files.length !== expectedPrivateSourceRecordCount
  ) {
    throw new Error(
      `The checked-in source inventory must contain ${expectedPrivateSourceRecordCount} records after withdrawn variants are omitted.`,
    );
  }

  return inventory;
}

async function buildAssetManifest(sourceInventory) {
  const sourceByPath = new Map(
    sourceInventory.files.map((record) => [record.path, record]),
  );
  const assets = [];

  for (const definition of assetDefinitions) {
    const absolutePath = path.join(repositoryRoot, definition.path);
    const record = await describeFile(absolutePath);
    const asset = {
      id: definition.id,
      category: definition.category,
      role: definition.role,
      status: "canonical",
      priority: definition.priority,
      path: record.path,
      bytes: record.bytes,
      mediaType: record.mediaType,
      sha256: record.sha256,
      ...(definition.dimensions ? { dimensions: definition.dimensions } : {}),
      usage: definition.usage,
    };

    if (definition.sourcePath) {
      const source = sourceByPath.get(definition.sourcePath);
      if (!source) {
        throw new Error(
          `Missing official source for ${definition.id}: ${definition.sourcePath}`,
        );
      }
      if (source.sha256 !== asset.sha256) {
        throw new Error(
          `Canonical asset differs from its recorded private-source checksum: ${definition.path}`,
        );
      }
      asset.provenance = {
        kind: "checksum-matched-private-source-inventory",
        sourcePath: source.path,
        sourceSha256: source.sha256,
        sourceIncludedInPublicRepo: false,
      };
    }

    assets.push(asset);
  }

  return {
    schemaVersion: "1.0.0",
    systemStatus: "definitive",
    generatedBy: "scripts/build-inventory.mjs",
    defaults: {
      logo: "logo.powered-by-senpex.official-final",
      icon: "icon.tile.orange",
      fullLogoMotion: "motion.logo.full",
      displayFont: "font.tasa-orbiter.variable",
      bodyFont: "font.ibm-plex-sans.regular",
    },
    policies: {
      logoPriority:
        "Use the BIGGER Powered by Senpex official-final lockup by default, followed by its reverse, monochrome-dark, monochrome-light, and orange variants as surface and reproduction needs require.",
      tagline:
        "The Anything, Anytime, Anywhere artwork is archival only and is not a canonical asset.",
      source:
        "The raw official source archive remains external/private. Canonical copied assets must match the checksums recorded in source/inventory.json.",
      publicRepository:
        "Only the files listed in this manifest are canonical public assets. Application-reference PNGs are excluded because their redistribution rights are unclear.",
    },
    summary: summarize(assets),
    assets,
    archivalExclusions: [
      {
        sourcePathPrefix:
          "source/official-2025/Brand Identity/Logos/Anything, Anytime, Anywhere/",
        classification: "archival-only",
        reason: "The tagline is not part of the definitive current system.",
      },
      {
        sourcePathPrefix:
          "source/official-2025/Brand Identity/Logos/Powered By Logo/",
        classification: "archival-only",
        reason:
          "Superseded by the BIGGER Powered by Senpex official-final family.",
      },
      {
        sourcePath:
          "source/official-2025/Brand Identity/Logos/Powered By Logo (Bigger Senpex Sublogo).zip",
        classification: "archival-container",
        reason:
          "The extracted, checksum-verified SVG family supplies the canonical production assets.",
      },
    ],
    publicRepositoryExclusions: [
      {
        pathPrefix: "examples/reference/",
        classification: "excluded-unclear-redistribution-rights",
        reason:
          "Application-reference PNGs are not canonical public assets and must not be distributed through this manifest.",
      },
    ],
  };
}

async function writeJson(filePath, value) {
  await writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

const sourceInventory = externalSourceRoot
  ? await buildSourceInventory(externalSourceRoot)
  : await loadCheckedInSourceInventory();
const assetManifest = await buildAssetManifest(sourceInventory);

if (externalSourceRoot) {
  await writeJson(sourceInventoryPath, sourceInventory);
}
await writeJson(assetManifestPath, assetManifest);

console.log(
  externalSourceRoot
    ? `Regenerated provenance for ${sourceInventory.summary.fileCount} external/private source files (${sourceInventory.summary.totalBytes} bytes).`
    : `Used checked-in provenance for ${sourceInventory.summary.fileCount} external/private source files (${sourceInventory.summary.totalBytes} bytes); no raw source directory was read.`,
);
console.log(
  `Verified ${assetManifest.summary.fileCount} canonical public assets (${assetManifest.summary.totalBytes} bytes).`,
);
console.log(repositoryPath(sourceInventoryPath));
console.log(repositoryPath(assetManifestPath));
