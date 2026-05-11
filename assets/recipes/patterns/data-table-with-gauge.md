# Pattern: Data Table with Gauge

> **Domain-agnostic reusable pattern**
> **Compatible references**: R (primary), A (variation possible)
> **Key atoms**: `.r-gauge`, `.r-row`, `.r-cell--*`

A dense table where each row includes a **range visualization** in one column — showing where a current value sits within a possible range. Originated in Reticle (`ScenarioGauge` for Bear/Base/Bull stock scenarios), but the pattern generalizes to any data with **bounded ranges and a current position**.

---

## When to use

Any tabular data where rows have:
1. An identifier (ID, ticker, SKU, ticket-number)
2. A name / title / description
3. A **range** of possible values (min → expected → max, or low → average → high)
4. A **current value** that sits somewhere within the range
5. Optional: status, category, return/delta, progress

### Examples beyond trading

| Domain | What each axis represents |
|---|---|
| Investment plans | Bear price → Base → Bull price; current = market price |
| A/B test variants | Low CR estimate → Expected → High; current = observed CR |
| SLA monitoring | Target response time → Current → SLA breach |
| Inventory | Min stock → Reorder point → Max; current = on-hand |
| Performance reviews | Underperform → Meets → Exceeds; current = score |
| Hiring funnel | Min headcount → Target → Max budget; current = filled |
| Server capacity | Min usage → Normal → Critical; current = real-time |
| Product roadmap | Earliest → Estimate → Latest delivery; current = actual progress |

---

## Visual structure

```
┌──────────────────────────────────────────────────────────────────────────┐
│ ID     Status  Name              Category    Range visualization    Δ   │
├──────────────────────────────────────────────────────────────────────────┤
│ R-001  ●       Plan name         Strategy    ▭━━━━●━━━━▭            +12% │
│ R-002  ●       Plan name         Strategy    ▭━━●━━━━━━▭            -3%  │
│ R-003  ◐       Plan name         Strategy    ▭━━━━━━━●━▭            +28% │
└──────────────────────────────────────────────────────────────────────────┘
```

Standard column structure (defined in `references/data-app/README.md`):

| Col | Width | Content |
|---|---|---|
| Status icon | 24px | Linear-style status (todo/active/done) |
| ID | 64px | Mono, tabular-nums |
| Identifier (ticker/SKU) | 56px | Mono, bold |
| Name | 1fr (~220px+) | Primary description |
| Category | 124px | `.r-strategy-badge` |
| **Gauge** | **152px** | `.r-gauge` (the signature) |
| Delta / Return | 92px | `.r-return-pill` |
| Progress | 84px | `.r-progress` |
| Updated | 48px | Right-aligned, "2h" / "5d" |
| More | 22px | Hover-revealed |

---

## Composition

Required imports:

```jsx
// Foundation
import { StatusInProgress, PriorityHigh } from 'foundation/icons/linear';

// Reference R
import 'references/data-app/shell.css';   // .r-shell, .r-row, .r-cell-*
import 'references/data-app/atoms.css';    // .r-gauge, .r-strategy-badge, .r-return-pill, .r-progress
```

### Row template

```html
<div class="r-row" data-selected="false">
  <div class="r-cell r-cell--status">
    <!-- status icon, 13×13 -->
  </div>
  <div class="r-cell r-cell--id">R-001</div>
  <div class="r-cell r-cell--ticker">TSLA</div>
  <div class="r-cell r-cell--name">Plan name here</div>
  <div class="r-cell r-cell--strategy">
    <span class="r-strategy-badge" style="background: color-mix(in srgb, var(--strat-momentum) 14%, transparent); color: var(--strat-momentum)">
      <span class="r-strategy-badge__icon">↗</span>Momentum
    </span>
  </div>
  <div class="r-cell r-cell--gauge">
    <div class="r-gauge">
      <div class="r-gauge__track">
        <div class="r-gauge__fill"></div>
        <div class="r-gauge__base" style="left: 47%"></div>
        <div class="r-gauge__cur" style="left: calc(53% - 5px)"></div>
      </div>
      <div class="r-gauge__legend">
        <span>105</span><b>142.3</b><span>175</span>
      </div>
    </div>
  </div>
  <div class="r-cell r-cell--return">
    <span class="r-return-pill" data-tone="pos">+11.04%</span>
    <span class="r-return-pill__sub">+$1.7k</span>
  </div>
  <div class="r-cell r-cell--fills">
    <span class="mono tabular">6/10</span>
    <div class="r-progress"><div class="r-progress__fill" style="width: 60%"></div></div>
  </div>
  <div class="r-cell r-cell--updated">2h</div>
  <div class="r-cell r-cell--more">⋯</div>
</div>
```

