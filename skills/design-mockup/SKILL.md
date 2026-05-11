---
name: design-mockup
description: Use this skill when the user asks to build any UI mockup, design a screen, compose a view, create a landing page section, or build a static graphic (OG image, poster, document cover). Covers app UI (content-heavy or data-heavy), marketing landing pages, and static graphics. Triggers on "make a mockup for X", "design the Y view", "build the landing page for Z", "what does W look like", "create an OG image", "build the UI for...", or when checking if something matches "Imperial design language". This is the universal entry point for Imperial Design System — works for Plot, Reticle, Stria, and any future product or surface. Routes through 4 references (A=content-app, R=data-app, M=marketing-landing, Templates=static graphics) plus pattern + application recipes.
allowed-tools: Read, Write, Edit, Glob, Grep, Bash
---

# Imperial Design System — Mockup Builder

Universal mockup builder for the Imperial Design System catalog. Works for **any** app, website, landing page, or static graphic — not just specific products.

---

## Core principle

> **Linear-style restrained sophistication with 2.5D depth.**
> One foundation. Four references. Pattern library. Many applications.

```
Imperial Foundation               ← single source of truth
        │                            (tokens + icons + primitives + Radix + Satori)
        │
        ├──→ Reference A          ← content-app   (notes, wiki, docs)
        ├──→ Reference R          ← data-app      (trades, tickets, analytics)
        ├──→ Reference M          ← marketing     (landing pages, product sites)
        └──→ Templates            ← static graphics (OG, posters, covers)
                │
                ├──→ Patterns     ← domain-agnostic reusable patterns
                └──→ Applications ← product-specific compositions
```

**Always read `DESIGN-PRINCIPLES.md` first.** It's the constitution. Every output must conform.

---

## When this skill triggers

Trigger this skill BEFORE writing any UI / graphic code. Match against natural language like:

| Pattern | Routes to |
|---|---|
| "make a mockup for [view]" | Step 1 (identify domain) |
| "design the [screen] for [product]" | Step 1 |
| "build the landing page for [X]" | Reference M |
| "create an OG image for [post]" | Templates |
| "make a poster for [event]" | Templates |
| "build the UI for [app]" | Step 1 |
| "what does [surface] look like" | Step 1 |
| "design something Imperial-style" | Step 1 |

---

## Step 1 — Identify surface type

Walk the decision tree:

```
Is the deliverable INTERACTIVE (responds to user input)?
├── YES → Continue to Step 1.A (which reference)
└── NO  → It's a STATIC graphic → Use Templates (see Step 1.B)

Step 1.A — Interactive surface type:
│
├── App / tool (logged in, working surface)?
│   ├── Primarily text/ideas/long-form?     → Reference A (content-app)
│   ├── Primarily numbers/rows/real-time?   → Reference R (data-app)
│   └── Mixed?                              → A base + R atoms
│
└── Marketing / public website (logged out, persuasion surface)?
    └── → Reference M (marketing)

Step 1.B — Static graphic type:
├── Social card (OG, Twitter)?      → templates/og-images/
├── Poster (print, large format)?   → templates/posters/
├── Document/PDF cover?             → templates/document-covers/
├── Email header banner?            → templates/email-headers/
└── Presentation slide?             → templates/presentation-slides/
```

### Example routing

| Request | Surface type | Reference / Template |
|---|---|---|
| Plot daily journal | App / content | A |
| Plot home dashboard | App / content (mixed) | A + R widgets |
| Plot wiki page | App / content | A |
| Reticle trade list | App / data | R |
| Reticle analytics | App / data | R + Tremor |
| Stria ticket inbox | App / data | R |
| imperial.dev landing | Marketing | M |
| Plot product launch announcement | Marketing | M |
| OG card for blog post | Static | Templates / og-images |
| Q4 report PDF cover | Static | Templates / document-covers |

---

## Step 2 — Read foundation index

Always read `${CLAUDE_PLUGIN_ROOT}/assets/foundation/README.md` first. Available:

- **`tokens.css`** — LCH-aware color tokens (light + dark), spacing, motion, shadow, type
- **`icons/`** — 5 sets, 371 components (general, linear, plot, flowbase, keystone)
- **`primitives/imperial-ui.jsx`** — 197 components, wrapping Radix Primitives

**Rules** (enforced by `DESIGN-PRINCIPLES.md`):
1. **Search before creating.** Icon, primitive, or token — check if it exists first.
2. **Use tokens.** Never `#a78bfa` inline. `var(--accent)` instead.
3. **Use color-mix for theme-aware.** Never `rgba()`. `color-mix(in srgb, var(--token) X%, transparent)`.
4. **Use primitives.** Never reimplement `<Modal>` — `imperial-ui.jsx` wraps Radix.

---

## Step 3 — Read chosen reference / template

### Reference A — content-app (`assets/references/content-app/`)

**Identity**: Linear × Obsidian. Comfortable density. Notes, wiki, journaling, long-form.

Read `content-app/README.md` for full spec.

### Reference R — data-app (`assets/references/data-app/`)

**Identity**: Linear-style dense tables + signature atoms (ScenarioGauge, StrategyBadge, ReturnPill). Compact density.

