# Private source provenance

The raw `official-2025` source package is intentionally **not included in this
public repository**. It remains in controlled external/private storage. Do not
commit the PDFs, font package, ZIP archive, After Effects project, extracted
logo collections, or other raw delivery files.

`inventory.json` is the public provenance record for that private package. It
retains 273 historical filenames, byte sizes, media types, and SHA-256
checksums while marking the source set and every file
`includedInPublicRepo: false`. A catalog entry documents that a file existed in
the received package; it does not grant redistribution rights.

Four withdrawn icon color-variant files are intentionally omitted from the
public provenance catalog.

The current repository design system is definitive. Use its canonical
manifests, tokens, documentation, components, and curated assets when the
private source is incomplete or inconsistent.

## Source documents recorded in the inventory

Both expected PDFs were present in the private source delivery:

- `Brand Identity/Guidelines/Pckup Brand Guidelines.pdf`
- `Brand Strategy/Pckup Brand Strategy.pdf`

They are cataloged by checksum in `inventory.json` but are not distributed here.

## Maintainer-only regeneration

`scripts/build-inventory.mjs` is a provenance-maintenance utility, not a normal
validation or CI dependency. The public repository does not require access to
the private archive.

With no environment variable, the script reads the checked-in inventory and
rebuilds `assets/manifest.json` from public canonical files:

```sh
node scripts/build-inventory.mjs
```

An authorized maintainer can regenerate the 273-file provenance catalog by
pointing `PCKUP_SOURCE_DIR` at the external directory that represents the root
of the original `official-2025` package:

```sh
PCKUP_SOURCE_DIR=/absolute/private/path/official-2025 \
  node scripts/build-inventory.mjs
```

Never point this variable at a directory intended for publication. Do not edit,
rename, normalize, optimize, re-export, or delete files in the external
archive. A future official delivery should receive a new source-set identifier
and inventory rather than replacing this historical record.

## Known source inconsistencies and exclusions

- Some Brand Guidelines copy refers to “Steady Energy,” and some promised
  application or motion guidance is incomplete. Those passages do not override
  the definitive repository system.
- The private `Anything, Anytime, Anywhere` tagline artwork is archival only
  and is not a canonical asset.
- Two Powered by Senpex logo families existed in the private package. The
  canonical family comes from the **BIGGER Powered by Senpex** package, with
  `Pckup-Powered by-logo-official-final.svg` as the default lockup. The earlier
  smaller-Senpex family is archival only.
- Numerous IBM Plex webfont files had conflicted-copy filenames, and some files
  named for IBM Plex Sans contained IBM Plex Serif names. Only the curated
  public files listed in `assets/manifest.json` are canonical.
- Standalone fragments and source project files remain private provenance, not
  approved production assets.
- Application-reference PNGs are excluded from the canonical public asset
  manifest because their redistribution rights are unclear.
