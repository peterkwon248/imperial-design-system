# Dependencies

Imperial Design System depends on **four runtime libraries**. Any product using this catalog must install them. This document explains each dependency's role and our usage conventions.

---

## 1. Radix Primitives — behavior + accessibility

**Package**: `@radix-ui/react-*`
**Role**: Headless behavior layer for interactive components
**Why**: Linear, Vercel, Supabase use Radix. Battle-tested ARIA, keyboard nav, focus traps, collision detection. We never reimplement these.

### Packages we use

| Package | Provides | Used in |
|---|---|---|
| `@radix-ui/react-dialog` | Modal, focus trap, overlay | Modal, Dialog, Drawer, CommandPalette |
| `@radix-ui/react-popover` | Floating positioning, dismiss | Popover, Menu |
| `@radix-ui/react-dropdown-menu` | Menus with keyboard nav | Dropdown, ContextMenu |
| `@radix-ui/react-tabs` | Tab keyboard pattern | Tabs |
| `@radix-ui/react-tooltip` | Hover delay, positioning | Tooltip |
| `@radix-ui/react-select` | Accessible select with portal | Select |
| `@radix-ui/react-slot` | Composition primitive | asChild pattern across components |
| `@radix-ui/react-toast` | Notifications | Toast, Banner |
| `@radix-ui/react-scroll-area` | Custom scrollbar with native behavior | ScrollArea, sidebar scrolls |

### Install

```bash
npm install @radix-ui/react-dialog @radix-ui/react-popover @radix-ui/react-dropdown-menu \
            @radix-ui/react-tabs @radix-ui/react-tooltip @radix-ui/react-select \
            @radix-ui/react-slot @radix-ui/react-toast @radix-ui/react-scroll-area
```

### Our pattern: Imperial primitives wrap Radix

```jsx
// foundation/primitives/imperial-ui.jsx — Modal example

import * as DialogPrimitive from '@radix-ui/react-dialog';

export const Modal = ({ children, title, ...props }) => (
  <DialogPrimitive.Root {...props}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="imperial-modal-overlay" />
      <DialogPrimitive.Content className="imperial-modal">
        <DialogPrimitive.Title className="imperial-modal-title">
          {title}
        </DialogPrimitive.Title>
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
);
```

**Rule**: Every primitive in `imperial-ui.jsx` that has behavior MUST wrap a Radix primitive. We provide visual styling + tokens; Radix provides behavior.

---

## 2. Satori + Resvg — static graphic generation

**Packages**: `satori`, `@resvg/resvg-js` (or `@vercel/og` on Vercel)
**Role**: Convert JSX → SVG → PNG for OG images, posters, document covers
**Why**: Server-side image generation without headless browser. Used by Vercel, GitHub, Linear for OG cards.

### Capabilities

