# Open Design — extracted design system

A standalone, drop-in CSS distillation of the Open Design app's own visual system. Extracted from `apps/web/src/index.css` (open-design v0.7.0).

## Files
- `design-system.css` — tokens (light + dark) + component primitives. ~350 lines, no dependencies.
- `preview.html` — open in a browser to see every primitive at once.

## Use it

```html
<link rel="stylesheet" href="design-system.css" />
```

Themes:
- Default is light.
- `<html data-theme="dark">` forces dark.
- No attribute → follows OS `prefers-color-scheme`.

## What's in here

| Layer | Notes |
|------|-------|
| **Tokens** | Surface, text, accent, semantic status (green/blue/purple/red/amber), shadow, radius, font stacks |
| **Buttons** | `.primary` (terracotta CTA), `.primary-ghost`, `.ghost`, `.subtle`, `.icon-btn`, transient `.is-success-flash` |
| **Inputs** | `input/textarea/select` with blue focus ring; `.quiet-focus` parent for neutral focus |
| **Custom select** | `.od-select` family — trigger + portal/inline menu + options + grouped headers |
| **Surfaces** | `.panel`, `.card`, `.popover`, `.divider` (synthesized from app patterns) |
| **Pills** | `.pill` + `.green/.blue/.purple/.red/.amber/.accent` (synthesized from semantic tokens) |
| **Utilities** | `.sr-only` |

## Design principles (from the source)

1. **Warm-paper neutral chrome.** App surfaces never bias the generated content — no brand color in panel backgrounds.
2. **Accent ≠ selection.** `--accent` (terracotta) is for primary CTAs only. `--selected` (blue) marks the currently picked option — they can coexist on one screen without competing.
3. **Quieter focus in CTA-loud panels.** Use `.quiet-focus` on form ancestors when an orange CTA must remain the loudest element.
4. **Semantic status tints come with bg + border + text.** Use the trio together (`--green` + `--green-bg` + `--green-border`) for pill/banner cohesion in both themes.

## What was deliberately left out
- App-shell layout (`.app`, `.workspace-shell`, tab strips, traffic-light spacing) — too specific to Electron + Next.
- Chat composer, mention popover, fidelity cards, artifact strip, design-system picker — feature surfaces, not primitives.
- Plugin and Pets-specific styling, Codex panels, Arabic/Persian RTL pass.

If you need any of those, the source sections are clearly delimited in `apps/web/src/index.css` (grep for `/* -------- `).
