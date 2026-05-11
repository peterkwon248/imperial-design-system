# Imperial Design Principles

> **The constitution of the Imperial Design System.**
> Every reference, recipe, template, and decision in this catalog must conform to these principles. Deviations require explicit documentation and justification.

---

## 0. Why this exists

Most design systems optimize for *speed of assembly* — drop in a component library, ship a screen. They produce work that looks like it came from the same template factory as everyone else's.

**Imperial optimizes for a different goal: visual discipline at scale, across an entire portfolio of products.**

If you're going to build many apps, websites, landing pages, and graphics over time, you need a *visual constitution* — a single set of rules that compounds in value as your portfolio grows. Each new product should feel unmistakably part of the same family, without being a copy.

That family identity, in one sentence:

> **Linear-style restrained sophistication with 2.5D depth.**
> *절제된 세련미와 2.5D 깊이감을 가진, Linear 스타일.*

---

## 1. Identity & non-identity

### What this IS

- **Restrained** — monochrome base, single accent, minimal ornament
- **Sophisticated** — pixel-precise spacing, calibrated typography, LCH-aware color
- **2.5D** — depth via 5-stop background scale + subtle shadows + gradient highlights (not flat)
- **Linear-faithful** — Status icons, density discipline, command-driven UX
- **Token-driven** — every visual value lives in a CSS custom property
- **Theme-balanced** — light and dark modes both work without overrides

### What this is NOT

- **Not flat** — we have depth. Flat removes hierarchy.
- **Not skeuomorphic** — no textures, no photo-realism, no leather grain
- **Not maximalist** — no ornament for ornament's sake
- **Not brutalist** — no exposed seams, harsh contrasts, or "raw" aesthetics
- **Not playful** — no bouncy animations, no emojis in UI chrome, no comic fonts
- **Not glassmorphic** — no blur stacks (too 2020, breaks at scale)
- **Not neumorphic** — too subtle to convey hierarchy

If a design choice doesn't fit *both* lists (clearly IS something on the left, clearly is NOT something on the right), reconsider it.

---

## 2. Dependencies (Stack)

Imperial is not vanilla. It builds on four runtime dependencies. New products using this catalog MUST install these:

| Dependency | Role | Why |
|---|---|---|
| **@radix-ui/react-\*** | Behavior + accessibility primitives | Linear, Vercel, Supabase all use it. ARIA, focus traps, keyboard nav handled. We never reimplement these. |
| **satori + @resvg/resvg-js** | Static graphic generation (JSX → SVG → PNG) | Templates layer (OG cards, posters, document covers) rendered server-side from JSX. |
| **@tremor/react** | Analytics components (KPI, sparkline, bar list) | Data-app references extend with Tremor for charts inside our shell. |
| **recharts** | Chart primitives | When Tremor is too high-level, drop to Recharts directly. |

### What we provide on top

- **Tokens** (`foundation/tokens.css`) — color, type, spacing, motion, shadow
- **Icons** (`foundation/icons/*.jsx`) — 371 curated, Linear-faithful
- **Primitives** (`foundation/primitives/imperial-ui.jsx`) — visual wrappers around Radix
- **References** — pre-composed shells (A, R, M)
- **Recipes** — patterns + applications
- **Templates** — Satori-ready static graphics

### What we never accept

- ❌ shadcn/ui — same architecture, would replace us. Use Imperial instead.
- ❌ Material UI, Chakra UI, Ant Design — different design philosophy
- ❌ Bootstrap, Bulma — class-based, not token-driven
- ❌ lucide-react, heroicons — we have 371 curated icons already
- ❌ framer-motion (mostly) — Radix + CSS transitions cover 95% of motion needs. Allowed only for marketing reference if absolutely required.
- ❌ tailwindcss-animate, magic-ui effects — flashy, violates restraint

---

## 3. Color

### Base palette philosophy

**Monochrome base + single accent + minimal semantic.**

Most surfaces are gray. Accent is rare and meaningful (active state, primary CTA, links). Semantic colors only for status communication, never decoration.

### Token structure

**Surface scale (5 stops + popover)** — the "2.5D" depth backbone:
```
--bg               → page background (deepest)
--bg-elev-1        → cards, raised sections
--bg-elev-2        → modals, dropdowns
--bg-elev-3        → tooltips
--bg-popover       → command palettes, menus (highest, with shadow + ring)
```

