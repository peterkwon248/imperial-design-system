# Pattern: Command Palette

> **Domain-agnostic reusable pattern**
> **Compatible references**: A, R (universal — any app benefits)
> **Key atoms**: Modal (Radix Dialog), search input, grouped result list, keyboard navigation
> **Dependencies**: `@radix-ui/react-dialog`

The ⌘K palette: a centered modal with fuzzy-searchable list of actions, navigations, and entities. Originated in Linear; now standard in every "professional" tool (Slack, Notion, Vercel, Plot, etc.). Universal entry point for keyboard-first users.

---

## When to use

Always. **Every app built on Imperial should have a command palette.** Specific triggers:

- User types `⌘K` (Mac) or `Ctrl+K` (Win/Linux)
- User clicks the search input in the sidebar
- User invokes via slash `/` from main view (some apps)

Use it for:
1. **Navigation** — jump to any view, document, note, ticket
2. **Actions** — create new, change status, archive, share, settings
3. **Search** — find any entity by name, ID, or content
4. **Mode switching** — toggle theme, density, focus mode, sidebar, etc.

---

## Visual structure

```
                       ┌────────────────────────────────────────┐
                       │  🔍  Search or run a command…    ⌘K    │
                       ├────────────────────────────────────────┤
                       │  RECENT                                │
                       │    ▢ Daily journal              ↗      │
                       │    ▢ Q2 report draft            ↗      │
                       │    ──                                  │
                       │  ACTIONS                               │
                       │    + New note                  N       │
                       │    + New plan                  C       │
                       │    ◐ Toggle theme              ⇧⌘T    │
                       │    ▦ Toggle sidebar            ⌘\\     │
                       │    ──                                  │
                       │  GO TO                                 │
                       │    Notes                       G N     │
                       │    Wiki                        G W     │
                       │    Calendar                    G C     │
                       │    Settings                    G ,     │
                       │  ──                                    │
                       │  ↑↓ navigate     ↵ select     esc close│
                       └────────────────────────────────────────┘
```

Width: 640px (max), 90% mobile.
Max height: 70vh, scroll inside results.
Background: `.bg-popover` with `--shadow-popover`.
Backdrop: dim background (rgba 40-50%).

---

## Composition (using Radix Dialog)

```jsx
import * as Dialog from '@radix-ui/react-dialog';
import { useState, useEffect } from 'react';

export const CommandPalette = ({ items }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  // Global keyboard shortcut
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const filtered = filterItems(items, query);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="imperial-modal-overlay" />
        <Dialog.Content className="imperial-cmd-palette">
          <div className="imperial-cmd-palette__search">
            <SearchIcon size={14} />
            <input
              autoFocus
              value={query}
              onChange={(e) => { setQuery(e.target.value); setActiveIndex(0); }}
              placeholder="Search or run a command…"
            />
            <kbd className="imperial-kbd">⌘K</kbd>
          </div>

          <div className="imperial-cmd-palette__results">
            {filtered.groups.map((group) => (
              <div key={group.name} className="imperial-cmd-group">
                <div className="imperial-cmd-group__head">{group.name}</div>
                {group.items.map((item, i) => (
                  <button
                    key={item.id}
                    className="imperial-cmd-item"
                    data-active={i === activeIndex}
                    onClick={() => { item.action(); setOpen(false); }}
                  >
                    <span className="imperial-cmd-item__icon">{item.icon}</span>
                    <span className="imperial-cmd-item__label">{item.label}</span>
                    {item.shortcut && (
                      <kbd className="imperial-kbd">{item.shortcut}</kbd>
                    )}
                  </button>
                ))}
              </div>
            ))}
          </div>

          <div className="imperial-cmd-palette__footer">
            <span>↑↓ navigate</span>
            <span>↵ select</span>
            <span>esc close</span>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
```

---

## Item categories

The command palette typically groups results into 3-5 categories:

| Group | Sort | Examples |
|---|---|---|
| **Recent** | Most recent first | Last 5 opened entities |
| **Suggestions** | Smart-ranked | AI/heuristic-suggested next actions |
| **Actions** | Alphabetical | New X, Toggle Y, Open Settings |
| **Go to** | Alphabetical or shortcut | Jump to views (Notes, Wiki, Calendar) |
| **[Type]** (Notes, Plans, etc.) | Search-relevance | Entity search results |

When query is empty: show Recent + frequently-used Actions + Go-to.
When query has content: filter all groups by fuzzy match.

---

## Fuzzy search

Use `fuse.js`, `cmdk`, or a custom matcher. Imperial doesn't ship one — use whatever your stack provides. Minimum requirements:

