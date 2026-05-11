---
description: Create a new landing page or marketing surface using Reference M. Auto-routes to marketing reference with appropriate sections (hero + features + pricing + CTA + footer composition).
allowed-tools: Read, Write, Glob, Grep, Bash
---

# /new-landing

Build a new landing page or marketing surface using Imperial's Reference M.

## Argument parsing

The user may have specified:
- A product (plot, reticle, stria, or new app name)
- A page type (landing, launch, pricing, about, feature-X, comparison)

If neither, ask: **which product and which page type?**

## Workflow

1. Read this plugin's `skills/design-mockup/SKILL.md` (Step 1.A routes to Reference M)
2. Read `DESIGN-PRINCIPLES.md` §1, §4 (Typography), §10 (Tone exceptions for marketing)
3. Read `assets/references/marketing/README.md` for section catalog
4. Read `assets/references/marketing/example.html` for full structural reference
5. **Pick sections** appropriate to the page type:

| Page type | Recommended sections |
|---|---|
| Product landing | nav · hero · logo-strip · feature-grid · feature-bento · stats · testimonials · pricing · faq · cta-band · footer |
| Launch announcement | nav · hero (with version pill) · feature-bento · stats · cta-band · footer |
| Pricing page | nav · hero (pricing-focused) · pricing · faq · cta-band · footer |
| About / company | nav · hero · stats · team · timeline · cta-band · footer |
| Feature deep-dive | nav · hero · feature-deep · feature-grid · testimonials · cta-band · footer |
| Comparison | nav · hero · comparison-table · testimonials · cta-band · footer |

6. **Compose** as single HTML file:
   - Use `.m-*` BEM classes from `marketing/shell.css` (extract from example.html)
   - Display typography allowed (hero 56-120px, Playfair Display for emphasis word)
   - Subtle radial gradient washes (hero, cta-band)
   - Light + dark theme toggle included
7. **Self-check** against DESIGN-PRINCIPLES.md anti-patterns:
   - No particles, no scroll parallax, no glassmorphism
   - No bouncy easings
   - Playfair Display only for emphasis word in hero (not every heading)
8. **Output**: HTML file path + section list used + accent values (literal hex for product)

## Quick variants

- `/new-landing plot` → Plot product landing page
- `/new-landing reticle-launch` → Reticle launch announcement
- `/new-landing stria-pricing` → Stria pricing page
- `/new-landing imperial-about` → Imperial about page
- `/new-landing [new-app]` → fresh landing for new app

## Constraints

- **Always** use Reference M as the base (not A or R)
- **Always** include theme toggle
- **Never** scroll-locked parallax, magic-ui effects, particles
- **Never** more than one Playfair emphasis word per page (one hero italic max)
- **Never** > 9 sections (signs of bloat; cut to essential)

## When NOT to use this command

- Building app UI → use `/new-mockup` instead
- Creating OG image / poster → use `/new-graphic` instead
- Documentation pages → use Reference A (use `/new-mockup` and identify content-app)
