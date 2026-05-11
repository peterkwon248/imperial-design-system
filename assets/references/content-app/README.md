# Reference A — content-app

**Plot v3 Direction A**: Linear × Obsidian hybrid. Precision + connectivity. Information-dense, but breathing.

## When to use

Use Reference A for:
- Note-taking, writing, journaling
- Wiki, hierarchical documents
- Long-form reading
- Calendar (with calendar-specific recipe)
- Ontology / graph views
- Library, file browsing
- Anything where **text is the primary content**

## Shell architecture

```
.a-shell (CSS Grid)
├── .a-actbar      72px    activity bar (workspace + spaces with label)
├── .a-sidebar    240px    context-aware navigation
├── main          1fr      content area
└── .a-detail    320px    right-side inspector (toggleable)
```

The four columns are CSS variables — collapse by setting width to 0:
```css
.a-shell[data-actbar="collapsed"]   { --a-actbar-w: 0px; }
.a-shell[data-sidebar="collapsed"]  { --a-sidebar-w: 0px; }
.a-shell[data-detail="closed"]      { --a-detail-w: 0px; }
```

## Naming

All classes use `.a-*` BEM prefix:

- `.a-shell`, `.a-actbar`, `.a-sidebar`, `.a-detail`, `.a-main`
- `.a-ab` (activity bar button), `.a-ab__label`, `.a-ab--space[data-active]`
- `.a-brand__mark`
- `.a-sb-head`, `.a-sb-title`, `.a-sb-actions`, `.a-sb-link`, `.a-sb-link__count`, `.a-sb-link__dot`
- `.a-sb-section`, `.a-sb-section__head`, `.a-sb-section__hint`
- `.a-sb-search`, `.a-kbd`, `.a-icb` (icon button)
- `.a-detail__head`, `.a-detail__body`, `.a-detail__group`, `.a-detail__row`, `.a-detail__stats`
- `.a-popover`, `.a-popover__item`, `.a-popover__divider`, `.a-popover__section`
- `.a-crumb`, `.a-crumb__sep`, `.a-crumb--current`

## Density

Comfortable by default. Row heights 32-36px. Padding 8-12px.

Compare to R (data-app) at 28-32px — A breathes more because long-form text reads better with more space.

## Spaces concept

Direction A defines an "Activity bar" with named spaces, each with its own color token:

| Space | Token | Use |
|---|---|---|
| Home | `--space-home` (#5E6AD2) | Dashboard |
| Notes | `--space-notes` (#5E6AD2) | Default notes |
| Wiki | `--space-wiki` (#4F46E5) | Wiki pages |
| Calendar | `--space-calendar` (#DC6803) | Date-indexed |
| Ontology | `--space-ontology` (#0E9384) | Graph view |
| Library | `--space-library` (#B54708) | File/import |
| Books | `--space-books` (#4E5BA6) | Reading mode |

When a space is active, its color tints the activity bar button via `color-mix`.

## Files

| File | Purpose | Lines |
|---|---|---|
| `shell.css` | Main `.a-*` class definitions | ~1018 |
| `graph.css` | Graph view styles | ~509 |
| `tokens.css` | A's spacing/motion/space-color tokens (overrides foundation) | ~98 |
| `notes-table.jsx` | Linear-style grouped notes table | ~440 |
| `browse-mode.jsx` | 4-column split (Notes/Preview/Detail) | ~700+ |
| `graph-view.jsx` | Ontology graph (D3-style nodes + edges) | ~530 |

## Existing surfaces (built)

- ✅ **Notes Table** (`notes-table.jsx`) — grouped rows, status pills, tags, word counts, links/backlinks. Right inspector with About/Stats/Excerpt.
- ✅ **Browse mode** (`browse-mode.jsx`) — Notes list + Preview pane + Detail pane (4-column).
- ✅ **Graph view** (`graph-view.jsx`) — Force-directed ontology graph with hover/click.

## Surfaces needing build (recipe scope)

These should be built per-recipe (e.g., `plot-notes`, `plot-home`):

- Note editor / Wiki page (rich text editor inside A shell)
- Calendar (month / week / day grids)
- Home dashboard (widget composition: Quick Capture, Today Focus, Recent Activity, Review Queue, Statistics)
- Timeline view (date-indexed events)
- Library / file browser
- Settings (A pattern)
- Quick Capture modal
- Command Palette (⌘K) — possibly extract to foundation primitive

## How to compose

Minimal A surface skeleton:

```html
<div class="plot-app a-shell" data-actbar="open" data-sidebar="open" data-detail="open">
  <!-- Activity bar (workspace switcher) -->
  <aside class="a-actbar">
    <div class="a-brand__mark">P</div>
    <button class="a-ab a-ab--space" data-active="true" data-c="notes">
      <FileText size={17} />
      <span class="a-ab__label">Notes</span>
    </button>
    <!-- ...more spaces -->
  </aside>

  <!-- Sidebar (context-aware) -->
  <aside class="a-sidebar">
    <div class="a-sb-head">
      <div class="a-sb-title">Notes</div>
    </div>
    <div class="a-sb-search">
      <Search size={13} />
      <input placeholder="Find a note…" />
      <kbd class="a-kbd">⌘K</kbd>
    </div>
    <div class="a-sb-scroll">
      <!-- a-sb-section blocks -->
    </div>
  </aside>

  <!-- Main content -->
  <main>
    <!-- Recipe-specific composition here -->
  </main>

  <!-- Detail (inspector) -->
  <aside class="a-detail">
    <!-- a-detail__head, a-detail__body -->
  </aside>
</div>
```

## Recipe extension points

When writing a recipe that uses A, you typically:
1. Choose which **spaces** appear in `.a-actbar`
2. Define sidebar sections appropriate to the domain
3. Compose the main area with foundation primitives + recipe-specific atoms
4. Add detail panel rows appropriate to the data

## Source

Direction A was extracted from the user's Imperial Icon Kit (`plot-v3-a-*.jsx/css`). Originally designed as one of four directions (A/CA/CB/CC); only A is in this catalog because the other three were retired.
