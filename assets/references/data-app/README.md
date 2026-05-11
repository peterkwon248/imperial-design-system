# Reference R — data-app

**Reticle pattern**: information-dense table-first design with domain-signature visualizations. Mirrors A's grid architecture at higher density.

## When to use

Use Reference R for:
- Trade/position tracking (Reticle)
- Ticketing systems (Stria)
- Real-time analytics dashboards
- Inventory / product lists (when data-heavy)
- Anything where **numbers / rows are the primary content**

If the surface has long-form text → use A instead.
If mixed (analytics dashboard with rich note descriptions) → A as base + R signature atoms.

## Shell architecture

```
.r-shell (CSS Grid — same architecture as .a-shell)
├── .r-actbar     44px    icon-only activity bar (denser than A's 72px)
├── .r-sidebar   220px    portfolios / strategies / review
├── main         1fr      table or chart
└── .r-detail   300px    plan/ticket inspector
```

The 28px difference in actbar width vs A is intentional: data apps don't need icon labels visible at all times, and the saved horizontal space gives the table more room.

## Naming

All classes use `.r-*` BEM prefix, mirroring A's convention:

- `.r-shell`, `.r-actbar`, `.r-sidebar`, `.r-main`, `.r-detail`
- `.r-brand`, `.r-ab[data-active]`
- `.r-sb-head`, `.r-sb-title`, `.r-sb-actions`, `.r-sb-link`, `.r-sb-link__dot`, `.r-sb-link__count`
- `.r-sb-section`, `.r-sb-section__head`
- `.r-sb-search`, `.r-kbd`, `.r-icb` (icon button)
- `.r-main-head`, `.r-toolbar`, `.r-chip`, `.r-chip-divider`
- `.r-cols`, `.r-list`, `.r-group`, `.r-group__head`, `.r-group__count`
- `.r-row`, `.r-row[data-selected]`, `.r-cell--*` (id, ticker, name, strategy, gauge, return, fills, updated, more)
- `.r-detail__head`, `.r-detail__body`, `.r-detail__section`, `.r-detail__row`, `.r-detail__stats`, `.r-detail__stat`

## Density

Compact by default. Row heights 28-36px. Padding 4-8px. Tabular-nums everywhere for numbers.

## Signature atoms (R's contribution to the catalog)

These are *reusable across data domains* — Stria can use the same atoms with different data.

### `.r-gauge` — ScenarioGauge

Maps a current value onto a Bear/Base/Bull range. Visualization shows:
- Gradient bar (red → amber → green)
- Base scenario tick (small vertical mark)
- Current value marker (filled circle)
- Legend: bear value · current (bold) · bull value

```html
<div class="r-gauge">
  <div class="r-gauge__track">
    <div class="r-gauge__fill"></div>
    <div class="r-gauge__base" style="left:47.1%"></div>
    <div class="r-gauge__cur" style="left:calc(53.3% - 5px)"></div>
  </div>
  <div class="r-gauge__legend">
    <span>105</span><b>142.3</b><span>175</span>
  </div>
</div>
```

Three style variants exist in `atoms-reference.jsx`: `bar` (default), `dots` (discrete cells), `spark` (sparkline). Bar is the standard for table rows.

### `.r-strategy-badge` — color-coded strategy chip

```html
<span class="r-strategy-badge" style="background:color-mix(in srgb,var(--strat-momentum) 14%,transparent);color:var(--strat-momentum)">
  <span class="r-strategy-badge__icon">↗</span>Momentum
</span>
```

Mono icon character + name. Color from product-specific strategy token.

### `.r-return-pill` — semantic return display

Two-line vertical: percentage on top, dollar amount below.

```html
<span class="r-return-pill" data-tone="pos">+11.04%</span>
<span class="r-return-pill__sub">+$1.7k</span>
```

`data-tone="pos|neg|flat"` controls semantic color.

### `.r-status-pill` — domain-agnostic status indicator

Used in detail panels primarily. Compact icon + label, tinted background.

```html
<span class="r-status-pill" style="background:color-mix(in srgb,var(--status-active) 12%,transparent);color:var(--status-active)">
  <svg ...><circle cx="12" cy="12" r="9"/></svg>Active
</span>
```

### `.r-progress` — fills/progress bar

```html
<div class="r-progress">
  <div class="r-progress__fill" style="width:60%"></div>
</div>
```

Slim 4px bar by default; expand to 6-8px in detail panels.

