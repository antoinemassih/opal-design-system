# opal-design-system

A standalone, drop-in CSS design system extracted from [Open Design](https://github.com/nexu-io/open-design), plus a full sample app (Opal Proxima — a homelab control-plane mockup) demonstrating it in use.

## Repo layout

```
opal-design-system/
├── design-system/
│   ├── design-system.css    — the design system (one CSS file, no deps)
│   ├── preview.html         — every primitive at a glance
│   └── README.md            — token + primitive reference
└── sample-app/
    └── opal-proxima/        — multi-page sample app using the design system
        ├── index.html       — projects dashboard + full primitive library
        ├── worktrees.html   — kanban board
        ├── cluster.html     — analytics dashboard
        ├── logs.html        — full-bleed log stream
        ├── settings.html    — multi-section forms
        ├── marketing.html   — public landing (no app chrome)
        ├── app-shell.js     — shared sidebar + header + command palette
        ├── styles.css       — page-specific layout only (no color literals)
        └── README.md
```

## What's in `design-system.css`

A single ~700-line CSS file (zero dependencies, no build step) containing:

- **Tokens** — surface ladder (5 levels), text shade ladder (5 shades), accent (terracotta) + selection (blue) split, semantic trios (`green/blue/purple/amber/red` with `bg + border` calibrated), shadows, radii, font stacks.
- **Themes** — 6 included: `warm` (default light), `dark`, `slate`, `forest`, `plum`, `midnight`. Switch by setting `<html data-theme="...">`.
- **Component primitives** — buttons, inputs, custom `.od-select` (popover dropdown), pills, alerts, switches, checkboxes, radios, progress bars, tooltips, avatars, modal, toast, segmented control, chips, key-value lists, skeletons, `kbd` element.

Drop in:

```html
<link rel="stylesheet" href="design-system/design-system.css" />
```

## What's in `sample-app/opal-proxima/`

A six-page static demonstrating the design system stretched across realistic product surfaces:

| Page | What it stretches |
|---|---|
| Projects (index) | Tables, status pills, detail cards, live log viewer |
| Worktrees | 4-column kanban with draggable cards |
| Cluster | CSS-only sparklines, heatmaps, bar charts |
| Logs | Full-bleed dense mono, faceted filter rail |
| Settings | Multi-section forms, member tables, danger zone |
| Marketing | Serif hero, 3-tier pricing, feature grid, footer |

Plus a `⌘K` **command palette** overlay available on every app page.

Open `sample-app/opal-proxima/index.html` in a browser (or serve the repo root with `python3 -m http.server`).

## Design principles

1. **Warm-paper neutral chrome.** App surfaces never bias generated content — no brand color in panel backgrounds.
2. **Accent ≠ selection.** Terracotta `--accent` for primary CTAs, blue `--selected` for the currently picked option. They coexist on one screen without competing.
3. **Quieter focus in CTA-loud panels.** `.quiet-focus` ancestor swaps the blue focus ring for a neutral one so an orange CTA stays the loudest thing.
4. **Semantic trios.** Status colors ship as `<color> + bg + border` together for pill/banner cohesion in both light and dark themes.

## Provenance

Tokens extracted from `apps/web/src/index.css` (Open Design v0.7.0). The architecture and most opinions are theirs; this repo packages them as a standalone, drop-in CSS file with extra themes and a richer sample-app demo.

License: same as Open Design (Apache-2.0).
