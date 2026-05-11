---
description: Create a new static graphic — OG card, poster, document cover, email header, or presentation slide. Auto-routes to the design-graphic skill which uses Satori-ready JSX templates.
allowed-tools: Read, Write, Glob, Grep
---

# /new-graphic

Create a new static graphic using Imperial's Templates category.

## Argument parsing

User may specify:
- A graphic type (og-card, launch-announcement, poster, cover, email-header, slide)
- A product context (plot, reticle, stria, or new app)
- Content (title, subtitle, version, etc.)

If type unclear, ask: **what kind of graphic — OG card, poster, document cover, email header, or slide?**

## Workflow

1. Invoke the `design-graphic` skill (in `skills/design-graphic/SKILL.md`)
2. Read `assets/templates/README.md` for engine constraints + standard sizes
3. Identify the closest existing template:

| Request | Existing template |
|---|---|
| OG card for blog post | `og-images/og-card.jsx` |
| Launch / release announcement | `og-images/launch-announcement.jsx` |
| Print poster | `posters/feature-showcase.jsx` |
| PDF report cover | `document-covers/report-cover.jsx` |
| Email banner | `email-headers/transactional.jsx` |
| (new variant) | Write new in appropriate category |

4. **Customize props** for the specific request:
   - `title`, `subtitle`, `description` content
   - `accent`, `accentTo` literal hex values for the product:
     - Plot: `#5E6AD2` → `#818CF8`
     - Reticle: `#0090FF` → `#3B95FF`
     - Stria: `#30A46C` → `#45D483`
   - `theme: 'dark' | 'light'` (most OG defaults to dark; print covers can be light)
5. **Output**:
   - JSX file (in `/mnt/user-data/outputs/` or specified path)
   - Brief rationale (category, dimensions chosen, accent used)
   - Usage snippet for Next.js Edge or build-time generation

## Quick variants

- `/new-graphic og-card --title "..."` → OG card with custom title
- `/new-graphic launch --version v1.0 --product plot` → Launch announcement
- `/new-graphic poster --feature "..." --product reticle` → Print poster
- `/new-graphic cover --period "Q2 2026" --report "..."` → Document cover
- `/new-graphic email --tagline "..." --brand plot` → Email header
- `/new-graphic` (no args) → ask which type

## Constraints

- **Always** use Satori-compatible CSS only:
  - Flexbox only (no `display: grid`)
  - No `transform`, no `filter`, no `backdrop-filter`
  - No CSS custom properties (`var(--*)`) — use literal hex/rgb values
- **Always** accept palette as props (don't hardcode product colors)
- **Always** include `theme: 'dark' | 'light'` prop
- **Font sizes** minimum 18px (smaller is unreadable at thumbnail)
- **Max 6 distinct text elements** per graphic (visual clutter)

## When NOT to use this command

- Interactive UI mockup → `/new-mockup`
- Marketing landing page → `/new-landing`
- Existing graphic edit → just modify the JSX file directly