## Files

| File | Purpose |
|---|---|
| `shell.css` | **NEW v0.2** — Modular `.r-*` shell classes (extracted). Import this for the shell architecture. |
| `atoms.css` | **NEW v0.2** — 5 signature atoms (`.r-gauge`, `.r-strategy-badge`, `.r-return-pill`, `.r-status-pill`, `.r-progress`). Reusable across data domains. |
| `example.html` | Full working demo with shell + atoms inlined. Canonical visual reference. |
| `atoms-reference.jsx` | Original React source for ScenarioGauge variants (bar/dots/spark), StrategyBadge, ReturnPill, StatusPill, ProgressBar. Port to your stack. |
| `list-view-reference.jsx` | Original React source for the plan table with grouped rows. |

### Using the modular files

```html
<link rel="stylesheet" href="../foundation/tokens.css">
<link rel="stylesheet" href="shell.css">
<link rel="stylesheet" href="atoms.css">
```

Or in a build pipeline:

```js
import "@/imperial-design-system/foundation/tokens.css";
import "@/imperial-design-system/references/data-app/shell.css";
import "@/imperial-design-system/references/data-app/atoms.css";
```

The `example.html` keeps everything inlined for a self-contained demo; in production you'd link the modular CSS files.


## Standard column structure for data tables

R's plan list defines a standard column order that recipes should adapt:

| Col | Width | Content |
|---|---|---|
| Status icon | 24px | `<StatusInProgress>` etc. |
| ID | 64px | `R-008`, `PLN-214`, ticket ID |
| Ticker / Code | 56px | mono, bold, short identifier |
| Plan / Title | 1fr | primary description |
| Strategy / Category | 124px | `.r-strategy-badge` |
| Gauge / Range | 152px | `.r-gauge` or domain visualization |
| Return / Metric | 92px | right-aligned, 2-line stack |
| Fills / Progress | 84px | mono count + `.r-progress` |
| Updated | 48px | right-aligned, "2h", "5d" |
| More | 22px | hover-revealed `...` button |

Total: ~870px main content. Recipe can hide/reorder columns but should preserve this density pattern.

## How to compose

Minimal R surface:

```html
<div class="r-shell" data-actbar="open" data-sidebar="open" data-detail="open">
  <aside class="r-actbar">
    <div class="r-brand">R</div>
    <button class="r-ab" data-active="true"><!-- icon --></button>
  </aside>

  <aside class="r-sidebar">
    <div class="r-sb-head">
      <div class="r-sb-title">Plans</div>
      <div class="r-sb-actions">
        <button class="r-icb"><!-- + --></button>
      </div>
    </div>
    <div class="r-sb-search">
      <input placeholder="Find a plan…" />
      <kbd class="r-kbd">⌘K</kbd>
    </div>
    <div class="r-sb-scroll">
      <!-- r-sb-section blocks -->
    </div>
  </aside>

  <main class="r-main">
    <div class="r-main-head">
      <h1>Plans</h1>
      <span class="r-main-head__meta">24 plans · 6 active</span>
    </div>
    <div class="r-toolbar"><!-- filter/sort/scope chips --></div>
    <div class="r-cols"><!-- column headers --></div>
    <div class="r-list">
      <div class="r-group">
        <div class="r-group__head"><!-- status group header --></div>
        <div class="r-row"><!-- r-cell-* parts --></div>
      </div>
    </div>
  </main>

  <aside class="r-detail">
    <div class="r-detail__head"><!-- selected item --></div>
    <div class="r-detail__body">
      <!-- r-detail__section blocks -->
    </div>
  </aside>
</div>
```

## Status tokens (R defaults — recipes can override)

```css
--status-research: #6b7280;  /* dashed circle, gray */
--status-planning: #f59e0b;  /* half-filled, amber */
--status-active:   #0090ff;  /* dot-in-circle, blue */
--status-paused:   #8b5cf6;  /* pause bars, violet */
--status-closing:  #f97316;  /* 3/4 fill, orange */
--status-closed:   #30a46c;  /* check, green */
```

Recipes for other domains (e.g., Stria tickets) override these with `open/working/escalated/resolved` etc.

## Source

Reference R was extracted from `reticle-data-app.html` (built in conversation) which itself was a refactor of the user's Reticle prototype (`/home/claude/investing-ref/`). The refactor aligned naming (`.r-*`) and grid architecture (mirrors `.a-shell`).