**Text scale (5 stops)**:
```
--fg               → primary text (highest contrast)
--soft-fg          → secondary
--muted-fg         → tertiary, labels, meta
--whisper-fg       → placeholder, disabled
--inverted-fg      → on-accent buttons
```

**Border scale (3 stops)**:
```
--border-subtle    → barely-there dividers (rgba 6%)
--border           → visible borders
--border-strong    → emphasis, focused inputs
```

**Accent** (configurable per product):
```
--accent           → product accent (Plot indigo, Reticle blue, Stria green, ...)
--accent-soft      → accent at 12% mix (backgrounds for selected rows)
```

**Semantic** (use sparingly):
```
--success          → positive states only
--destructive      → errors, destructive actions only
--warning          → caution
--info             → neutral notifications
```

### Color mixing rule

**Theme-aware mixing MUST use `color-mix(in srgb, var(--token) X%, transparent)`.**

❌ `rgba(0, 144, 255, 0.12)` — breaks in both modes
✅ `color-mix(in srgb, var(--accent) 12%, transparent)` — adapts automatically

### Accent per product (registered)

| Product | Accent hex (light) | Accent hex (dark) | Notes |
|---|---|---|---|
| Plot | `#5E6AD2` | `#7C8AE7` | Linear indigo |
| Reticle | `#0090FF` | `#3B95FF` | financial blue |
| Stria | `#30A46C` | `#45D483` | resolution green |
| (future) | TBD | TBD | One accent per product |

---

## 4. Typography

### Font stack

| Family | Use | Source |
|---|---|---|
| **Geist Sans** | English UI body, headings | https://vercel.com/font |
| **Pretendard Variable** | Korean UI + content (mixed KR/EN) | https://github.com/orioncactus/pretendard |
| **Geist Mono** / **JetBrains Mono** | Numbers, code, kbd shortcuts | mono fallback |
| **Source Serif 4** | Long-form body (A reference note editor only) | optional |
| **Playfair Display** | Marketing display headers (M reference only, sparingly) | optional |

**Mixed-language sentences default to Pretendard.** Switch fonts at *paragraph* level, never within a sentence.

### Scale

| Token | Size | Use |
|---|---|---|
| `--text-2xs` | 11px | meta, captions, kbd |
| `--text-xs` | 12px | secondary UI |
| `--text-note` | 13px | UI body (default) |
| `--text-sm` | 14px | comfortable UI body |
| `--text-ui` | 15px | A reference body, prose |
| `--text-base` | 16px | M reference body |
| `--text-lg` | 18-20px | section headings |
| `--text-xl` | 24px | page titles (app chrome) |
| `--text-title` | 28-32px | dashboard titles |
| `--text-display` | 48-72px | marketing hero |
| `--text-mega` | 80-120px | marketing display |

### Letter-spacing

```
body, default       → letter-spacing: -0.005em
headlines, titles   → letter-spacing: -0.01em
display, hero       → letter-spacing: -0.02em
mono numbers        → letter-spacing: 0 (no kerning)
```

### Line-height

```
Latin UI            → 1.45
Korean UI/content   → 1.5  (Hangul glyphs need looser leading)
Long-form prose     → 1.6-1.7
Display headlines   → 1.05-1.15
```

### Number rules

**All tabular numbers use `font-variant-numeric: tabular-nums`.** No exceptions in data-app references.

---

## 5. Depth (the "2.5D")

This section is the **most distinctive part of Imperial.** Read carefully.

We're not flat — we have depth. We're not skeuomorphic — depth is abstract, not photographic. We sit in a deliberate middle: **subtle physicality that conveys hierarchy without illusion.**

### Five layers of depth

```
Layer 0 (depth=0): --bg              page
Layer 1 (depth=1): --bg-elev-1       cards, raised sections, sidebars
Layer 2 (depth=2): --bg-elev-2       modals, sheets
Layer 3 (depth=3): --bg-elev-3       tooltips, hovers within modals
Layer 4 (depth=4): --bg-popover      command palettes, top of stack
```

In **light mode**, deeper layers are *lighter* (white-leaning) with shadows.
In **dark mode**, deeper layers are *lighter gray* (relative).

### Shadow ladder

Shadows convey layer above another, not just "stuff is up".