- ✅ JSX as input
- ✅ Flexbox layout (display: flex)
- ✅ Most CSS properties (color, fontSize, padding, border-radius, gradient, etc.)
- ✅ Custom fonts (TTF/OTF/WOFF)
- ✅ Tailwind via experimental flag (we don't use this — vanilla style props)

### Critical limitations

- ❌ `display: grid` — Satori uses Yoga (Flexbox only)
- ❌ `transform`, `filter`, `backdrop-filter`
- ❌ CSS variables in style props (use literal values or pass via prop)
- ❌ Pseudo-elements (`::before`, `::after`)
- ❌ Animations / transitions (it's a static image)

### Install

```bash
npm install satori @resvg/resvg-js
# OR for Vercel:
npm install @vercel/og
```

### Our pattern: Templates are Satori-ready JSX

Files in `assets/templates/*` use only Satori-compatible CSS. Each template exports a function:

```jsx
// templates/og-images/og-card.jsx
export const OGCard = ({ title, subtitle, accent = '#5E6AD2' }) => (
  <div style={{
    width: 1200,
    height: 630,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: 80,
    backgroundColor: '#0E0E10',
    fontFamily: 'Geist',
  }}>
    {/* ... */}
  </div>
);
```

### Standard sizes (registered)

| Use | Dimensions | Aspect |
|---|---|---|
| OG card (Twitter/LinkedIn/Facebook) | 1200×630 | 1.91:1 |
| Twitter card (square) | 1200×1200 | 1:1 |
| LinkedIn post | 1200×627 | 1.91:1 |
| Poster (US Letter) | 2550×3300 | 8.5×11" @ 300dpi |
| Poster (A4) | 2480×3508 | A4 @ 300dpi |
| Document cover (web) | 1200×1600 | 3:4 |
| Email header | 600×200 | 3:1 |
| Slide (16:9 @ 1080p) | 1920×1080 | 16:9 |

---

## 3. Tremor — analytics components

**Package**: `@tremor/react`
**Role**: Pre-built analytics primitives (KPI cards, bar lists, sparklines, donut chart, area chart shorthand)
**Why**: Data-app references (R) need analytics views. Tremor's high-level API saves time vs assembling from Recharts.

### When to use Tremor vs Recharts

| Need | Use |
|---|---|
| KPI card with delta | Tremor `<Metric>` + `<BadgeDelta>` |
| Sparkline | Tremor `<SparkAreaChart>` |
| Bar list (categories with bars) | Tremor `<BarList>` |
| Donut with center label | Tremor `<DonutChart>` |
| Custom chart with full control | Recharts directly |
| Multi-axis, custom tooltips, brush | Recharts directly |

### Install

```bash
npm install @tremor/react
```

### Our convention

- Tremor components retain their default API but inherit our tokens via Tailwind config
- Disable Tremor's built-in fonts/colors that conflict with Imperial tokens
- Wrap Tremor in our `Card` / `Stack` primitives, not their `<Card>` (avoid double padding)

---

## 4. Recharts — chart primitives

**Package**: `recharts`
**Role**: Composable charting (LineChart, BarChart, AreaChart, ComposedChart, etc.)
**Why**: When Tremor is too high-level, drop to Recharts. More control over axes, tooltips, custom shapes.

### Install

```bash
npm install recharts
```

### Our convention

- Chart container width: 100% (responsive via `<ResponsiveContainer>`)
- Default colors: pull from Imperial tokens (`--accent`, `--success`, etc.)
- Grid lines: `stroke="var(--border-subtle)"`, `strokeDasharray="3 3"`
- Tooltip: custom (use Imperial Card + tabular-nums)
- Animations: `isAnimationActive={false}` for data-app reference (too distracting in dense tables)

---

## What we explicitly DO NOT depend on

These are tempting but rejected:

- ❌ **shadcn/ui** — same architecture as Imperial, would replace us
- ❌ **MUI / Chakra / Ant Design** — different philosophy, too opinionated visually
- ❌ **lucide-react / heroicons / tabler-icons** — we have 371 curated icons
- ❌ **framer-motion** — Radix + CSS handle 95% of motion. Allowed only in M reference if absolutely required.
- ❌ **tailwindcss-animate** — flashy, violates restraint
- ❌ **magic-ui, aceternity, motion-primitives** — all "wow factor" libraries
- ❌ **react-aria** — Radix is our chosen behavior layer; don't mix
- ❌ **chart.js** — Recharts is the choice
- ❌ **D3** directly — only via Recharts. Direct D3 only for unusual visualizations (e.g., force-directed graph in Plot's ontology view)

---

## Version pinning policy

Imperial does NOT pin specific dependency versions. Each consuming product pins its own. Imperial documents the *minimum* versions that work:

```
@radix-ui/react-*    >=1.0.0
satori               >=0.10.0
@resvg/resvg-js      >=2.4.0
@tremor/react        >=3.0.0
recharts             >=2.8.0
```

When a major version of a dependency releases, we evaluate and update Imperial's wrappers if breaking changes affect the surface area we use.

---

## Adding a new dependency

If you find Imperial needs another runtime dep, the bar is high:

1. **Justify** — what visual or behavior gap exists in current stack?
2. **Compare** — what alternatives in current stack? Could Radix + tokens + a custom primitive solve it?
3. **Document** — add a section to this file, define our usage conventions
4. **Update plugin.json** dependencies block

In v0.3.0, the 4 dependencies above are considered final. v0.4.0 may add or revise.
