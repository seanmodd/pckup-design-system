# Pckup Design System

Version 1.0.0 · Canonical specification · 23 July 2026

This specification unifies the complete Pckup 2025 rebrand package, the Pckup
brand strategy, and the implementation rules required for accessible marketing,
product, mobile, email, social, print, and physical experiences.

## 1. Brand foundation

### Purpose

To bring excellence in everything we do, from products to service, in order to
enable businesses to keep their promises and ensure customers can trust every
arrival.

### Vision

To be the leading AI-powered logistics platform for last-mile delivery.

### Positioning

Pckup is the trusted delivery partner for organizations that need reliable
on-demand delivery at scale. The platform replaces fragmented systems, poor
service, and limited visibility with intelligent orchestration, full-service
operations, and responsive human support. The result is greater trust, speed,
control, and accountability from dispatch to doorstep.

### Values

- **Reliability:** deliver on every promise and earn trust through consistency.
- **Innovation:** turn complexity into practical intelligence.
- **Accountability:** own the outcome from dispatch to doorstep.
- **Excellence:** improve every detail with precision, quality, and care.
- **Humanity:** remember the person behind every route and every arrival.

### Audiences

1. Enterprise retail and ecommerce operations teams managing high-volume,
   time-sensitive, or multi-location delivery.
2. B2B service providers and wholesalers requiring scheduled, special-handling,
   or customer-critical delivery.
3. Small and local businesses that need professional delivery without building
   an in-house fleet.

## 2. Identity system

### Primary signature

The larger **Pckup — Powered by Senpex** lockup is the primary signature for
company, marketing, sales, product-shell, partnership, and external
communications. Use `assets/logos/pckup-powered-by-senpex.svg` by default.

Maintain a clearly prominent signature:

- Desktop and large-format default width: 224 px or larger.
- Mobile default width: 184 px or larger.
- Absolute minimum width: 160 px.
- Never make the Senpex relationship unreadably small.
- Do not detach, resize, or reposition the Senpex sublogo inside the lockup.

Standalone Pckup wordmarks and symbols remain part of the identity and are used
only when the full signature cannot remain legible: favicons, app icons, compact
navigation, small physical marks, and tightly constrained partner grids.

### Approved signature variants

| Surface | Asset |
| --- | --- |
| White, Creme, Light Grey, Stone | `pckup-powered-by-senpex.svg` |
| Green, Deep Red, Black, dark photo | `pckup-powered-by-senpex-reverse.svg` |
| One-color dark production | `pckup-powered-by-senpex-monochrome-dark.svg` |
| One-color light production | `pckup-powered-by-senpex-monochrome-light.svg` |
| Special one-color orange production | `pckup-powered-by-senpex-orange.svg` |

### Clear space and sizing

Let `H` be the height of the Pckup symbol and `x = H ÷ 2`. Keep at least `x`
clear space on all four sides of every mark. No text, image focal point, crop,
border, or partner mark may enter this zone.

Minimum sizes for constrained standalone marks:

- Pckup wordmark: 36 px high.
- Pckup symbol: 32 px high.
- Powered by Senpex lockup: 160 px wide.

Increase the size whenever reproduction, distance, motion, or image complexity
reduces legibility.

### Logo prohibitions

Never:

- stretch, skew, rotate, outline, redraw, crop, or rearrange the mark;
- recolor individual parts or apply unapproved gradients, effects, or shadows;
- place the full-color mark on a surface that obscures any element;
- use a low-resolution raster when SVG is available;
- place content inside its clear-space zone;
- combine it with archived tagline artwork;
- type “Pckup” as a substitute for the artwork in a branded signature.

## 3. Color

### Official brand palette

| Token | Hex | RGB | Role |
| --- | --- | --- | --- |
| Orange | `#F14108` | 241, 65, 8 | Energy, recognition, accents |
| Green | `#084D53` | 8, 77, 83 | Trust, depth, hero surfaces |
| Deep Red | `#731818` | 115, 24, 24 | Depth, editorial emphasis |
| Creme | `#EFECD9` | 239, 236, 217 | Warm background |
| Light Orange | `#F78129` | 247, 129, 41 | Secondary accent |
| Black | `#2D2D2D` | 45, 45, 45 | Primary text and dark marks |
| Light Grey | `#F6F6F6` | 246, 246, 246 | Subtle surface |
| Stone | `#EDEDED` | 237, 237, 237 | Dividers and grouped surface |

White `#FFFFFF` is the base canvas and inverse text color. Digital-only
functional colors and interaction states are defined in
`tokens/pckup.tokens.json`.

### Color behavior

- Orange is the recognition accent, not the default body-text color.
- Green is the preferred strong digital surface because white text reaches
  accessible contrast.
- White on Orange and Pckup Black on Orange do not meet the 4.5:1 normal-text
  requirement. Use Ink `#111111` on Orange, or use the semantic action tokens
  that pair an accessible dark-orange surface with white.
- Use Deep Red for branded depth; use the semantic danger token for system
  errors.
