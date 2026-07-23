# Pckup Design System instructions

This repository is the canonical design reference for Pckup.

## Read order

1. Read `design-system.manifest.json`.
2. Read `docs/DESIGN_SYSTEM.md`.
3. Read `tokens/pckup.tokens.json` and `assets/manifest.json`.
4. Inspect the closest production component and composed example before
   creating new UI.

## Non-negotiable rules

- Use the larger `Powered by Senpex` lockup as the primary brand signature.
- Use a standalone Pckup wordmark or symbol only when the primary signature
  cannot remain legible.
- Do not use the archived “Anything, Anytime, Anywhere” artwork.
- Do not alter logo geometry, color relationships, spacing, or proportions.
- Use semantic design tokens. Never introduce an arbitrary color, font,
  spacing value, radius, shadow, breakpoint, or motion value.
- Use TASA Orbiter for expressive display typography and IBM Plex Sans for
  body copy, controls, data, labels, and operational UI.
- Build responsive layouts mobile-first.
- Meet WCAG 2.2 AA. Preserve visible focus, keyboard access, semantic HTML,
  programmatic names, error recovery, 44 × 44 px targets, and reduced motion.
- Never communicate delivery status with color alone.
- Treat paths cataloged in `source/inventory.json` as private immutable
  evidence, not direct implementation inputs.
- Prefer an existing component or pattern before adding a new variant.

## Visual character

Pckup is precise, energetic, reliable, human, and modern. Interfaces should feel
operationally confident rather than decorative: clear hierarchy, generous
space, strong typography, meaningful orange accents, confident black anchors,
and direct status language.

## Validation

Run `npm run validate`. A change is incomplete while any validation fails.
