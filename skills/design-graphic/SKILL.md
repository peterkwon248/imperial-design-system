---
name: design-graphic
description: Use this skill when the user wants to create a static graphic — OG image, social card, poster, document/PDF cover, email header, or presentation slide. Triggers on "create an OG image for X", "design a poster for Y", "make a launch graphic", "PDF cover for Z report", "email header for W", "Twitter card for V", or any non-interactive graphic deliverable with specific dimensions. Routes to the Templates category and uses Satori-compatible JSX (flexbox only, no grid/transforms/CSS variables).
allowed-tools: Read, Write, Glob, Grep
---

# Imperial Design System — Graphic Generator

Specialized skill for **static graphics**: OG cards, posters, document covers, email headers, presentation slides. Complements `design-mockup` (which covers interactive UI).

---

## When this skill triggers

When the user asks for a non-interactive image with specific dimensions:

| Pattern | Routes to |
|---|---|
| "create an OG image" / "OG card" / "social card" | `templates/og-images/` |
| "launch graphic" / "release announcement" | `templates/og-images/launch-announcement.jsx` |
| "poster for [X]" / "print graphic" | `templates/posters/` |
| "PDF cover" / "report cover" / "document front" | `templates/document-covers/` |
| "email header" / "transactional email banner" | `templates/email-headers/` |
| "presentation slide" / "deck cover" | `templates/presentation-slides/` |

Don't trigger for:
- Interactive UI mockups → `design-mockup` skill
- Marketing landing pages → `design-mockup` skill → Reference M

---

## Core principle

> **Static, not interactive. Sized to spec. Rendered server-side via Satori.**

Every output of this skill is a **Satori-ready JSX component** that produces an image when run through `satori()` + `Resvg()`.

---

## Workflow

### Step 1 — Read the constitution + templates index

Always read:
1. `${CLAUDE_PLUGIN_ROOT}/DESIGN-PRINCIPLES.md` §10 (Tone exceptions — Static graphics rules)
2. `${CLAUDE_PLUGIN_ROOT}/assets/templates/README.md` (engine constraints, standard sizes)

### Step 2 — Identify the deliverable

Walk this tree:

```
Is the graphic for social sharing (Twitter/LinkedIn/Facebook/Discord)?
└── YES → templates/og-images/
    ├── Generic OG card (blog post, page) → og-card.jsx
    ├── Product launch announcement → launch-announcement.jsx
    └── (other variants — write new in og-images/)

Is the graphic for print or large display?
└── YES → templates/posters/
    ├── Single-feature showcase → feature-showcase.jsx
    └── (other variants — write new in posters/)

Is the graphic a document cover (PDF, report, spec)?
└── YES → templates/document-covers/
    ├── Quarterly report style → report-cover.jsx
    └── (other variants — write new in document-covers/)

Is the graphic an email banner?
└── YES → templates/email-headers/
    └── Transactional banner → transactional.jsx

Is the graphic a presentation slide?
└── YES → templates/presentation-slides/ (v0.4)
```

### Step 3 — Check Satori constraints

**CRITICAL**: Satori has specific limitations. Review before composing.

#### Supported

- Flexbox (`display: flex`, all flex properties)
- Most CSS: color, fontSize, padding, margin, borderRadius, backgroundColor, gradient (linear + radial)
- Position (relative, absolute)
- Border, box-shadow (subset)
- Custom fonts (pre-loaded as ArrayBuffer)
- Inline SVG primitives
- Inline images (data URLs or fetched URLs)

#### NOT supported (will silently break)

- `display: grid` → Use Flexbox
- `transform: rotate/scale/translate` → Use pre-rotated SVG if needed
- `filter`, `backdrop-filter`, `mix-blend-mode`
- Pseudo-elements (`::before`, `::after`)
- **CSS custom properties in style props** (use literal values or pass via props)
- Animations, transitions (static image — no concept of motion)

### Step 4 — Use literal color values

**Templates do NOT use `var(--accent)` etc.** Satori cannot resolve CSS custom properties. Instead:

```jsx
// ❌ Wrong — Satori cannot resolve this
<div style={{ color: 'var(--accent)' }}>...</div>

// ✅ Correct — literal value (hex/rgb)
<div style={{ color: '#5E6AD2' }}>...</div>

// ✅ Better — accept palette as props with literal defaults
const MyTemplate = ({ accent = '#5E6AD2', accentTo = '#818CF8', theme = 'dark' }) => {
  const palette = theme === 'dark'
    ? { bg: '#0A0A0B', fg: '#FAFAFA', mutedFg: '#A1A1AA' }
    : { bg: '#FAFAFA', fg: '#18181B', mutedFg: '#52525B' };
  return <div style={{ color: accent, backgroundColor: palette.bg }}>...</div>;
};
```