- Case-insensitive
- Match non-contiguous characters (e.g., "plnts" matches "plot notes settings")
- Score by:
  1. Exact substring match (highest)
  2. Word-start match
  3. Acronym match (uppercase letters)
  4. Fuzzy character match (lowest)
- Highlight matched characters in the rendered label

---

## Keyboard navigation

| Key | Action |
|---|---|
| `⌘K` / `Ctrl+K` | Toggle palette |
| `↑` / `↓` | Move highlight |
| `Enter` | Activate highlighted item |
| `Esc` | Close palette |
| `Tab` | (optional) Move to filter/scope chips |
| `⌘1-9` | Jump to numbered group |

Mouse navigation also works — but the palette is keyboard-first.

---

## Styling — must use these tokens

```css
.imperial-cmd-palette {
  width: 640px;
  max-width: 90vw;
  max-height: 70vh;
  background: var(--bg-popover);
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-popover);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  /* Centered via Radix Dialog positioning */
}

.imperial-cmd-palette__search {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--border-subtle);
}
.imperial-cmd-palette__search input {
  flex: 1;
  font-size: 15px;
  background: transparent;
  border: 0;
  outline: 0;
  color: var(--fg);
}
.imperial-cmd-palette__search input::placeholder {
  color: var(--muted-fg);
}

.imperial-cmd-palette__results {
  flex: 1;
  overflow-y: auto;
  padding: 6px;
}

.imperial-cmd-group__head {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--muted-fg);
  padding: 10px 12px 6px;
}

.imperial-cmd-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  border: 0;
  background: transparent;
  color: var(--fg);
  font-size: 14px;
  text-align: left;
  transition: background var(--t-fast);
}
.imperial-cmd-item:hover,
.imperial-cmd-item[data-active="true"] {
  background: var(--hover-bg);
}
.imperial-cmd-item__icon {
  color: var(--muted-fg);
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
}
.imperial-cmd-item__label {
  flex: 1;
}
.imperial-cmd-item .imperial-kbd {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--muted-fg);
  background: var(--bg-elev-1);
  border: 1px solid var(--border-subtle);
  border-radius: 4px;
  padding: 2px 6px;
}

.imperial-cmd-palette__footer {
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  padding: 8px 16px;
  border-top: 1px solid var(--border-subtle);
  font-size: 11.5px;
  color: var(--muted-fg);
  background: var(--bg-elev-1);
}
```

---

## Accessibility (handled by Radix)

Radix Dialog provides:
- Focus trap within palette
- `Esc` to close
- Click outside to close (overlay)
- Restore focus to trigger on close
- `aria-modal`, `role="dialog"`, `aria-labelledby`

You don't need to implement these. Just use `Dialog.Root / Portal / Overlay / Content`.

---

## Variants

### Embedded (not modal)

Inline command palette as a permanent sidebar widget (Notion-style "search anywhere"):

Same composition but rendered without `Dialog.Root`. Width 100% of container instead of 640px.

### Quick-action (chat-like)

A subset showing only **actions**, no navigation/search results. Used in editors:

`/` instead of `⌘K`. Smaller modal (480px). Only "Actions" group.

### Scoped palette

Pre-filter to a single category (e.g., "Switch project"):

Open with `⌘P` instead of `⌘K`. Title bar shows "Switch project" instead of generic search.

---

## Anti-patterns specific to this pattern

❌ **Slow fuzzy match** — block typing → frustration. Index up-front, debounce 50ms.
❌ **More than 5 visible groups** — visual clutter; show 3-4, hide rest under "see more"
❌ **Result list > 200 items** without virtualization — scroll lag
❌ **Modal that's too wide** (> 720px) — feels imprecise; keep 640px standard
❌ **No empty state** — show "Type to search" or recent actions when palette opens
❌ **Custom focus styles overriding Radix** — break a11y; let Radix handle
❌ **Hover state without keyboard equivalent** — keyboard users can't see what's "active"

---

## Token / dependency requirements

```css
--bg-popover, --border, --border-subtle
--shadow-popover
--fg, --muted-fg
--accent
--hover-bg
--radius-sm, --radius-xl
--font-mono
--t-fast
```

```json
"@radix-ui/react-dialog": ">=1.0.0"
```

Optional but recommended:
```json
"cmdk": "^1.0.0"   // pre-built command palette component (alt approach)
```

---

## Real implementations

- Used in `references/data-app/example.html` (R reference search input opens this on focus)
- Future: Plot has ⌘K with Notes / Wiki / actions integrated
- Future: Stria has ⌘K with Tickets / templates / actions

---

## When NOT to use this pattern

- Apps with < 5 distinct actions (just put them in a menu)
- Tooltip-style help systems (use Tooltip, not Modal)
- Mobile-first apps where ⌘K doesn't apply (mobile gets a search button + full-screen search instead)
