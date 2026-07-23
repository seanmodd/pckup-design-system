# Pckup Design System

The definitive brand and product design system for Pckup, the AI-powered
last-mile delivery platform. This repository combines the complete 2025 brand
source package with implementation-ready rules, design tokens, accessible React
components, and representative product examples.

The primary Pckup signature is the larger **Powered by Senpex** lockup. Use the
standalone Pckup wordmark or symbol only when the full signature cannot remain
legible.

## Start here

| Need | Canonical reference |
| --- | --- |
| Rules for Claude and other coding agents | [`CLAUDE.md`](CLAUDE.md) |
| Machine-readable system map | [`design-system.manifest.json`](design-system.manifest.json) |
| Complete design specification | [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) |
| Portable text specification | [`docs/PCKUP_DESIGN_SYSTEM.txt`](docs/PCKUP_DESIGN_SYSTEM.txt) |
| Design tokens | [`tokens/pckup.tokens.json`](tokens/pckup.tokens.json) |
| Production assets | [`assets/manifest.json`](assets/manifest.json) |
| Component contracts | [`components/catalog.json`](components/catalog.json) |
| Component examples | [`src/components`](src/components) |
| Official source archive | [`source/README.md`](source/README.md) |
| Claude Design setup copy | [`CLAUDE_DESIGN_SETUP.md`](CLAUDE_DESIGN_SETUP.md) |

## Run the reference implementation

```bash
npm install
npm run dev
```

Run the full quality gate before publishing changes:

```bash
npm run validate
```

This checks the token contract, color contrast, asset references, TypeScript,
and production build.

## Authority order

When two files appear to conflict, follow this order:

1. `design-system.manifest.json`
2. `CLAUDE.md`
3. `tokens/pckup.tokens.json` and `assets/manifest.json`
4. `docs/DESIGN_SYSTEM.md` and the focused documents in `docs/`
5. Component source and examples
6. The private-source provenance catalog in `source/inventory.json`

The original source archive remains intact in controlled private storage. Its
273-file public checksum catalog is included for provenance. Canonical files resolve
source typos, ambiguities, accessibility gaps, and missing digital-system rules
without altering the originals.

## Repository policy

- Do not publish or modify the external private source archive.
- Do not use archived tagline artwork in new work.
- Do not redraw, recolor, stretch, crop, or rearrange a logo.
- Use semantic tokens in interface code; never hard-code brand colors.
- Meet WCAG 2.2 AA for all customer and operator experiences.
- Keep every component usable with keyboard, screen reader, zoom, reduced
  motion, and high-contrast preferences.

All Pckup and Senpex brand assets remain the property of their respective
owners. Their presence here does not grant third-party reuse rights.