This pattern is consistent across all templates in this catalog. Follow it for new templates.

### Step 5 — Honor the design constitution + graphic-specific exceptions

From `DESIGN-PRINCIPLES.md §10`:

**Allowed exceptions for static graphics**:
- Higher contrast (gray-on-white doesn't read at thumbnail size on social feeds)
- Larger type (minimum 32px body, 72px+ display — readable on mobile previews)
- Stronger brand presence (logo + accent more visible than app chrome)

**Still NOT allowed (even in graphics)**:
- Flashy effects (particles, glow stacks, animated gradients)
- Photographic backgrounds (use gradients + SVG instead)
- Brand inconsistency (always use accent palette per product)
- More than 6 distinct text elements per template

### Step 6 — Compose the JSX

Use an existing template as starting point. Customize props for the specific request.

If no existing template fits → write a new one in the appropriate category directory, following the template pattern (named export, props with defaults, palette object, Satori constraints).

### Step 7 — Standard sizes — pick the right one

| Use | Dimensions | Aspect | Notes |
|---|---|---|---|
| OG card (universal) | 1200×630 | 1.91:1 | Twitter/LinkedIn/Facebook all crop |
| OG square | 1200×1200 | 1:1 | Twitter square variant |
| LinkedIn post | 1200×627 | 1.91:1 | Same as standard OG |
| Poster US Letter | 2550×3300 | 8.5×11" @ 300dpi | Print |
| Poster A4 | 2480×3508 | A4 @ 300dpi | Print, EU |
| Document cover (web) | 1200×1600 | 3:4 | PDF preview, report front |
| Document cover (print) | 2550×3300 | US Letter | Print PDF |
| Email header | 600×200 | 3:1 | Standard email width |
| Presentation 16:9 | 1920×1080 | 16:9 | Standard widescreen |

### Step 8 — Output

Produce:

1. **JSX file** (in `/mnt/user-data/outputs/` or specified path)
2. **Brief rationale**:
   - Which category (og / poster / cover / email / slide)
   - Which existing template was customized (or note that a new one was written)
   - Dimensions chosen and why
   - Any deviations from defaults (font size, layout)
3. **Usage snippet** showing how to render to PNG:

   ```typescript
   // Next.js Edge runtime
   import { ImageResponse } from 'next/og';
   import { OGCard } from './og-card';
   
   export const runtime = 'edge';
   
   export async function GET(req) {
     return new ImageResponse(<OGCard {...} />, { width: 1200, height: 630 });
   }
   ```

   Or build-time:

   ```typescript
   import satori from 'satori';
   import { Resvg } from '@resvg/resvg-js';
   
   const svg = await satori(<OGCard {...} />, { width: 1200, height: 630, fonts: [...] });
   const png = new Resvg(svg).render().asPng();
   writeFileSync('out/og.png', png);
   ```

---

## Anti-patterns specific to this skill

- ❌ Using `var(--*)` in style props (Satori can't resolve)
- ❌ `display: grid` (Satori uses Yoga / Flexbox only)
- ❌ Font sizes < 18px (unreadable at thumbnail)
- ❌ More than 6 text elements (visual clutter at small size)
- ❌ Particles, glow stacks, animated gradients (even on static graphic)
- ❌ Trying to make the same template work at both 1200×630 and 2550×3300 — write separate variants for vastly different sizes
- ❌ Hardcoding text — always accept content via props

---

## Active templates (v0.3.0)

| File | Category | Dimensions | Use |
|---|---|---|---|
| `og-images/og-card.jsx` | OG | 1200×630 | Generic blog post, page share |
| `og-images/launch-announcement.jsx` | OG | 1200×630 | Product release with version |
| `posters/feature-showcase.jsx` | Poster | 2550×3300 | Print poster, single feature |
| `document-covers/report-cover.jsx` | Cover | 1200×1600 or 2550×3300 | PDF / report front |
| `email-headers/transactional.jsx` | Email | 600×200 | Universal email banner |

More variants in v0.4: dark + light pairs for each, Korean content variants, product-specific (Plot, Reticle, Stria) presets.

---

## Version

**v0.3.0** — Initial Templates category. Five seed templates across four categories.
