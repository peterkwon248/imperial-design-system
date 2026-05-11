# Pattern: Dashboard Widgets

> **Domain-agnostic reusable pattern**
> **Compatible references**: A (home dashboard), R (analytics)
> **Key atoms**: KPI cards, chart containers, list widgets, grid layout
> **Dependencies**: `@tremor/react`, `recharts` (optional D3)

A grid of mixed-content widgets — KPIs, charts, lists, recent activity. Used for **home dashboards**, **analytics views**, **executive summary pages**. Examples: Linear's Insights, Vercel's project dashboard, Stripe's home, Plot's home view, Reticle's analytics.

---

## When to use

When the user needs to see **multiple metrics or summaries at a glance**:
1. KPI cards (single-number focus with delta)
2. Time-series charts (line, bar, area)
3. Categorical summaries (donut, bar list)
4. Recent activity / latest items (compact list)
5. Status overview (counts grouped by status)

Examples:
- **Plot Home** — Today's focus + Recent notes + Quick capture + Reading queue
- **Reticle Analytics** — Portfolio return + Open positions + Recent fills + Top performers
- **Stria Overview** — Tickets in progress + SLA breaches + Response time chart
- **Vercel Project** — Deploys + Visitor traffic + Errors + Edge functions

---

## Visual structure

```
┌──────────────────────────────────────────────────────────────────────────┐
│  Dashboard / Analytics (page title)                       [Date range]   │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐                 │
│  │ $124.8k  │  │ 24       │  │ +11.2%   │  │ 4.2 hrs  │                 │
│  │ Revenue  │  │ Active   │  │ Return   │  │ Avg SLA  │                 │
│  │ +12.4%   │  │ +3       │  │ —        │  │ -0.8 hrs │                 │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘                 │
│                                                                            │
│  ┌─────────────────────────────────────────┐  ┌────────────────────┐    │
│  │                                          │  │ Top performers     │    │
│  │  ▮▮▯ Revenue trend                       │  │ ──────────────     │    │
│  │     (line chart, 30 days)                │  │ TSLA   +34%        │    │
│  │                                          │  │ NVDA   +28%        │    │
│  │                                          │  │ PLTR   +18%        │    │
│  │                                          │  │ MSFT   +12%        │    │
│  │                                          │  │                    │    │
│  └─────────────────────────────────────────┘  └────────────────────┘    │
│                                                                            │
│  ┌──────────────────────┐  ┌──────────────────────────────────────────┐  │
│  │ By status            │  │ Recent activity                          │  │
│  │ (donut chart)        │  │ 12:34 Plan opened: TSLA                  │  │
│  │                      │  │ 12:32 Fill recorded: NVDA 50 shares      │  │
│  │ ● 12 Active          │  │ 12:30 Status changed: AMD → Closing      │  │
│  │ ● 8  Planning        │  │ 12:15 Note created: Q2 review            │  │
│  │ ● 4  Closed          │  │ ...                                       │  │
│  └──────────────────────┘  └──────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────┘
```

---

## Grid system

Use 12-column responsive grid. Widget widths in columns:

| Widget type | Default columns | Min columns |
|---|---|---|
| KPI card | 3 (4 across in row) | 2 |
| Chart (medium) | 8 | 6 |
| Chart (full) | 12 | 12 |
| Chart (small) | 6 | 4 |
| List (vertical) | 4 | 3 |
| Status donut + legend | 4 | 3 |
| Activity feed | 8 | 6 |

```css
.dashboard {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 16px;
  padding: 24px;
  max-width: 1440px;
  margin: 0 auto;
}

.widget--span-12 { grid-column: span 12; }
.widget--span-8  { grid-column: span 8; }
.widget--span-6  { grid-column: span 6; }
.widget--span-4  { grid-column: span 4; }
.widget--span-3  { grid-column: span 3; }
.widget--span-2  { grid-column: span 2; }

@media (max-width: 1024px) {
  .widget--span-12, .widget--span-8, .widget--span-6 { grid-column: span 12; }
  .widget--span-4 { grid-column: span 6; }
  .widget--span-3 { grid-column: span 6; }
}
@media (max-width: 640px) {
  .widget--span-4, .widget--span-3, .widget--span-2 { grid-column: span 12; }
}
```

