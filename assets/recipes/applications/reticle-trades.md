# Recipe — Reticle Trade Plans

> **Reference**: R (data-app)
> **Product**: Reticle
> **Status**: production reference recipe (v0.1 canonical)
> **Language**: English (US-listed tickers, $ amounts)

This recipe defines how Reticle's trade plans surface is built on Reference R. Use this as both the *Reticle implementation guide* and the *template for writing future recipes*.

---

## 1. Domain model

A **Plan** is the core entity. One plan = one trade thesis with execution rules.

```typescript
type Plan = {
  id: string;              // PLN-### (mono, 64px column)
  ticker: string;          // TSLA, NVDA, etc. (mono, 56px column)
  name: string;            // human-readable thesis ("NVDA — Earnings momentum swing")
  status: Status;          // research | planning | active | paused | closing | closed
  portfolioId: Portfolio;  // growth-us | div-us | spec
  strategyId: Strategy;    // infinity | momentum | rebal | dca
  currentPrice: number;
  avgPrice: number | null;
  totalShares: number;
  totalInvested: number;
  returnRate: number | null;     // percentage
  returnAmount: number | null;   // dollars
  scenarios: {
    bear: number;
    base: number;
    bull: number;
  };
  progress: number;        // 0-1
  fills: number;           // current count
  totalFills: number;      // target count
  updated: string;         // "2h", "5d"
  createdAt: string;
  fields: Record<string, any>;   // strategy-specific
};
```

Auxiliary entities:
- **Portfolio** — grouping (US Growth, US Dividend, Speculative). Color-coded.
- **Strategy** — execution method (Infinity Buying, Momentum, Value Rebalance, DCA). Color + mono icon.
- **Status** — workflow state (Research → Planning → Active → [Paused | Closing] → Closed).

---

## 2. Reference customization

Standard R column structure with these mappings:

| R column | Reticle field |
|---|---|
| Status icon | `plan.status` → `--status-*` token |
| ID | `plan.id` (`PLN-###`) |
| Ticker | `plan.ticker` |
| Plan (name) | `plan.name` |
| Strategy | `.r-strategy-badge` with `plan.strategyId` → `--strat-*` color |
| Gauge | `.r-gauge` with `plan.currentPrice` over `plan.scenarios.{bear,base,bull}` |
| Return | `.r-return-pill[data-tone="pos|neg|flat"]` + sub-line for $ amount |
| Fills | mono `{fills}/{totalFills}` + `.r-progress` at `progress * 100%` |
| Updated | `plan.updated` |
| More | hover-revealed action menu |

### Tokens used (extending foundation)

```css
:root {
  /* Status — Reticle */
  --status-research: #6b7280;
  --status-planning: #f59e0b;
  --status-active:   #0090ff;
  --status-paused:   #8b5cf6;
  --status-closing:  #f97316;
  --status-closed:   #30a46c;

  /* Strategy — Reticle */
  --strat-infinity: #8b5cf6;   /* ∞ */
  --strat-momentum: #22d3ee;   /* ↗ */
  --strat-rebal:    #f59e0b;   /* ◐ */
  --strat-dca:      #45d483;   /* ≋ */

  /* Portfolio — Reticle */
  --port-growth: #6366f1;
  --port-div:    #22c55e;
  --port-spec:   #f97316;
}
```

These live alongside foundation tokens, not replacing them.

---

## 3. Surfaces in scope

Currently implemented:
- ✅ **Plans list** (table view, grouped by status) — see `references/data-app/example.html`

Planned (subsequent v0.2+ work):
- ⏳ **Plan detail page** (full inspector, expandable from `.r-detail` panel)
- ⏳ **Plan editor / create modal** (slash command, fullscreen)
- ⏳ **Board view** (Kanban by status)
- ⏳ **Timeline view** (date-indexed events: entries, fills, stops, exits)
- ⏳ **Analytics dashboard** (KPI cards + charts using R signature atoms)
- ⏳ **Strategy editor** (rule builder)
- ⏳ **Backtest panel**
- ⏳ **Inbox** (notifications, alerts, news matching)

---

## 4. Sidebar composition

```
[Portfolios] (with --port-* dot)
  US Growth          8
  US Dividend        5
  Speculative        3

[Strategies] (with --strat-* dot)
  Infinity Buying   12
  Momentum           5
  Value Rebalance    4
  DCA                3

[Workspace]
  All Plans         24
  Active             8
  Watching          12
  Closed             4

[Review]
  Archive           14
```