- Functional status always includes an icon, label, or message in addition to
  color.
- Use semantic variables in code. Primitive colors are for token composition,
  artwork, data visualization, and documented exceptions.

## 4. Typography

### Families

- **TASA Orbiter:** primary brand and display family. Use Regular, Medium,
  SemiBold, Bold, and ExtraBold.
- **IBM Plex Sans:** supporting family for paragraphs, controls, labels, tables,
  dense information, and operational UI.
- **Arial:** universal fallback. Arial Black is permitted only when an
  ExtraBold display fallback is genuinely required.

Use the curated local font files in `assets/fonts/`. Do not substitute a similar
typeface while approved files are available.

### Brand type palette

| Role | Family and weight | Case | Line height | Tracking |
| --- | --- | --- | --- | --- |
| Eyebrow | IBM Plex Sans Medium | Sentence | 110% | 0 |
| Hero headline | TASA Orbiter Bold | Sentence | 105% | -0.02em |
| Secondary headline | TASA Orbiter Medium | Sentence | 110% | -0.02em |
| Body emphasis | IBM Plex Sans Bold | Sentence | 120% minimum |
| Body | IBM Plex Sans Regular | Sentence | 120% minimum; 150% digital |
| Display statistic | TASA Orbiter Bold | Sentence/numeric | 85% |
| Caption | IBM Plex Sans Regular | Sentence | 125% print; 140% digital |
| Marketing CTA | TASA Orbiter SemiBold | Sentence | 110% | 0 |
| Product CTA | IBM Plex Sans Medium | Sentence | 125% | 0 |

Detailed type-role rules take precedence over contradictory summary diagrams in
the original PDF. Ordinary numerals and data use IBM Plex Sans; expressive
display statistics use TASA Orbiter.

### Digital scale

- Display XL: `clamp(3rem, 7vw, 5.5rem)`, 105%, Bold.
- Display L: `clamp(2.5rem, 5vw, 4rem)`, 105%, Bold.
- Heading 1: `clamp(2rem, 4vw, 3rem)`, 105%, Bold.
- Heading 2: `clamp(1.75rem, 3vw, 2.25rem)`, 110%, Medium.
- Heading 3: 1.5rem, 115%, SemiBold.
- Heading 4: 1.25rem, 120%, SemiBold.
- Body large: 1.125rem, 150%, Regular.
- Body: 1rem, 150%, Regular.
- UI and caption: 0.875rem minimum, 140%, Medium or Regular.

Use sentence case. Reserve all caps for short operational micro-labels where
letter spacing and assistive readability remain sound. Never set paragraphs in
all caps.

## 5. Layout and spatial system

Use the 4 px spacing scale in tokens. Standard values are 4, 8, 12, 16, 24, 32,
48, 64, and 96 px.

- Page container: 1280 px maximum with 24 px mobile, 40 px tablet, and 64 px
  desktop gutters.
- Marketing grid: 12 columns desktop, 8 tablet, 4 mobile.
- Product grid: 12 columns desktop, 6 tablet, 4 mobile.
- Section rhythm: 64–96 px desktop and 48–64 px mobile.
- Text measure: 45–75 characters; aim for 60–70 in long-form content.
- Dense operational content may use 8–16 px internal spacing; touch targets
  remain at least 44 × 44 px.
- Align to content, not decoration. Preserve breathing room around headlines,
  logos, critical numbers, and primary actions.

Corners use 8 px for controls, 12 px for cards, 16 px for prominent panels, and
999 px only for pills. Shadows are quiet and structural; borders and surface
changes are preferred in data-heavy interfaces.

## 6. Imagery and graphic language

Photography should show real movement, people, businesses, packages, streets,
and operational context. Favor candid competence and human connection over
staged handshakes, generic warehouses, abstract “AI” graphics, or unsafe
delivery behavior.

- Use diverse, credible people and real environments.
- Show a clear subject and purposeful action.
- Leave intentional negative space for typography.
- Preserve natural color; keep Orange as a deliberate accent.
- Apply a Green-to-transparent or Black-to-transparent overlay when white type
  needs a stable photo surface.
- Never place copy over a busy focal area.
- Write concise alt text describing the image’s purpose and essential action.
- Decorative imagery uses empty alt text.

The Four Corners motif is a supporting device for framing, focus, mapping, and
transition. It cannot replace the primary signature or be used as a decorative
pattern so frequently that it competes with content.

## 7. UI system

### Core components

The reference implementation includes:

- `Logo`
- `TopNav`
- `Button`
- `TextField`
- `Card`
- `StatusBadge`
- `TrackingTimeline`

Each component exposes a small, meaningful variant set and consumes semantic
tokens. Prefer composition over creating visually arbitrary variants.

### Product patterns

- Put the highest-value delivery state, ETA, exception, and next action first.
- Use explicit labels such as “Picked up,” “In transit,” “Delayed,” and
  “Delivered.” Avoid vague copy such as “Something went wrong.”