---

## KPI Card (most common widget)

A single number with label and optional delta:

```html
<div class="widget widget--span-3 imperial-card imperial-kpi">
  <div class="imperial-kpi__lbl">Revenue</div>
  <div class="imperial-kpi__num">$124,840</div>
  <div class="imperial-kpi__delta" data-tone="pos">
    <span>↑ 12.4%</span>
    <span class="imperial-kpi__delta-period">vs last month</span>
  </div>
</div>
```

```css
.imperial-kpi {
  padding: 16px 20px;
  background: var(--bg-elev-1);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
}
.imperial-kpi__lbl {
  font-size: 12.5px;
  color: var(--muted-fg);
  margin-bottom: 8px;
}
.imperial-kpi__num {
  font-family: var(--font-sans);
  font-variant-numeric: tabular-nums;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--fg);
  margin-bottom: 6px;
}
.imperial-kpi__delta {
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  display: flex;
  align-items: center;
  gap: 6px;
}
.imperial-kpi__delta[data-tone="pos"] { color: var(--success); }
.imperial-kpi__delta[data-tone="neg"] { color: var(--destructive); }
.imperial-kpi__delta[data-tone="flat"] { color: var(--muted-fg); }
.imperial-kpi__delta-period {
  color: var(--muted-fg);
}
```

### With sparkline (Tremor)

```jsx
import { Metric, BadgeDelta, SparkAreaChart } from '@tremor/react';

<div className="widget widget--span-3 imperial-card imperial-kpi">
  <div className="imperial-kpi__lbl">Revenue</div>
  <Metric>$124,840</Metric>
  <BadgeDelta deltaType="moderateIncrease">12.4%</BadgeDelta>
  <SparkAreaChart
    data={revenueByDay}
    categories={['amount']}
    index="day"
    colors={['indigo']}
    className="h-12 mt-4"
  />
</div>
```

---

## Chart widget

Container + chart from Recharts or Tremor:

```html
<div class="widget widget--span-8 imperial-card imperial-chart">
  <header class="imperial-chart__head">
    <h3 class="imperial-chart__title">Revenue trend</h3>
    <select class="imperial-chart__range">
      <option>7d</option>
      <option selected>30d</option>
      <option>90d</option>
    </select>
  </header>
  <div class="imperial-chart__body">
    <!-- Recharts <ResponsiveContainer><LineChart>...</LineChart></ResponsiveContainer> -->
  </div>
</div>
```

```css
.imperial-chart {
  padding: 20px;
  background: var(--bg-elev-1);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
}
.imperial-chart__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}
.imperial-chart__title {
  font-size: 14px;
  font-weight: 600;
  color: var(--fg);
  letter-spacing: -0.005em;
}
.imperial-chart__range {
  font-family: var(--font-mono);
  font-size: 11px;
  background: var(--bg);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-xs);
  padding: 4px 8px;
  color: var(--muted-fg);
}
.imperial-chart__body {
  flex: 1;
  min-height: 240px;
}
```

### Recharts integration

```jsx
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

<ResponsiveContainer width="100%" height={240}>
  <LineChart data={data}>
    <CartesianGrid stroke="var(--border-subtle)" strokeDasharray="3 3" />
    <XAxis dataKey="day" stroke="var(--muted-fg)" fontSize={11} />
    <YAxis stroke="var(--muted-fg)" fontSize={11} />
    <Tooltip
      contentStyle={{
        background: 'var(--bg-popover)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-sm)',
        fontSize: 12,
      }}
    />
    <Line
      type="monotone"
      dataKey="amount"
      stroke="var(--accent)"
      strokeWidth={2}
      dot={false}
      activeDot={{ r: 4 }}
      isAnimationActive={false}  // dense dashboards: skip animation
    />
  </LineChart>
</ResponsiveContainer>
```

