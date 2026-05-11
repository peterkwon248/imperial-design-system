# Imperial Design System

> **A universal design system for building many products with one visual language.**
> *Linear-style restrained sophistication with 2.5D depth.*

Claude Code plugin — *one foundation, four references, pattern library, many applications* — for building consistent UIs, websites, landing pages, and static graphics across an entire portfolio of products.

**Version**: 0.3.0 · See [CHANGELOG.md](CHANGELOG.md) · [DESIGN-PRINCIPLES.md](DESIGN-PRINCIPLES.md) · [dependencies.md](dependencies.md)

## What this is

A Claude Code **plugin** (not just a single skill) that bundles:

1. **Foundation assets** — Imperial token system, 371 icons across 5 sets, 197 UI primitives (built on Radix).
2. **Four references** — pre-built compositions for the four kinds of surfaces:
   - **A (content-app)** — notes, wiki, long-form. *Linear × Obsidian hybrid*.
   - **R (data-app)** — trades, tickets, analytics. *Linear-style dense tables + signature atoms*.
   - **M (marketing)** — landing pages, product sites. *Display typography, spacious density*.
   - **Templates** — Satori-ready static graphics (OG, posters, document covers).
3. **Pattern library + Application recipes** — domain-agnostic patterns + product-specific compositions.
4. **Three skills** —
   - `design-mockup` — universal entry point; routes to correct reference + recipe.
   - `design-handoff` — converts mockup into structured Claude Code implementation task.
   - `design-graphic` — specialized for static graphics (OG, posters, covers) via Satori.
5. **Slash commands** — `/new-mockup`, `/design-review`, `/handoff`, `/new-landing`, `/new-graphic`.
6. **Runtime dependencies** — Radix Primitives, Satori, Tremor, Recharts. See [dependencies.md](dependencies.md).

## For whom

This catalog is universal. It explicitly supports:

| Product | Type | Primary reference |
|---|---|---|
| **Plot** | Workspace (notes/wiki/calendar/ontology) | A |
| **Reticle** | Investment plan tracker | R |
| **Stria** | CS ticketing | R |
| **Future apps** | Anything | A / R / M (pick) |

New products integrate by:
1. Adopting the matching reference (A/R/M)
2. Registering their accent + status tokens
3. Writing an `applications/` recipe

No catalog code change required.

## Install

### Option A — GitHub (recommended)

```bash
/plugin install github.com/peterkwon248/imperial-design-system
```

### Option B — Local zip

1. Download `imperial-design-system.zip`
2. Extract to `~/.claude/plugins/imperial-design-system/`
3. Restart Claude Code

### Option C — Project-level

Drop the whole `imperial-design-system/` folder under `.claude/plugins/` in your repo.

## Coexists with other plugins

Imperial is namespace-isolated. Use alongside:
- **OMC (oh-my-claudecode)** — Ralph Loop autonomous iteration
- **bkit** — your existing utility plugin
- **design-quality-gate** — your existing PostToolUse hook skill

Particularly good combos:
- Imperial mockup → `design-quality-gate` validates tokens/naming during implementation
- Imperial recipe → OMC Ralph Loop iterates on fixes
- Imperial handoff → Claude Code implements

## Quick start

After install, in Claude Code session:

```
/new-mockup reticle-board
```

→ Imperial reads `design-mockup` skill → identifies data-app domain → applies the `data-table-with-gauge` pattern + `reticle-trades` recipe → produces an HTML mockup.

```
/new-landing plot
```

→ Imperial reads `design-mockup` skill → routes to Reference M → produces a landing page mockup.

```
/new-graphic og-card --title "v0.3 launch" --product plot
```

→ Imperial routes to Templates → produces Satori-ready JSX.

```
/handoff /mnt/user-data/outputs/reticle-board.html
```

→ Imperial generates `reticle-board.handoff.md` with reuse map + new components + data model + behaviors + acceptance criteria + ready-to-paste Claude Code invocation.

## Auto-triggers

The skills auto-trigger on natural language. Examples:

- "Make a mockup for Plot's daily journal view" → `design-mockup` (routes to A)
- "Design Reticle's portfolio analytics dashboard" → `design-mockup` (R)
- "Build the imperial.dev landing page" → `design-mockup` (M)
- "Generate an OG image for the v0.3 launch" → `design-mockup` (Templates)
- "Generate Claude Code handoff for this mockup" → `design-handoff`

## Structure

```
imperial-design-system/
├── .claude-plugin/plugin.json
├── README.md
├── CHANGELOG.md
├── LICENSE
├── DESIGN-PRINCIPLES.md            ← the visual constitution (11 sections)
├── dependencies.md                  ← runtime dependencies (Radix/Satori/Tremor/Recharts)
├── skills/
│   ├── design-mockup/SKILL.md       ← universal mockup builder
│   ├── design-handoff/SKILL.md      ← mockup → Claude Code task
│   └── design-graphic/SKILL.md      (v0.3 — graphic-specific decisions)
├── commands/
│   ├── new-mockup.md
│   ├── design-review.md
│   ├── handoff.md
│   ├── new-landing.md               (v0.3)
│   └── new-graphic.md               (v0.3)
├── assets/
│   ├── foundation/
│   │   ├── tokens.css
│   │   ├── icons/                   (5 sets, 371 components)
│   │   └── primitives/imperial-ui.jsx
│   ├── references/
│   │   ├── content-app/   (A)
│   │   ├── data-app/      (R)
│   │   └── marketing/     (M)       ← NEW v0.3
│   ├── templates/                   ← NEW v0.3 — static graphics
│   │   ├── og-images/
│   │   ├── posters/
│   │   ├── document-covers/
│   │   ├── email-headers/
│   │   └── presentation-slides/
│   └── recipes/
│       ├── patterns/                ← NEW v0.3 — domain-agnostic
│       │   ├── data-table-with-gauge.md
│       │   ├── grouped-list-with-detail.md
│       │   ├── editor-with-inspector.md
│       │   ├── command-palette.md
│       │   └── dashboard-widgets.md
│       └── applications/            ← product-specific
│           └── reticle-trades.md
└── hooks/                            (v0.4 — design-quality-gate)
```

## Versioning

| Version | Status | Highlights |
|---|---|---|
| 0.1.0 | shipped | Foundation + A/R refs + design-mockup skill + 1 recipe |
| 0.2.0 | shipped | + commands + design-handoff + R modular files |
| **0.3.0** | **current** | **+ Reference M (marketing) + Templates + DESIGN-PRINCIPLES.md + dependencies.md + 2-layer recipes (patterns/applications) + universal framing** |
| 0.4.0 | planned | hooks integration; Plot Notes/Home/Wiki/Calendar + Stria Tickets recipes |
| 0.5.0 | planned | Mobile variants; documentation home reference |
| 1.0.0 | planned | After 6+ months production use validation |

## Push to GitHub (first time)

```bash
cd imperial-design-system

git init -b main
git add .
git commit -m "v0.3.0: universal plugin (4 references, templates, constitution)"

# gh CLI
gh repo create imperial-design-system --public --source=. --remote=origin \
  --description="Universal design system for building many products with one visual language"

# Or manual
git remote add origin https://github.com/peterkwon248/imperial-design-system.git

git push -u origin main
```

After push:

```bash
/plugin install github.com/peterkwon248/imperial-design-system
```

## License

Proprietary — see [LICENSE](LICENSE).

---

Built iteratively. Each new product becomes a recipe; each new pattern returns to the catalog.