---

## 5. Activity bar (icons-only, 44px wide)

| Position | Icon | Active for |
|---|---|---|
| Top brand | `R` workspace mark | always |
| 1 | Home | Home dashboard |
| 2 | List | **Plans** (default active) |
| 3 | Grid | Portfolios |
| 4 | Layers | Strategies |
| 5 | Chart | Analytics |
| 6 | Archive | Archive |
| Bottom | Settings | Settings |

---

## 6. Empty / loading states

- **Empty plans list**: show CTA card with `+ Create your first plan` + brief copy + link to Strategies for context.
- **Loading**: skeleton rows mimicking r-row structure, with shimmer on each `r-cell--*`.
- **No matches (filter)**: show muted text "No plans match these filters" + Clear filters action.

---

## 7. Keyboard shortcuts

| Key | Action |
|---|---|
| `⌘K` | Search / command palette |
| `C` | Create new plan |
| `F` | Filter |
| `G` | Group |
| `S` | Sort |
| `↑/↓` | Navigate rows |
| `Enter` | Open selected plan in detail |
| `⌘Enter` | Open in fullscreen |
| `⌘\\` | Toggle right detail panel |
| `[` / `]` | Toggle sidebar / actbar |
| `1-5` | Quick-set status of selected plan |
| `?` | Show all shortcuts |

---

## 8. Specific decisions for Reticle (deviations from R defaults)

- **Status colors**: Reticle uses different palette than generic R defaults — `research` instead of `backlog`, `closing` instead of `in-review`. Already shown in tokens above.
- **Strategy is required** for active plans, optional for research. UI: badge present or `—` placeholder.
- **Scenarios are required** even for research plans (used to validate thesis viability).
- **Return calculation**: shows realized + unrealized combined.
- **Tab navigation**: Active sub-tab is filtered by `status in [planning, active, paused, closing]`, not just `active`.

---

## 9. Content language

**English only.** All Reticle data uses US-listed tickers and $ amounts. Korean translation of strategy names is NOT used (e.g., we use "Infinity Buying" not "무한매수법"). Rationale: investing terminology is English-native; translation creates friction with broker/news context.

If user requests Korean version explicitly, override at runtime — but defaults are English.

---

## 10. Reference implementation file

See `${CLAUDE_PLUGIN_ROOT}/assets/references/data-app/example.html` for the working demo with all atoms inlined. This is the canonical visual reference.

To extract for use in production:
1. Copy the `<style>` block, split into `tokens.css` (foundation) + `r-shell.css` + `r-atoms.css` + `reticle-recipe.css`.
2. Port the inline SVG status icons to use `foundation/icons/linear.jsx` instead.
3. Port the JSX from `references/data-app/atoms-reference.jsx` for stateful atoms (gauge variants, etc.).
4. Build out `recipes/reticle-trades.jsx` (or `.tsx`) with the full data model bindings.

---

## 11. Open recipe-level questions

These should be resolved as Reticle grows:

1. **Multi-currency support** — current recipe assumes USD. KRW/EUR/JPY portfolios?
2. **Real-time price polling** — websocket vs poll vs manual refresh?
3. **Mobile** — does Reticle need a mobile view? If so, R reference needs mobile variants too.
4. **Notification system** — where do alerts surface (inbox? toast? activity bar badge?)
5. **Multi-user** — Reticle currently is single-user. If shared (couple/family portfolios), need permissions.

---

## 12. Template for new recipes

Use this file as template. When writing recipes for Plot, Stria, or any new app:

1. Copy this file → `recipes/[product-domain].md`
2. Change top: `Reference`, `Product`, `Language`
3. Rewrite §1 (Domain model) for new entities
4. Rewrite §2 (Reference customization) — keep R/A column structure, change field bindings
5. Section §3 (Surfaces in scope) — list what's needed
6. Sidebar composition (§4) — domain-appropriate
7. Activity bar (§5) — adjust positions
8. Keyboard shortcuts (§7) — match domain verbs
9. Specific decisions (§8) — domain quirks
10. Content language (§9) — pick KR / EN / mixed

Skip §6, §10, §11 if not yet decided.
