# Opal Proxima — sample app

A static HTML mockup of an Opal Proxima dashboard (projects · worktrees · deploys · cluster), built **using `extracted-design-system/design-system.css` as a library**. No build step, no framework.

## Run

```bash
open sample-app/opal-proxima/index.html
```

Or serve the repo root (so the relative `../../extracted-design-system/design-system.css` link resolves):

```bash
python3 -m http.server 8000
# then visit http://localhost:8000/sample-app/opal-proxima/
```

## Files

- `index.html` — the dashboard markup (sidebar, header, stats, projects table, project detail, live log viewer).
- `styles.css` — only **layout** rules (sidebar grid, table, log viewer chrome). Every color/radius/shadow/font comes from the design-system tokens — no hex codes here except inside per-project mark squares.
- Theme toggle: button in sidebar foot. Removing the `data-theme` attribute makes it follow the OS.

## How the design system is used

| Need | Design-system primitive |
|---|---|
| Brand action ("New project") | `button.primary` |
| Secondary actions | `button.ghost` |
| Search input chrome | tokens (`--bg-panel`, `--border`, `--selected` focus ring) |
| Status badges | `.pill` + `.green/.amber/.red/.blue` |
| Detail cards | `.card` |
| Selected table row | `--selected` / `--selected-soft` |
| All surfaces | `--bg-app`, `--bg-panel`, `--bg-subtle`, `--bg-muted` |
| All text shades | `--text-strong`, `--text`, `--text-muted`, `--text-faint` |
| Code/log monospace | `--mono` |

## What would it take to make this real?

The mockup is ~270 lines of HTML + ~280 lines of layout CSS. To turn it into a working app:

1. **Pick a framework.** React + Vite or Next.js for a real frontend; SvelteKit if you want less JS. The current HTML is component-shaped so it ports cleanly.
2. **Wire to the `opalproxima` MCP server / daemon.** Replace mock rows with calls to `opal_list_projects`, `opal_project_status`, `opal_project_logs`, `opal_system_health` etc.
3. **Add the missing screens** (Worktrees, Deployments, Logs, Nodes, Secrets, Settings) — each is a small reuse of the same primitives: table + detail card.
4. **Keep `design-system.css` as the single source of truth.** Any new color/spacing/typography decision goes there first, then the screens consume it. That's the whole point of this split.

For a production setup, I'd publish `design-system.css` as an npm package (`@opal/design-system`) so multiple apps consume it identically.