Read `data-app/README.md` for full spec.

### Reference M — marketing (`assets/references/marketing/`)

**Identity**: Landing pages, product sites, public-facing surfaces. Spacious density. Display typography. Persuasion-focused.

Read `marketing/README.md` for full spec.

### Templates — static graphics (`assets/templates/`)

**Identity**: Satori-ready JSX. Flexbox-only. Server-side rendered to SVG/PNG.

Read `templates/README.md` for engine constraints and standard sizes.

---

## Step 4 — Find or write a recipe

Recipes are in `${CLAUDE_PLUGIN_ROOT}/assets/recipes/`, organized into 2 layers:

### `recipes/patterns/` — domain-agnostic, reusable

Composition patterns that appear across many products:

- `data-table-with-gauge.md` — R + signature visualization in column
- `grouped-list-with-detail.md` — A or R, with right-panel inspector
- `editor-with-inspector.md` — A note editor + metadata sidebar
- `command-palette.md` — ⌘K palette pattern
- `dashboard-widgets.md` — A or R, grid of KPI/chart cards
- (more added over time)

### `recipes/applications/` — product-specific compositions

Patterns assembled for specific products:

- `reticle-trades.md` — R + data-table-with-gauge + portfolios sidebar (Reticle)
- (more added as products grow)

### Workflow

1. Is there an `applications/` recipe for this exact request? Use it directly.
2. No application recipe? Find the closest `patterns/` recipes and compose.
3. Neither? Write a new `applications/` recipe documenting your decisions.

---

## Step 5 — Compose

Following the chosen reference + recipe(s):

1. **HTML preferred** for single-file demos
2. **JSX** for plugin-internal references (Satori templates always JSX)
3. **Use only foundation icons + primitives + reference shell + recipe atoms**
4. **Light + dark themes both work** (include theme toggle in demos)
5. **All colors via `var(--*)` or `color-mix(in srgb, var(--*) X%, transparent)`**
6. **All numbers `font-variant-numeric: tabular-nums`**
7. **For Templates**: Satori CSS constraints apply — flexbox only, no grid, no transforms

---

## Step 6 — Self-check before output

Run through anti-patterns from `DESIGN-PRINCIPLES.md`:

- ❌ Hand-drawn icons that exist in foundation
- ❌ Inline color values, rgba() for theme-aware
- ❌ shadcn/lucide/heroicons additions
- ❌ Bouncy animations, framer-motion (unless M reference exceptional)
- ❌ Glassmorphism, neumorphism, particles, glows
- ❌ Mixing reference prefixes (`.a-*` and `.r-*` in one file)
- ❌ Korean treated as Latin (line-height 1.45 vs 1.5)

If any present → fix before output.

---

## Step 7 — Output

Produce:

1. **Mockup file** (HTML / JSX) in `/mnt/user-data/outputs/` or specified path
2. **Brief rationale**:
   - Which reference chosen (A/R/M/Templates) and why
   - Which recipe(s) applied (patterns + applications)
   - Any new atoms introduced (with product prefix justification)
   - Any deviations from defaults (and why)

---

## Active products (v0.3.0)

The catalog ships with explicit support for:

| Product | Type | Primary reference |
|---|---|---|
| **Plot** | Workspace (notes/wiki/calendar/ontology) | A |
| **Reticle** | Investment plan tracker | R |
| **Stria** | CS ticketing | R |

**Future apps**: This catalog is universal. New products work by:
1. Picking the matching reference (A/R/M)
2. Defining their accent + status tokens
3. Writing an `applications/` recipe

No catalog code change needed for new products. Add them by adding recipes.

---

## Naming conventions (strict)

| Layer | Prefix | Example |
|---|---|---|
| Foundation primitive | none | `Button`, `Modal`, `Tabs` |
| Foundation icon | none | `<Search/>`, `<StatusDone/>` |
| Reference A class | `.a-*` | `.a-shell`, `.a-sb-link` |
| Reference R class | `.r-*` | `.r-shell`, `.r-row` |
| Reference M class | `.m-*` | `.m-shell`, `.m-hero`, `.m-cta` |
| Template class (Satori-side) | inline only | inline styles in JSX (Satori needs literal values) |
| Recipe atom | product prefix | `.plot-callout`, `.reticle-gauge`, `.stria-sla-pill` |

Mixed prefixes in one file = anti-pattern.

---

## Workflow integration

After this skill produces a mockup, the user typically continues:

```
design-mockup skill        (produces mockup HTML/JSX)
    ↓
/design-review [file]      (audit against DESIGN-PRINCIPLES.md rules)
    ↓
/handoff [file]            (generates Claude Code implementation task)
    ↓
design-handoff skill       (writes handoff.md)
    ↓
claude-code "..."          (actual implementation in product repo)
```

The `design-quality-gate` hook (configured separately) blocks token/naming violations during implementation.

---

## Version

**v0.3.0** — Universal plugin. 4 reference types (A/R/M/Templates). Pattern library + applications recipes. Dependencies declared (Radix, Satori, Tremor, Recharts).

Track changes in `${CLAUDE_PLUGIN_ROOT}/CHANGELOG.md`.
