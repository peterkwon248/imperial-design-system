# Reference M — marketing

**Public-facing surfaces**: landing pages, product sites, marketing pages. Spacious density. Persuasion-focused. Display typography allowed.

## When to use

Use Reference M for:
- Product landing pages (e.g., `plot.app`, `reticle.app`)
- Launch announcement pages
- Feature pages, comparison pages
- About / company pages
- Pricing pages
- Documentation home page (front of docs site)
- Blog index page
- Anything **logged out** and **persuasion-focused**

**Don't use M for**:
- App UI (use A or R)
- Static graphics like OG cards (use Templates)
- Documentation article body (use A or dedicated docs framework)

## Shell architecture

M doesn't use a 4-column app shell. Marketing surfaces are **single-column scrolling pages with stacked sections**.

```
.m-shell (vertical stack)
├── .m-nav         60-72px  sticky top nav (small)
├── main           1fr      stacked sections
│   ├── .m-section          full-width section, padding 80-120px y
│   ├── .m-section
│   └── ...
└── .m-footer      compact  links + copyright + social
```

Each `.m-section` is a self-contained block:

```
.m-section
├── .m-section__container  max-w 1280px, centered, padding-x 24-48px
└── .m-section__content    flex/grid composition
```

## Naming

All classes use `.m-*` BEM prefix:

- `.m-shell`, `.m-nav`, `.m-footer`
- `.m-nav__brand`, `.m-nav__links`, `.m-nav__cta`
- `.m-section`, `.m-section--hero`, `.m-section--features`, `.m-section--pricing`, etc.
- `.m-section__container`, `.m-section__eyebrow`, `.m-section__title`, `.m-section__lead`
- `.m-hero`, `.m-hero__visual`, `.m-hero__cta-group`
- `.m-feature-grid`, `.m-feature-card`
- `.m-pricing-card`, `.m-pricing-card--featured`
- `.m-testimonial-card`, `.m-testimonial__quote`, `.m-testimonial__author`
- `.m-faq-item`, `.m-faq-item__q`, `.m-faq-item__a`
- `.m-cta-band`, `.m-cta-band__title`, `.m-cta-band__action`
- `.m-logo-strip`, `.m-logo-strip__item`
- `.m-feature-bento`, `.m-feature-bento__cell`

## Density: spacious

Larger than A or R:
- Section vertical padding: 80px (md) / 120px (lg) / 160px (xl)
- Hero title size: 56-80px (mobile) / 80-120px (desktop)
- Body text: 16-18px (vs 13-14 in app chrome)
- Button padding: 12px 24px (vs 5-6px 10-12 in app)
- Element spacing: 24-48px between blocks within a section

## Typography in M

This is where **display typography** comes in. Allowed exceptions to UI defaults:

| Element | Font | Size | Notes |
|---|---|---|---|
| Eyebrow | Geist Sans | 13-14px, uppercase, letter-spacing 0.1em | Small label above title |
| Section title (default) | Geist Sans | 32-48px, weight 600 | Most sections |
| Hero title | Geist Sans 600 OR **Playfair Display** | 56-120px | Lone allowed Playfair use |
| Lead paragraph | Geist Sans / Pretendard | 18-20px, line-height 1.5 | Sentence below title |
| Body | Geist Sans / Pretendard | 16px, line-height 1.6 | Card descriptions etc. |
| Code in copy | Geist Mono | 14px | Inline code samples |

**Playfair Display is the ONE place** in Imperial where serif display fonts are allowed. Use sparingly — one hero per page, not every section.

## Sections (standard set)

Imperial M provides templates for these common section types:

| Section | Class | Typical position |
|---|---|---|
| Nav | `.m-nav` | sticky top |
| Hero (centered) | `.m-section--hero` | first |
| Logo strip ("trusted by") | `.m-section--logos` | right after hero |
| Feature grid (3-col cards) | `.m-section--feature-grid` | early |
| Feature bento (mixed grid) | `.m-section--feature-bento` | early-mid |
| Feature deep-dive (image + text) | `.m-section--feature-deep` | mid |
| Numbers / metrics | `.m-section--stats` | mid |
| Testimonials | `.m-section--testimonials` | mid-late |
| Pricing | `.m-section--pricing` | late |
| FAQ | `.m-section--faq` | late |
| Final CTA | `.m-section--cta-band` | last before footer |
| Footer | `.m-footer` | very last |

A typical Linear-style landing page uses ~7-9 of these.

## Depth in M

Marketing surfaces can use **slightly more dramatic depth** than app chrome:

- ✅ Hero background tints (subtle radial gradient, low opacity)
- ✅ Feature cards with elevated shadow + subtle gradient
- ✅ Product mockup images with `--shadow-lg`
- ✅ Pricing featured card with accent border + subtle glow
- ❌ Still no particles, scroll animations, magic-ui effects
- ❌ Still no glassmorphism

## Animation in M (the ONE place CSS isn't enough)

M is the only reference where `framer-motion` is allowed, and even then only for:
- Hero entrance (subtle, one-time)
- Scroll-triggered fade-in (very subtle, single keyframe)
- Image carousel transitions

**Forbidden even in M**: scroll-locked parallax, mouse-following effects, particle systems, type-on animations, bouncy easings.

## Files

| File | Purpose |
|---|---|
| `shell.css` | `.m-*` class definitions for nav, sections, components |
| `example.html` | Full working landing-page demo |
| `README.md` | This file |

## How to compose

Minimal M page skeleton:

```html
<div class="m-shell">
  <nav class="m-nav">
    <div class="m-nav__brand">Imperial</div>
    <ul class="m-nav__links">
      <li><a href="#features">Features</a></li>
      <li><a href="#pricing">Pricing</a></li>
      <li><a href="#docs">Docs</a></li>
    </ul>
    <a class="m-nav__cta">Sign up</a>
  </nav>

  <main>
    <section class="m-section m-section--hero">
      <div class="m-section__container">
        <div class="m-section__eyebrow">v0.3 launch</div>
        <h1 class="m-section__title">Restraint at scale</h1>
        <p class="m-section__lead">
          One design system. Many products. Built for the long term.
        </p>
        <div class="m-hero__cta-group">
          <a class="m-cta m-cta--primary">Get started</a>
          <a class="m-cta m-cta--ghost">Read the docs →</a>
        </div>
      </div>
    </section>

    <!-- More sections... -->

    <section class="m-section m-section--cta-band">
      <div class="m-section__container">
        <h2>Build the next thing.</h2>
        <a class="m-cta m-cta--primary">Start building</a>
      </div>
    </section>
  </main>

  <footer class="m-footer">
    <!-- ... -->
  </footer>
</div>
```

## Source / inspiration

M was designed by analyzing:
- **Linear.app** — section pacing, hero composition, type rhythm
- **Vercel.com** — feature bento, code samples, gradient discipline
- **Supabase.com** — comparison tables, pricing UX
- **Stripe** — typography, narrative flow
- **Plot v3 Imperial Kit** — token discipline, no flashy effects

The combination yields what Linear blog calls *"restrained product marketing"* — high information density per section, clear hierarchy, minimal motion.

## What's not yet included

v0.3.0 ships Reference M with:
- ✅ Shell + nav + footer
- ✅ Hero + logo strip + CTA band sections
- ✅ Feature grid + pricing card + testimonial card primitives
- ⏳ Bento feature grid (v0.4)
- ⏳ Comparison table (v0.4)
- ⏳ Long-form copy section (blog post body) (v0.4)
- ⏳ Documentation home (v0.5)