```
--shadow-xs        → 0 1px 0 var(--border-subtle)
                     barely there, "just a card on a surface"
--shadow-sm        → 0 1px 2px rgba(0,0,0,0.06)
                     small cards
--shadow-md        → 0 4px 12px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)
                     modals (light)
--shadow-lg        → 0 16px 40px rgba(0,0,0,0.10), 0 2px 6px rgba(0,0,0,0.06)
                     drawers, full overlays
--shadow-popover   → 0 16px 40px -8px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.06)
                     popovers, command palettes (note inset ring)
```

In **dark mode**, shadows use rgba 40-60% opacity instead (deeper but with subtle ring).

### Workspace marks (the small touches)

The workspace logo / product mark uses depth-implying treatment:

```css
.brand-mark {
  background: linear-gradient(135deg, var(--accent-from), var(--accent-to));
  box-shadow:
    0 1px 3px color-mix(in srgb, var(--accent) 30%, transparent),
    inset 0 0 0 1px rgba(255,255,255,0.10);
}
```

The `inset` highlight (1px white at 10%) is the signature — it implies a *catch of light from above*. Without it, the mark looks pasted. With it, the mark *belongs to a surface*.

### Subtle gradients (where allowed)

Allowed:
- Brand marks (135deg accent gradient)
- Hero background tints (radial, very low opacity)
- Status gauges (multi-stop, e.g., red→amber→green for ScenarioGauge)
- Marketing reference: hero washes (subtle, never harsh)

Forbidden:
- Button gradients
- Card gradients (use bg-elev tokens instead)
- Text gradients (allowed in M reference for display headers only)
- Border gradients

### What "2.5D" forbids

- ❌ Drop shadows for *every* element (only above its layer)
- ❌ Bevel / emboss / inset to fake 3D
- ❌ Skeuomorphic textures (paper, wood, glass)
- ❌ Box-shadow with spread > 0 in app chrome (only popover)
- ❌ More than 2 nested layers visible on one surface

---

## 6. Spacing

### Grid

**4px base unit.** All spacing values are multiples of 4.

Common values (use these, not arbitrary):
```
4, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96
```

Note: 6 and 10 and 14 break the 4-grid intentionally — they're "half-stops" for fine-tuning that come up frequently in dense UI (Linear uses these too).

### Row heights (app chrome)

See §9 Density for full table.

### Component padding norms

```
Button (compact)    → 5px 10px
Button (default)    → 6px 12px
Button (large)      → 10px 18px
Card               → 12px 16px (sm) / 16px 20px (md) / 24px (lg)
Modal              → 20px 24px header / 16px 24px body
Sidebar link       → 0 8px, height 26-32px (density-dependent)
Toolbar chip       → 3px 8px (compact) / 4px 10px (default)
```

### Border-radius

```
--radius-2xs   → 3px    kbd hint, tiny chips
--radius-xs    → 4px    inputs, default buttons, small badges
--radius-sm    → 5px    secondary buttons, pills
--radius-md    → 6px    cards (default), rows
--radius-lg    → 8px    larger cards, sections
--radius-xl    → 12px   modals, full panels
--radius-2xl   → 16-20px hero containers, large overlays
--radius-full  → 9999px circular elements
```

**Rule of thumb**: smaller elements have smaller radius. Don't put `border-radius: 12px` on a button.

---

## 7. Motion

### Durations

```
--t-instant   → 80ms   instant feedback (toggle, hover)
--t-fast      → 120ms  micro-interactions (button press)
--t-mid       → 200ms  panel slides, dropdown open
--t-slow      → 320ms  layout shifts, page transitions
--t-deliberate → 480ms only for emphasis (rare)
```

### Easing

**Single curve for everything: `cubic-bezier(0.2, 0, 0.2, 1)`**

This is the Linear-style restrained curve. It's not in the standard CSS easing list because it's calibrated for the "feel" of professional tools. Avoid:
- `ease-in-out` (default browser, too generic)
- `cubic-bezier(0.68, -0.55, 0.265, 1.55)` (bouncy, playful)
- Any spring physics from framer-motion (forbidden unless absolutely necessary)

### What motion is for