- Pair every status color with an icon and text.
- Preserve entered data when validation fails.
- Confirm destructive actions and provide recovery where possible.
- Use skeletons only for content whose structure is known; use progress text
  when duration or stages matter.
- Empty states explain what is absent, why it matters, and the next action.
- Maps must have a textual equivalent for route, driver, stop, and ETA data.
- Tables require real headers, responsive overflow, and non-color status cues.

### Responsive behavior

Start with the smallest supported viewport. Reflow instead of shrinking.
Primary actions become full-width only when that improves scanning and reach.
Navigation collapses to a labeled menu control. Data cards stack in priority
order. Never hide essential delivery status, support access, or legal content.

## 8. Motion

Motion communicates continuity, direction, progress, and confirmation.

- Micro interaction: 120–180 ms.
- Standard transition: 180–240 ms.
- Emphasized entrance: 240–360 ms.
- Use ease-out for entrances, ease-in for exits, and standard ease for
  state-to-state transitions.
- Animate opacity and transform when possible.
- Do not use looping decorative motion near operational content.
- Logo-motion source files are suitable for brand intros only; do not interrupt
  task completion or delay access to content.
- Under `prefers-reduced-motion: reduce`, remove nonessential animation and use
  an immediate final state.

## 9. Voice and content

Pckup sounds professional, not corporate; friendly, not careless; innovative,
not overhyped. Write with calm confidence and direct ownership.

- Lead with the outcome or current state.
- Use plain, specific language and active voice.
- Name the action, timeframe, and owner when known.
- Explain what changed and what the user can do next.
- Avoid unsupported superlatives, guarantees, jargon, and AI hype.
- Use “delivery,” “courier,” “pickup,” “drop-off,” “route,” and “arrival”
  consistently.
- Use “Pckup” exactly, with that spelling and capitalization.
- Use “Senpex” only as part of the approved ownership relationship or when
  discussing the parent organization.

Examples:

- “Your delivery arrives between 2:35 and 2:50 PM.”
- “Pickup is delayed by 12 minutes. We’ve notified the recipient.”
- “We couldn’t save this address. Check the apartment number and try again.”
- “No active deliveries. Create a delivery when you’re ready.”

## 10. Accessibility

Every digital experience targets WCAG 2.2 Level AA.

- Normal text contrast: at least 4.5:1.
- Large text and essential graphical boundaries: at least 3:1.
- Visible two-part focus indicator on every interactive element.
- All functions available from a keyboard, in a logical order, without traps.
- Pointer targets at least 44 × 44 px.
- Text remains usable at 200% zoom and layout reflows at 400%.
- Form controls have visible labels, instructions, programmatic errors, and
  retained values.
- Status updates use appropriate live-region behavior without excessive
  announcements.
- Authentication and help flows avoid unnecessary cognitive tests.
- Motion honors reduced-motion preferences.
- Audio/video includes captions, transcript, and description where required.

Accessibility is part of component completion, not a later review phase.

## 11. Applications

### Marketing

Use bold TASA headlines, focused messages, strong Green or neutral surfaces,
selective Orange emphasis, authentic delivery photography, and one clear
primary action. The Powered by Senpex signature is prominent in header and
footer identity.

### Product

Use IBM Plex Sans for controls and data. Reserve TASA for page titles, major
states, and selected statistics. Optimize for speed, clarity, scanning, and
exception handling.

### Mobile

Respect safe areas, reach, system text scaling, platform navigation, 44 px
targets, and offline/weak-network states. Use the full signature on splash,
sign-in, about, and major brand surfaces; use the symbol only for the app icon
and compact chrome.

### Email and social

Keep live text live, provide alt text, and place critical information outside
images. Email layouts are single-column and resilient in dark mode. Social
assets need a recognizable Powered by Senpex signature with clear space and
platform-safe margins.

### Print and physical

Use supplied vector artwork, production color values from the source PDF, and
proof at final size. Validate contrast, material, finish, lighting, viewing
distance, and minimum size before production.

### Partnerships

Use the provided lockup geometry. Match optical weight, not bounding-box size.
Separate marks with the prescribed divider and preserve each brand’s clear
space. Pckup’s own Powered by Senpex relationship remains intact.

## 12. Governance

The canonical files in this repository control implementation. The official
source archive remains untouched and complete.

For every design-system change:

1. State the user or system need.
2. Reuse existing tokens and components first.
3. Add or revise the smallest coherent primitive.
4. Update rules, tokens, component examples, and tests together.
5. Run `npm run validate`.
6. Review keyboard, screen-reader, zoom, contrast, responsiveness, motion, and
   visual consistency.
7. Record the change in `CHANGELOG.md`.

Do not introduce one-off values to solve local layout problems. A new value
must serve a reusable role and be reflected in the canonical token contract.

## Source preservation

Both supplied PDFs and every provided logo, typeface, motion file, application
example, working file, and export remain intact in controlled private storage.
See `source/inventory.json` for the complete 277-file checksum catalog. Approved
public derivatives live under `assets/`. The canonical layer preserves every
original design rule while resolving implementation ambiguity and adding the
complete digital system above.
