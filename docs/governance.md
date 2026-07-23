# Governance

## Canonical authority

The manifest, agent rules, tokens, asset manifest, and complete specification
are canonical. Component source demonstrates those rules. The source archive is
immutable evidence and is not edited to resolve inconsistencies.

## Change workflow

1. Document the need and affected users.
2. Confirm no existing token, component, or pattern solves it.
3. Make the smallest reusable change.
4. Update all affected documentation and examples.
5. Add or update automated checks.
6. Validate accessibility and responsive behavior.
7. Run `npm run validate`.
8. Record the release in `CHANGELOG.md`.

## Review checklist

- Uses the primary Powered by Senpex signature where space permits.
- Contains no archived tagline artwork.
- Uses semantic tokens with no one-off values.
- Reuses existing components and variants.
- Works at all supported breakpoints and text zoom levels.
- Passes keyboard and screen-reader review.
- Provides visible focus, adequate targets, accessible names, and error
  recovery.
- Meets contrast requirements in default, hover, active, focus, disabled, and
  status states.
- Honors reduced motion.
- Uses approved voice and delivery terminology.

## Source resolution

Canonical rules correct obvious source errors while preserving the original
files. Examples include the Deep Red RGB transcription, contradictory summary
type labels, unrelated placeholder copy, and legacy brand references in
strategy material. The corrected values in tokens and the complete
specification control implementation.
