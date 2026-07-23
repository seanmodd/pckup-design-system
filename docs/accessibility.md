# Accessibility

Pckup experiences meet WCAG 2.2 Level AA across web and mobile.

## Perceivable

- Normal text reaches 4.5:1 contrast; large text reaches 3:1.
- Essential icons, focus indicators, controls, and data graphics reach 3:1.
- Information never depends on color, position, shape, sound, or motion alone.
- Images have purposeful alt text; decorative images have empty alt text.
- Video includes captions and transcripts; provide audio description when
  visual content carries meaning not present in audio.
- Content survives 200% text scaling and reflows at 400% zoom.

## Operable

- Every action works with a keyboard and follows a logical focus order.
- Focus is always visible and is not obscured by sticky content.
- Pointer targets are at least 44 × 44 px.
- Drag interactions have a non-drag alternative.
- Time limits are avoided or can be extended.
- Reduced-motion preferences receive an immediate, meaningful state.

## Understandable

- Navigation, labels, and component behavior remain consistent.
- Forms expose visible labels, requirements, help, and errors.
- Errors identify the field and describe how to fix it.
- Submitted data is reviewed before consequential actions.
- Authentication does not rely on memory puzzles or unnecessary cognitive
  tests.

## Robust

- Use native HTML semantics before ARIA.
- Components have stable names, roles, values, and states.
- Status updates announce only meaningful changes.
- Test with keyboard, screen reader, browser zoom, forced colors, reduced
  motion, and mobile text scaling.

## Approved high-value contrast pairs

| Foreground | Background | Ratio |
| --- | --- | ---: |
| White `#FFFFFF` | Black `#2D2D2D` | 13.77:1 |
| Ink `#111111` | Orange `#F14108` | 4.95:1 |
| Black `#2D2D2D` | Light Orange `#F78129` | 5.33:1 |
| White `#FFFFFF` | Action Orange `#B12D00` | 6.47:1 |
| White `#FFFFFF` | Information `#175CD3` | 5.99:1 |

Pckup Black on Orange and White on Orange are not approved for normal-sized
text.
