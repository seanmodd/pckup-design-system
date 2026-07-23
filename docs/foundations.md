# Foundations

## Color

Use the official eight-color palette through semantic tokens. Orange builds
recognition; Green creates confident accessible anchors; Creme adds warmth;
Black, Light Grey, and Stone create a crisp operational base. Deep Red and
Light Orange add controlled range.

Never assume that a brand-color pairing is accessible. Follow the tested
foreground/background pairs in `tokens/pckup.tokens.json`.

## Typography

TASA Orbiter carries expressive brand moments. IBM Plex Sans carries reading,
controls, data, and operations. Use Arial only as a fallback. Detailed type
roles and the digital scale are in `docs/DESIGN_SYSTEM.md`.

## Spacing

The base unit is 4 px. Use only tokenized values. Large spatial jumps create a
confident editorial rhythm; dense product areas still maintain touch-target and
readability requirements.

## Shape

Controls use 8 px corners, cards 12 px, feature panels 16 px, and pills a full
radius. Keep shapes functional and clean. Avoid mixing unrelated corner styles.

## Elevation

Use borders and surface contrast before shadows. Elevation levels:

- Level 0: no shadow.
- Level 1: resting card or floating control.
- Level 2: dropdown, popover, or sticky shell.
- Level 3: modal or critical overlay.

## Grid and breakpoints

Breakpoints are 480, 768, 1024, and 1280 px. Use a four-column mobile grid,
eight-column tablet grid, and twelve-column desktop grid. Layouts reflow rather
than simply scale down.

## Motion

Use tokenized durations and easing. Motion clarifies state and direction; it
never blocks work or becomes a background spectacle. Always provide a
reduced-motion outcome.
