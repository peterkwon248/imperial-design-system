# Pattern: Grouped List with Detail

> **Domain-agnostic reusable pattern**
> **Compatible references**: A (notes, wiki), R (trades, tickets), M (rare — for filtered marketing lists)
> **Key atoms**: `.a-sidebar` or `.r-sidebar`, `.a-detail` or `.r-detail`, group headers

A list grouped by category (status / project / tag / date), with a **right-side detail panel** that updates when a row is selected. The dominant pattern in Linear, Things, Notion, Plot Notes, Reticle Plans, Stria Tickets.

---

## When to use

When the user needs to:
1. See many items at once, grouped logically
2. Click one to inspect / edit without losing context of the list
3. Navigate quickly between siblings (arrow keys)
4. Optionally filter / sort the visible items

Examples:
- Notes grouped by folder → click to read
- Tickets grouped by status → click to view conversation
- Trades grouped by strategy → click to inspect
- Issues grouped by priority → click to edit
- Calendar events grouped by day → click to expand
- Search results grouped by source → click to open

---

## Visual structure

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Actbar │  Sidebar (220-240px)  │  List (1fr)            │  Detail     │
│   44px  │                       │                        │  (300-320)  │
│         │  Workspace            │ ─ Group: In Progress   │ Item title  │
│   ●     │  All items     124    │   PLN-001  Title   2h  │ ─────────── │
│   ●     │  Active         32    │   PLN-002  Title   5h  │ About       │
│   ●     │                       │                        │ Status   ●  │
│   ●     │  Status               │ ─ Group: Backlog       │ Created   …  │
│         │  ☐ Active        32   │   PLN-003  Title   1d  │             │
│   ⋯     │  ◐ Planning      12   │   PLN-004  Title   2d  │ Content     │
│         │                       │                        │ ─────────── │
│   ⚙     │  Project              │ ─ Group: Done          │ Lorem ipsum │
│         │  ● Project A          │   PLN-005  Title   1w  │ ...         │
└─────────────────────────────────────────────────────────────────────────┘
```

Three columns of dynamic width:
- Sidebar: navigation (categories, filters, projects)
- List: grouped items (the main work surface)
- Detail: inspector for the selected item (toggleable, collapsible)

---

## Composition (Reference R variant)

```html
<div class="r-shell" data-actbar="open" data-sidebar="open" data-detail="open">
  <aside class="r-actbar">...</aside>

  <aside class="r-sidebar">
    <div class="r-sb-head">
      <div class="r-sb-title">Items</div>
    </div>
    <div class="r-sb-search">
      <input placeholder="Find an item…" />
    </div>
    <div class="r-sb-scroll">
      <div class="r-sb-section">
        <div class="r-sb-section__head">Workspace</div>
        <button class="r-sb-link" data-active="true">All items</button>
        <button class="r-sb-link">Active</button>
        <button class="r-sb-link">Closed</button>
      </div>
      <div class="r-sb-section">
        <div class="r-sb-section__head">By project</div>
        <!-- ... -->
      </div>
    </div>
  </aside>

  <main class="r-main">
    <div class="r-main-head">
      <h1>Items</h1>
      <span class="r-main-head__meta">124 items · 32 active</span>
    </div>
    <div class="r-toolbar">
      <!-- filter chips, sort -->
    </div>
    <div class="r-list">
      <div class="r-group">
        <div class="r-group__head">
          <!-- status icon -->
          <span>In Progress</span>
          <span class="r-group__count">8</span>
        </div>
        <div class="r-row" data-selected="false">
          <!-- cells -->
        </div>
        <div class="r-row" data-selected="true">  <!-- selected gets accent strip + bg -->
          <!-- cells -->
        </div>
      </div>
      <!-- More groups -->
    </div>
  </main>

  <aside class="r-detail">
    <div class="r-detail__head">
      <h2>Selected item title</h2>
      <button class="r-detail__close">×</button>
    </div>
    <div class="r-detail__body">
      <div class="r-detail__section">
        <div class="r-detail__label">About</div>
        <div class="r-detail__row"><span class="key">ID</span><span class="val">…</span></div>
        <!-- ... -->
      </div>
    </div>
  </aside>