- ✅ State changes (open/closed, on/off, hover/normal)
- ✅ Spatial continuity (panel slides in from where it'll be)
- ✅ Feedback (button press, optimistic UI)
- ✅ Loading (skeleton shimmer, very subtle)

### What motion is NOT for

- ❌ Decoration (animated gradients in hero, particles)
- ❌ Attention-grabbing (pulse, shake, bounce on idle)
- ❌ Scroll-triggered reveal animations (entire blocks fading in as user scrolls — overused in 2024-2025)
- ❌ Page transitions (slow, makes app feel sluggish)

### Hover states

Subtle. Always.

```
--hover-bg-light  → rgba(0, 0, 0, 0.025-0.04)
--hover-bg-dark   → rgba(255, 255, 255, 0.025-0.04)
```

If you can clearly see the hover change at 1 meter, it's too strong.

---

## 8. Iconography

### Specs

- **Stroke width**: 1.4 to 1.8 (default 1.5). Linear uses 1.5.
- **ViewBox**: 24×24 standard
- **Render size**: 12-17px in UI chrome (13-14 most common)
- **Stroke style**: `stroke-linecap="round"`, `stroke-linejoin="round"`
- **Fill**: `none` by default (line icons). Filled variants exist for status (`*Filled`).

### Sets (5, locked)

| Set | Count | Use |
|---|---|---|
| `general.jsx` | 172 | Generic UI (Home, Edit, Search, Plus, ...) |
| `linear.jsx` | 71 | Status, Priority, Relations (Linear-faithful) |
| `plot.jsx` | 42 | Plot brand (PlotNote, PlotWiki, PlotCallout, ...) |
| `flowbase.jsx` | 43 | Alt tone (slightly rounder) |
| `keystone.jsx` | 43 | Alt tone (slightly squarer) |

**No additions without justification.** If an icon you need doesn't exist, check all 5 sets first. Compose from existing where possible.

### Forbidden

- ❌ Adding lucide, heroicons, react-icons, tabler-icons
- ❌ Hand-drawing SVG when an icon exists
- ❌ Mixing icon sets in one screen (pick one tone)
- ❌ Filled icons except for status indicators
- ❌ Stroke widths outside 1.4-1.8 (looks foreign)

---

## 9. Density

Density is a *deliberate choice per reference*, encoded as tokens.

### Three density modes

| Mode | Row height | Padding | Use in |
|---|---|---|---|
| **compact** | 26-28px | 4-6px | R reference (data tables) |
| **comfortable** | 32-36px | 6-10px | A reference (notes, wiki) |
| **spacious** | 44px+ | 12-16px | M reference (marketing), mobile |

### Density tokens

Each reference defines:
```css
--row-height: 28px;      /* R compact */
--row-padding-x: 8px;
--row-padding-y: 4px;
```

A reference overrides these as needed.

### Per-reference defaults

```
Reference A → comfortable (rows 32-36px)
Reference R → compact     (rows 28-32px)
Reference M → spacious    (rows 44-56px, sections 80-120px)
```

### Why density matters

Data-heavy apps (Reticle, Stria) need information density — comfortable rows feel wasteful when you have 50 plans visible. Content-heavy apps (Plot Notes) need breathing room — compact rows feel cramped when reading.

Don't add a "compact mode toggle" — define density at the reference level.

---

## 10. Tone exceptions

Sometimes you need to break the rules. These are the documented exceptions:

### Marketing (M reference)

- ✅ Playfair Display for display headers (NOT in app chrome)
- ✅ Larger type scale (display 48-72px, mega 80-120px)
- ✅ Subtle hero washes (radial gradient backgrounds)
- ✅ Text gradients for marquee headlines
- ✅ Spacious density
- ❌ Still no: particles, scroll animations, magic-ui effects, glassmorphism

### Static graphics (Templates)

Satori has CSS limitations (no Grid, no transforms, no blend modes). These are *forced* by the engine, not chosen.

- ✅ Higher contrast than UI (will be viewed at thumbnail size on social)
- ✅ Larger type (text needs to be readable in feed previews)
- ✅ Stronger brand presence (logo + accent more visible)
- ❌ Still no: flashy effects, photographic backgrounds

### Editorial (if Plot Wiki / long-form ever revives this)

- ✅ Source Serif 4 or Fraunces for body
- ✅ Drop caps allowed (rare)
- ❌ Still no fancy decoration

### When in doubt

**Apply the constitution.** Exceptions are rare. If you're tempted to break a rule, ask first: *does the result look like it came from the Imperial family, or does it look like a different system entirely?* The latter is wrong.

---

## Versioning

This document is versioned alongside the plugin.

- **v0.3.0** (current) — Initial constitution, 11 sections, 4 reference types defined (A/R/M/Templates)

Future amendments should bump the minor version. Major (1.0) reserved for principles validated by 1+ year of production use across 3+ apps.

## License

This document is proprietary. See [LICENSE](LICENSE).
