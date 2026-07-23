# Pckup canonical tokens

`pckup.tokens.json` is the design-system source of truth. It follows the Design
Tokens Community Group 2025.10 format and uses structured sRGB color values,
typed dimensions, aliases, and composite typography tokens.

`pckup.css` is the web-ready representation of the same decisions. Components
must consume semantic or component variables rather than primitive colors.

## Identity

- The primary brand signature is **Powered by Senpex**.
- The tagline lockups are excluded from the canonical identity system.
- The standalone symbol must render at least 32 CSS px high.
- The primary logo must render at least 36 CSS px high.
- Logo components must use approved SVG assets and named treatments; they must
  not expose unrestricted color overrides.

## Official palette

The official palette contains exactly these eight brand colors:

| Token | Hex |
|---|---|
| `color.primitive.brand.orange` | `#F14108` |
| `color.primitive.brand.green` | `#084D53` |
| `color.primitive.brand.red` | `#731818` |
| `color.primitive.brand.creme` | `#EFECD9` |
| `color.primitive.brand.orange-light` | `#F78129` |
| `color.primitive.brand.black` | `#2D2D2D` |
| `color.primitive.brand.light-grey` | `#F6F6F6` |
| `color.primitive.brand.stone` | `#EDEDED` |

Digital companion colors exist only to make text, controls, focus, and
information states accessible. They do not replace official brand colors in
identity artwork.

## Accessible color usage

- Normal text must reach at least 4.5:1 against its rendered background.
- Essential controls, states, and graphics must reach at least 3:1 against
  adjacent colors.
- Use `color.semantic.text.on-brand` on the canonical Orange surface.
- Use semantic action colors for buttons and links; do not place normal-size
  White or Pckup Black text on canonical Orange.
- Pair every status color with a label, icon, or other non-color cue.
- Use the two-layer focus treatment: 2 px White separation plus a 2 px Pckup
  Black outer indicator.

Verified key pairs:

| Foreground | Background | Contrast |
|---|---|---:|
| `#111111` | `#F14108` | 4.945365:1 |
| `#FFFFFF` | `#B12D00` | 6.471940:1 |
| `#FFFFFF` | `#922500` | 8.444501:1 |
| `#FFFFFF` | `#084D53` | 9.559436:1 |
| `#2D2D2D` | `#F78129` | 5.329763:1 |
| `#FFFFFF` | `#731818` | 11.213093:1 |
| `#FFFFFF` | `#175CD3` | 5.986454:1 |

## Typography

Display roles use `"TASA Orbiter", Arial, sans-serif`.

Body and interface roles use `"IBM Plex Sans", Arial, sans-serif`.

Canonical role rules:

| Role | Family | Weight | Line height | Tracking |
|---|---|---:|---:|---:|
| Eyebrow | IBM Plex Sans | 500 | 1.10 | 0 |
| Hero | TASA Orbiter | 700 | 1.05 | -0.02em |
| Heading 2 | TASA Orbiter | 500 | 1.10 | -0.02em |
| Body | IBM Plex Sans | 400 | 1.20 | 0 |
| Body strong | IBM Plex Sans | 700 | 1.20 | 0 |
| Display stat | TASA Orbiter | 700 | 0.85 | 0 |
| Caption | IBM Plex Sans | 400 | 1.25 | 0 |

`typography.body-reading` uses a 1.50 line height for long-form digital
reading. `typography.caption-digital` uses 1.40 where a caption contains more
than a short label. The 0.85 stat line height is restricted to single-line,
visually tested numerals.

Responsive CSS sizes:

- Hero: `clamp(3rem, 7vw, 5.5rem)`
- Display L: `clamp(2.5rem, 5vw, 4rem)`
- Heading 1: `clamp(2rem, 4vw, 3rem)`
- Heading 2: `clamp(1.75rem, 3vw, 2.25rem)`
- Stat: `clamp(2.5rem, 6vw, 4.5rem)`

## Spacing, shape, and layout

The spacing scale is based on 4 CSS px:

`0, 4, 8, 12, 16, 24, 32, 48, 64, 96`

Radii:

- 4 px: compact elements
- 8 px: controls
- 12 px: cards
- 16 px: panels
- Pill: status chips and equivalent compact labels

Breakpoints:

- Small: 480 px
- Tablet: 768 px
- Desktop: 1024 px
- Wide: 1280 px
- Extra wide: 1536 px

Grid:

- Mobile: 4 columns, 16 px gutter, 16 px gap
- Tablet: 8 columns, 24 px gutter, 24 px gap
- Desktop: 12 columns, 32 px gutter, 24 px gap
- Maximum content width: 1280 px

## Motion

- Micro feedback: 100 ms
- Fast feedback: 160 ms
- Standard transition: 200 ms
- Panel transition: 300 ms
- Expressive moment: 500 ms maximum
- Standard easing: `cubic-bezier(0.2, 0, 0, 1)`
- Exit easing: `cubic-bezier(0.4, 0, 1, 1)`

The CSS companion sets nonessential durations to zero when
`prefers-reduced-motion: reduce` is active.

## Component rules

- Components use `color.semantic.*` or `component.*` aliases.
- Components never contain raw brand hex values.
- Interactive targets use a 44 by 44 CSS px minimum.
- Links remain visually identifiable without relying on hue alone.
- Text fields keep visible labels; placeholders do not replace labels.
- Status components always expose plain-language text and a programmatic state.
- Forced-colors and keyboard focus behavior remain available.

## Validation

From the repository root:

```sh
node scripts/validate-tokens.mjs
node scripts/verify-contrast.mjs
```

`validate-tokens.mjs` checks JSON structure, token types, aliases, the complete
official palette, identity metadata, and key CSS parity.

`verify-contrast.mjs` resolves semantic aliases and verifies the required text,
action, status, border, and focus combinations using the WCAG relative
luminance algorithm.