</div>
```

For Reference A, swap `.r-*` for `.a-*`. Same structure, different density.

---

## Grouping strategies

Pick ONE primary grouping axis (don't combine multiple group-bys in one view):

| Grouping | When | Group header content |
|---|---|---|
| **Status** | Workflow-driven items (Reticle plans, Stria tickets, Linear issues) | Status icon + label + count |
| **Priority** | Prioritized work (P0/P1/P2 issues) | Priority icon + label + count |
| **Project / Folder** | Hierarchical content (Plot notes, files, books) | Project color dot + name + count |
| **Date** | Time-indexed (calendar events, journal entries) | Date label (Today / Yesterday / Last week) + count |
| **Tag / Label** | Cross-cutting categorization | Tag chip + count |
| **Source** | Multi-source aggregation (Inbox from multiple channels) | Source icon + name + count |
| **None (flat)** | When count is small (< 20 items) | Skip groups; show flat list |

---

## Group header pattern

```html
<div class="r-group">
  <div class="r-group__head">
    <!-- 12-13px status / category icon -->
    <svg width="12" height="12" viewBox="0 0 24 24" ...>...</svg>
    <span>Group Name</span>
    <span class="r-group__count">N</span>  <!-- mono, muted -->
    <button class="r-group__add">+</button>  <!-- hover-revealed -->
  </div>
  <!-- rows -->
</div>
```

Group header is **not selectable** — it's a label, not an action. Collapse/expand on click optional (track in UI state, not URL).

---

## Selection + detail panel sync

When a row is clicked:
1. `data-selected="true"` on the clicked row (and `false` on previously selected)
2. Detail panel content updates to reflect selected item
3. URL updates with `?id=...` (optional — for deep linking)
4. Detail panel stays in same scroll position (don't reset)

Keyboard:
- `↑` / `↓` — move selection within group, jump to first of next/prev group
- `Enter` — open in fullscreen / editor
- `⌘\\` — toggle detail panel
- `Esc` — clear selection (close detail)

---

## Detail panel composition

```
.r-detail (or .a-detail)
├── .r-detail__head
│   ├── status indicator
│   ├── title
│   └── close button
└── .r-detail__body
    ├── .r-detail__section
    │   ├── .r-detail__label   "About"
    │   └── .r-detail__row     (key / value pairs)
    ├── .r-detail__section
    │   ├── .r-detail__label   "Performance" / "Metadata" / "Content"
    │   └── .r-detail__stats   (2-col grid of stat cards)
    └── ...
```

Sections inside detail panel are **vertically stacked**, each with a small label header.

Standard sections to include:
1. **About** — ID, type, status, owner, created/updated
2. **Domain-specific** — performance / scenarios / SLA / progress / etc.
3. **Content** — main body (excerpt, description, conversation)
4. **Related** — linked items, references

---

## Variants

### Three-column without sidebar (browse mode)

Drop the sidebar; expand list. Used for filtered/searched results:

```
[actbar] [ list (1fr) ] [ detail (320px) ]
```

`data-sidebar="collapsed"` on `.r-shell`.

### Single-column list (no detail)

Detail panel opens as a modal/sheet instead of inline:

```
[actbar] [ sidebar ] [ list (1fr) ]
                       click row → open Modal
```

`data-detail="closed"` on `.r-shell`.

### Mobile-only stack

On `< 768px`, sidebar hidden, detail becomes full-screen sheet:

```css
@media (max-width: 768px) {
  .r-shell { grid-template-columns: 44px 1fr; }
  .r-sidebar { display: none; }
  .r-detail { position: fixed; inset: 0; z-index: 100; }
}
```

---

## Tokens used

```css
/* Reference shell + atoms */
--bg, --bg-elev-1, --fg, --muted-fg, --whisper-fg
--border, --border-subtle, --hover-bg
--accent, --accent-soft
--sidebar-bg, --sidebar-fg, --sidebar-icon, --sidebar-active

/* Status / category (recipe-defined) */
--status-* (depends on product)

/* Type + motion */
--font-sans, --font-mono
--t-fast, --t-mid
```

---

## Anti-patterns specific to this pattern

❌ **Two grouping dimensions** in one list (e.g., grouped by status AND by project simultaneously) — pick one; offer alt as filter
❌ **Selectable group headers** — confusing; group is metadata, not an item
❌ **Detail panel that scrolls list to bottom** when item is selected — feels broken; keep list scroll position
❌ **Auto-open detail panel** on hover — annoying; require click
❌ **Detail panel with > 6 sections** — bloated; move to fullscreen editor when content is that rich
❌ **Different row heights within one group** — kills scannability; keep uniform
❌ **No empty state for groups** — show "No items in [Group]" when count is 0 but group still shown for context

---

## Real implementations

- `recipes/applications/reticle-trades.md` — Reticle trade plans (R, grouped by status)
- Future: `applications/plot-notes.md` (A, grouped by folder), `applications/stria-tickets.md` (R, grouped by SLA)

---

## When NOT to use this pattern

- Single-document editing (note editor, document focus) → use `editor-with-inspector` instead
- Real-time dashboard with charts → use `dashboard-widgets` instead
- Marketing / landing pages → use M reference (this is an app pattern)
- Linear timeline of events → consider timeline pattern (coming v0.4)
