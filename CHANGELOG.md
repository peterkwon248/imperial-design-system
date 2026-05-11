# Changelog

All notable changes to this plugin are documented here.

Versioning: [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [0.3.0] — 2026-05-11

**Major reframe**: from "Plot family design system" to **universal Imperial Design System**.

### Renamed

- Plugin: `plot-design-system` → **`imperial-design-system`**
- Repository: `github.com/peterkwon248/imperial-design-system`

### Removed

- 머레이 / 사주라디오 from active products (retired projects)
- Single recipe model (replaced by 2-layer patterns + applications)

### Added — Architecture

- **`DESIGN-PRINCIPLES.md`** (11 sections, ~486 lines) — the visual constitution
  - Identity & non-identity ("Linear-style restrained sophistication with 2.5D depth")
  - Dependencies (Radix + Satori + Tremor + Recharts)
  - Color, Typography, Depth (2.5D specifics), Spacing, Motion, Iconography
  - Density (compact / comfortable / spacious per reference)
  - Tone exceptions (marketing, templates, editorial)
- **`dependencies.md`** — runtime dependency policy + usage conventions
- **plugin.json**: `dependencies` block listing all 4 runtime deps

### Added — Reference M (marketing)

- `assets/references/marketing/README.md` — section catalog, density spec
- `assets/references/marketing/example.html` — full working landing page
  (nav + hero + logo strip + feature grid + bento + stats + testimonials + pricing + FAQ + CTA band + footer)

### Added — Templates category (static graphics)

- `assets/templates/README.md` — Satori engine constraints + standard sizes
- `assets/templates/og-images/og-card.jsx` — universal OG card (1200×630)
- `assets/templates/og-images/launch-announcement.jsx` — version-pill release card
- `assets/templates/posters/feature-showcase.jsx` — print poster (2550×3300)
- `assets/templates/document-covers/report-cover.jsx` — PDF/report cover
- `assets/templates/email-headers/transactional.jsx` — email banner (600×200)
- `assets/templates/presentation-slides/` — folder ready, templates in v0.4

### Added — Pattern library (domain-agnostic)

- `assets/recipes/patterns/data-table-with-gauge.md`
- `assets/recipes/patterns/grouped-list-with-detail.md`
- `assets/recipes/patterns/editor-with-inspector.md`
- `assets/recipes/patterns/command-palette.md` (Radix Dialog based)
- `assets/recipes/patterns/dashboard-widgets.md` (Tremor + Recharts based)

### Added — New skill + commands

- `skills/design-graphic/SKILL.md` — static graphic specialist (Satori constraints)
- `commands/new-landing.md` — `/new-landing` slash command (M reference)
- `commands/new-graphic.md` — `/new-graphic` slash command (templates)

### Changed

- `skills/design-mockup/SKILL.md` — universal framing, 4-reference routing, decision tree for static graphics added
- `commands/new-mockup.md` — supports any product
- `README.md` — universal positioning, install matrix, structure overview
- `assets/recipes/applications/reticle-trades.md` — moved from `recipes/` root to `applications/`

### Decided (and documented)

- Imperial wraps Radix Primitives at the primitive layer (behavior + a11y)
- Imperial uses Satori for static graphics (templates)
- Imperial integrates Tremor + Recharts for data viz
- No shadcn/ui (mutually exclusive with Imperial)

### Notes

- `hooks/` integration with `design-quality-gate` deferred to v0.4 (needs user's existing hook code to integrate accurately)
- Pattern library has 5 seeds; more added based on real-world use

---

## [0.2.0] — 2026-05-11

### Added

- Slash commands: `/new-mockup`, `/design-review`, `/handoff`
- `design-handoff` skill — mockup → Claude Code implementation task
- R reference modularization (`shell.css`, `atoms.css`)
- `LICENSE`, `CHANGELOG.md`

### Changed

- plugin.json → 0.2.0
- README updated to reflect v0.2

---

## [0.1.0] — 2026-05-11

### Added

- Plugin scaffold
- Foundation: Imperial tokens, 371 icons (5 sets), 197 UI primitives
- Reference A (content-app), Reference R (data-app)
- `design-mockup` skill with 4-step workflow
- First recipe: `reticle-trades.md`