---

## List widget

Compact list of items (top performers, recent activity, leaderboard):

```html
<div class="widget widget--span-4 imperial-card imperial-list">
  <header class="imperial-list__head">
    <h3 class="imperial-list__title">Top performers</h3>
  </header>
  <ul class="imperial-list__body">
    <li class="imperial-list__row">
      <span class="imperial-list__primary">TSLA</span>
      <span class="imperial-list__secondary">Tesla Inc.</span>
      <span class="imperial-list__metric" data-tone="pos">+34%</span>
    </li>
    <!-- more rows -->
  </ul>
</div>
```

```css
.imperial-list { padding: 16px 20px; }
.imperial-list__row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid var(--border-subtle);
}
.imperial-list__row:last-child { border-bottom: none; }
.imperial-list__primary {
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 600;
  color: var(--fg);
  min-width: 56px;
}
.imperial-list__secondary {
  flex: 1;
  font-size: 13px;
  color: var(--muted-fg);
}
.imperial-list__metric {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 13px;
  font-weight: 500;
}
```

---

## Date range selector

Most dashboards have a date range selector in the top-right of the page header:

```html
<header class="dashboard__head">
  <h1>Analytics</h1>
  <div class="dashboard__range">
    <button class="imperial-cta imperial-cta--ghost">Last 30 days</button>
    <!-- click → popover with: Today, 7d, 30d, 90d, YTD, Custom -->
  </div>
</header>
```

---

## Composition rules

### Order of widgets (top to bottom)

1. **Row 1**: KPI cards (4× span-3) — instant snapshot
2. **Row 2**: Primary chart (span-8) + secondary list (span-4)
3. **Row 3**: Secondary chart (span-6) + tertiary list (span-6), or activity feed (span-12)
4. **Row 4+**: Less critical widgets

Don't make user scroll past KPIs to find them. Most important goes top.

### Padding consistency

All widgets use the same internal padding (16-20px). Don't have some widgets with 8px padding and others with 24px — feels inconsistent.

### Color usage

- Chart series: use accent for primary series, semantic for secondary (success for positive, destructive for negative)
- KPI deltas: semantic only (success/destructive/muted)
- Categorical: use one color per category, registered in token system

Don't introduce ad-hoc colors. If you need 5 categories, define 5 category tokens.

---

## Anti-patterns specific to this pattern

❌ **More than 8 widgets visible on one screen** — cognitive overload; split into tabs or scroll
❌ **Charts with animation on every render** — distracting in dense dashboards; `isAnimationActive={false}`
❌ **Different padding per widget** — inconsistent feel
❌ **Bright accent colors for every widget** — kills hierarchy; accent is for one or two anchor widgets
❌ **KPI cards without delta** — number alone is hard to interpret; show change
❌ **Charts with > 5 series** — unreadable; group or use small multiples
❌ **No empty state** — when data is missing, show "No data for this range" not blank space
❌ **Widgets taller than viewport** — break into smaller widgets or paginate inside

---

## Tokens used

```css
--bg, --bg-elev-1
--fg, --muted-fg
--border, --border-subtle
--accent, --success, --destructive
--font-sans, --font-mono
--radius-md, --radius-sm, --radius-xs
--shadow-sm
--t-fast
```

---

## Dependencies

```json
"recharts": ">=2.8.0"             // primary chart library
"@tremor/react": ">=3.0.0"        // optional, for high-level KPIs and sparklines
```

---

## Real implementations

- Future: `recipes/applications/plot-home.md` — Plot home dashboard (mixed widgets)
- Future: `recipes/applications/reticle-analytics.md` — Reticle analytics view

---

## When NOT to use this pattern

- Single metric focus → use a hero KPI block, not a grid
- Tabular data → use `data-table-with-gauge` instead
- Marketing stats showcase → use Reference M's `m-stat-grid` (much larger numbers, different feel)
- Real-time monitoring (sub-second updates) → consider a dedicated streaming dashboard pattern (v0.4)
