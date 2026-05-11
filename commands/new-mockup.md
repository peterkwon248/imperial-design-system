---
description: Create a new UI mockup using the Imperial Design System catalog. Auto-routes to the right reference (A=content-app, R=data-app, M=marketing) and recipe based on the requested domain. Optionally accepts a product/surface hint (Plot, Reticle, Stria, or any custom).
allowed-tools: Read, Write, Glob, Grep, Bash
---

# /new-mockup

Build a new UI mockup using the design-mockup skill.

## Argument parsing

The user may have specified:
- A product (plot, reticle, stria, or any future app,)
- A surface name (notes, home, calendar, trades, board, timeline, ...)
- Both, or neither

If neither, ask the user one clarifying question: **which product and which surface?**

## Workflow

1. Read this plugin's `skills/design-mockup/SKILL.md` to load the decision tree and rules.
2. **Step 1 — Identify domain type**: content-app (A) vs data-app (R) vs hybrid.
3. **Step 2 — Read foundation index**: `assets/foundation/README.md`.
4. **Step 3 — Read chosen reference**: `assets/references/[content-app|data-app]/README.md`.
5. **Step 4 — Pick recipe**:
   - If an existing recipe matches in `assets/recipes/`, read and follow it.
   - If not, draft a new one (use `assets/recipes/reticle-trades.md` as template).
6. **Compose the mockup**:
   - HTML preferred for single-file demos
   - Use only foundation icons/primitives + reference shell + recipe atoms
   - Light + dark themes (include theme toggle)
   - All colors via `var(--*)` or `color-mix(in srgb, var(--*) X%, transparent)`
   - All numbers `font-variant-numeric: tabular-nums`
7. **Self-check** against anti-patterns from SKILL.md before output.
8. **Output**:
   - Mockup file path (in `/mnt/user-data/outputs/` or project directory)
   - Brief rationale: chosen reference, chosen recipe, any new atoms introduced

## Quick variants

- `/new-mockup plot-notes` → A reference + plot-notes recipe (creates one if missing)
- `/new-mockup reticle-board` → R reference + reticle-trades recipe (board view variant)
- `/new-mockup stria-tickets-inbox` → R reference + stria-tickets recipe (creates one)
- `/new-mockup [new-app]-[surface]` → catalog auto-detects domain and starts a fresh recipe
- `/new-mockup` (no args) → ask user

## Constraints

- **Always** trigger the `design-mockup` skill — do not skip the decision tree.
- **Never** recreate icons, components, or tokens that already exist in foundation.
- **Never** mix `.a-*` and `.r-*` classes in one file without a documented reason.
