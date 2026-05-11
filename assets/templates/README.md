# Templates — static graphics

**Server-side rendered static graphics** for OG cards, posters, document covers, email headers, and presentation slides. Powered by Satori (JSX → SVG → PNG).

Unlike References (interactive UI shells), Templates produce **static images**. They're rendered server-side via API endpoint or build-time generation.

---

## When to use Templates

Use Templates for any deliverable that is:
- Non-interactive (an image, not a UI)
- Generated at runtime or build-time
- Consumed by a third party (social platform, email client, PDF reader, print)
- Sized to specific dimensions

Examples:
- **OG card** for a blog post (shared on Twitter/LinkedIn)
- **Launch announcement** image for a product release
- **Poster** for a feature showcase (print or PDF)
- **PDF cover** for a quarterly report
- **Email header** for a transactional email
- **Presentation slide** background

Don't use Templates for:
- App UI surfaces → use A or R reference
- Marketing pages → use M reference
- Interactive widgets → use foundation primitives

---

## The engine: Satori + Resvg

Templates are written as **JSX components rendered by Satori**. Satori has specific constraints — read these carefully.

### What Satori supports

- ✅ JSX elements (`<div>`, `<span>`, `<img>`, `<svg>`)
- ✅ Flexbox layout (`display: flex`)
- ✅ Most CSS properties: color, fontSize, padding, margin, borderRadius, backgroundColor, gradient
- ✅ Custom fonts (TTF/OTF, loaded as ArrayBuffer)
- ✅ Linear gradients, radial gradients
- ✅ Border, border-radius, box-shadow (subset)
- ✅ Position (relative, absolute)
- ✅ Inline images (data URLs, fetched URLs)
- ✅ SVG primitives

### What Satori does NOT support

- ❌ `display: grid` — use Flexbox
- ❌ `transform` (translate, rotate, scale)
- ❌ `filter`, `backdrop-filter`
- ❌ Pseudo-elements (`::before`, `::after`)
- ❌ CSS variables in style props (use literal values or pass via props)
- ❌ Animations, transitions (it's a static image)
- ❌ `mix-blend-mode`
- ❌ Custom fonts not pre-loaded

### Critical: no CSS custom properties

```jsx
// ❌ DOES NOT WORK in Satori
<div style={{ color: 'var(--accent)' }}>...</div>

// ✅ CORRECT — literal value
<div style={{ color: '#5E6AD2' }}>...</div>

// ✅ ALSO CORRECT — passed via prop
const OGCard = ({ accent = '#5E6AD2' }) => (
  <div style={{ color: accent }}>...</div>
);
```

This is why every Template includes its color palette as **props with literal defaults**, not as token references.

---

## Standard sizes (registered)

All Templates conform to one of these dimensions:

| Use case | File category | Dimensions | Aspect | Notes |
|---|---|---|---|---|
| OG card (universal) | `og-images/` | 1200×630 | 1.91:1 | Twitter, LinkedIn, Facebook all crop to this |
| OG square | `og-images/` | 1200×1200 | 1:1 | Twitter square |
| LinkedIn post | `og-images/` | 1200×627 | 1.91:1 | Same as standard OG |
| Poster US Letter | `posters/` | 2550×3300 | 8.5×11" @ 300dpi | Print-ready |
| Poster A4 | `posters/` | 2480×3508 | A4 @ 300dpi | Print-ready |
| Document cover (web) | `document-covers/` | 1200×1600 | 3:4 | PDF cover, report front |
| Document cover (print) | `document-covers/` | 2550×3300 | same as US Letter | For print PDF |
| Email header | `email-headers/` | 600×200 | 3:1 | Standard email width |
| Presentation slide (16:9) | `presentation-slides/` | 1920×1080 | 16:9 | Standard widescreen |
| Presentation slide (4:3) | `presentation-slides/` | 1600×1200 | 4:3 | Legacy/projector |

---

## Categories

### `og-images/` — social cards
- `og-card.jsx` — universal OG card with title, subtitle, brand
- `launch-announcement.jsx` — product release with version + tagline
- (more coming v0.4)

### `posters/` — large-format graphics
- `feature-showcase.jsx` — single-feature highlight poster
- (more coming v0.4)

### `document-covers/` — PDF / report covers
- `report-cover.jsx` — quarterly report style cover
- (more coming v0.4)

### `email-headers/` — transactional banners
- `transactional.jsx` — universal email header (logo + tagline)
- (more coming v0.4)

### `presentation-slides/` — deck templates
- (coming v0.4)

---

## Naming

Template classes are **NOT prefixed** (no `.t-*` prefix), because Satori applies styles inline. There are no class names to namespace.

Instead, Templates use **named React components** with descriptive names:

```jsx
export const OGCard = ({ title, subtitle, accent }) => (...)
export const LaunchAnnouncement = ({ version, tagline, accent }) => (...)
export const ReportCover = ({ title, subtitle, period, accent }) => (...)
```

---

## How to use a Template

### 1. Server-side rendering (Next.js / Vercel)

```typescript
// app/api/og/route.tsx
import { ImageResponse } from 'next/og';
import { OGCard } from '@/imperial/templates/og-images/og-card';

export const runtime = 'edge';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get('title') ?? 'Imperial';
  const subtitle = searchParams.get('subtitle') ?? 'Design system';
  const accent = searchParams.get('accent') ?? '#5E6AD2';

  return new ImageResponse(
    <OGCard title={title} subtitle={subtitle} accent={accent} />,
    { width: 1200, height: 630 }
  );
}
```

Then reference in metadata:

```html
<meta property="og:image" content="https://yoursite.com/api/og?title=Hello&subtitle=World" />
```

### 2. Build-time generation (Node script)

```typescript
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync, writeFileSync } from 'fs';
import { OGCard } from './templates/og-images/og-card';

const fontData = readFileSync('./fonts/Geist-Bold.ttf');

const svg = await satori(<OGCard title="..." />, {
  width: 1200,
  height: 630,
  fonts: [{ name: 'Geist', data: fontData, weight: 700, style: 'normal' }],
});

const png = new Resvg(svg).render().asPng();
writeFileSync('./out/og.png', png);
```

### 3. Inspect / iterate

Use **Vercel's Satori playground** (https://og-playground.vercel.app/) to preview JSX before integrating.

---

## Design conventions for Templates

Templates follow `DESIGN-PRINCIPLES.md` but with two important adjustments (documented in §10 Tone exceptions):

1. **Higher contrast** — these images are viewed at thumbnail size on feeds. Subtle gray-on-white doesn't read.
2. **Larger type** — minimum 32px body, 72px+ display. Anything smaller is unreadable on mobile feed previews.
3. **Stronger brand presence** — logo + accent more visible than in app chrome.

What stays consistent with rest of Imperial:
- Color tokens (passed as props) — same accent system
- Font choices (Geist Sans / Geist Mono primary; Playfair allowed for hero text)
- 4px grid for spacing
- Border-radius scale
- No flashy effects (still no particles, no glassmorphism)

---

## Anti-patterns specific to Templates

- ❌ `display: grid` — unsupported, will silently break layout
- ❌ `transform: rotate(...)` — unsupported (use pre-rotated SVG if needed)
- ❌ CSS variables in inline styles — unsupported in Satori
- ❌ Font sizes < 18px — unreadable at thumbnail
- ❌ More than 6 distinct text elements per template (visual clutter at small size)
- ❌ Background images at high res (slow render, prefer gradients + SVG)

---

## Versioning

Templates in v0.3.0 are **seed examples**. v0.4 will expand each category with multiple variants (light/dark, EN/KR, with/without product mockup, etc.)