---

## Gauge positioning math

The gauge has three positioned children inside `.r-gauge__track`:

- **`__fill`** — full-width gradient (red→amber→green by default)
- **`__base`** — vertical tick at the "base" or "expected" scenario position
- **`__cur`** — filled circle at current value position

Calculate `left` percent:

```javascript
// Given:
const bearValue = 105;
const baseValue = 142;
const bullValue = 175;
const currentValue = 142.3;

const range = bullValue - bearValue;
const basePos = ((baseValue - bearValue) / range) * 100;    // 47%
const curPos = ((currentValue - bearValue) / range) * 100;  // 53%

// In HTML:
// __base style="left: 47%"
// __cur  style="left: calc(53% - 5px)"   // -5px for half marker width (10px / 2)
```

---

## Variants

### Compact gauge (no legend)

For ultra-dense tables (40+ rows visible):

```html
<div class="r-gauge r-gauge--compact">
  <div class="r-gauge__track">...</div>
  <!-- no __legend -->
</div>
```

### Spark gauge (timeline-aware)

When you have time-series data, replace the static track with a sparkline:

See `references/data-app/atoms-reference.jsx` for the `spark` variant of `ScenarioGauge`. Same column width, sparkline replaces flat track.

### Dots gauge (discrete cells)

For discrete buckets (e.g., 5-bucket performance scale instead of continuous):

```html
<div class="r-gauge r-gauge--dots">
  <span class="r-gauge__dot" data-state="filled"></span>
  <span class="r-gauge__dot" data-state="filled"></span>
  <span class="r-gauge__dot" data-state="current"></span>
  <span class="r-gauge__dot"></span>
  <span class="r-gauge__dot"></span>
</div>
```

---

## Tokens used

This pattern depends on these foundation + reference tokens:

```css
--accent
--success, --destructive, --priority-medium
--muted, --muted-fg, --fg, --bg
--border-subtle
--hover-bg
--font-mono
--t-fast
```

Plus product-specific (recipe-level):
```css
--status-* (research, planning, active, paused, closing, closed — defined per product)
--strat-*  (or category color tokens for the badge)
```

---

## Required dependencies

- Foundation: `tokens.css`, status icons from `linear.jsx`
- Reference R: `shell.css`, `atoms.css`
- Optionally Tremor for sparkline variant

No additional npm packages needed for the base pattern.

---

## Anti-patterns specific to this pattern

❌ **Gauge column width < 120px** — legend numbers overlap or get truncated
❌ **More than 8 columns total** — the row becomes too wide, gauge loses prominence
❌ **Gauge without legend** in default use — users need the absolute numbers
❌ **Animated current marker** — the current value should "snap" to position, not animate
❌ **Multi-color category badges** in same column type — pick one accent per category
❌ **Putting gauge in mobile views** — at < 768px the gauge column should hide; show just the bare return pill

---

## Real implementations

- `assets/recipes/applications/reticle-trades.md` — full Reticle trade plans table (this pattern in production)
- Future: `applications/inventory-management.md`, `applications/performance-reviews.md`

---

## Authoring a new application from this pattern

When applying this pattern to a new product:

1. Copy `applications/reticle-trades.md` as a starting point
2. Replace the §1 Domain model with your entities
3. Map your entity fields to the standard columns (status, ID, name, category, range, current, delta)
4. Define product-specific tokens (status colors, category palette)
5. Specify your "range" axis explicitly:
   - What is the minimum?
   - What is the expected/base?
   - What is the maximum?
   - What does the current value represent?
6. Pick legend format (numeric, currency, percentage, date)

The gauge column is your **product's signature** when using this pattern. Make sure the range it visualizes is the *single most important metric* of the entity.
