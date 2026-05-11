# Foundation

The single source of truth. All references and recipes import from here.

## Contents

### `tokens.css` — design tokens

LCH-aware color tokens, source: Plot DS (peterkwon248/linear-note-plot).

**Surfaces**: `--background`, `--foreground`, `--card`, `--popover`, `--muted`
**Hierarchy**: `--primary`, `--secondary`, `--muted-foreground`
**Accent**: `--accent` (Linear indigo #5e6ad2 light / #6366f1 dark)
**Semantic**: `--success`, `--destructive`, `--warning`, `--info`, `--priority-medium`
**Semantic icons**: `--icon-todo`, `--icon-progress`, `--icon-done`, `--icon-priority-urgent` (etc.)
**Borders**: `--border`, `--border-subtle`, `--input`
**Sidebar**: `--sidebar-bg`, `--sidebar-fg`, `--sidebar-icon`, `--sidebar-active`
**Interactions**: `--hover-bg`, `--active-bg`, `--toolbar-active`
**Motion**: `--transition-fast` (120ms), `--transition-default` (160ms), `--transition-slow` (200ms)
**Shadows**: `--shadow-xs/sm/md/lg/popover`
**Type tokens**: `--font-sans` (Geist), `--font-mono` (Geist Mono), `--font-serif` (Merriweather), `--font-display` (Playfair Display)
**Type scale**: `--text-2xs` (11), `--text-xs` (12), `--text-note` (13), `--text-sm` (14), `--text-ui` (15), `--text-base` (16), `--text-title` (28)

Light theme is default. Dark via `.dark` or `[data-theme="dark"]`.

### `icons/` — 5 icon sets, 371 components total

| File | Count | Style | Use when |
|---|---|---|---|
| `general.jsx` | 172 | line, 24×24, 2px stroke | navigation, generic UI (Home, Search, Edit, etc.) |
| `linear.jsx` | 71 | line + filled variants | status/priority/relations (Linear-faithful) |
| `plot.jsx` | 42 | line, Plot brand | content blocks (PlotNote, PlotCallout, PlotDivider) |
| `flowbase.jsx` | 43 | line, alt tone | alternative visual style |
| `keystone.jsx` | 43 | line, alt tone | alternative visual style |

**Linear-style status icons** (in `linear.jsx`):
- `StatusBacklog`, `StatusTodo`, `StatusInProgress`, `StatusInReview`, `StatusDone`, `StatusCanceled`, `StatusDuplicate`
- Plus `*Filled` variants for each
- `StatusTypeTriage`, `StatusTypeUnstarted`, `StatusTypeStarted`, `StatusTypeCompleted`, `StatusTypeCanceled`

**Priority icons** (in `linear.jsx`):
- `PriorityNone`, `PriorityUrgent`, `PriorityHigh`, `PriorityMedium`, `PriorityLow`

**Relation icons** (in `linear.jsx`):
- `RelationBlocks`, `RelationBlockedBy`, `RelationDuplicate`, `RelationDuplicateOf`, `RelationRelated`

### `primitives/imperial-ui.jsx` — 197 UI components

Categories:
- **Layout**: Stack, Grid, Container, Spacer, Divider
- **Inputs**: TextField, Select, Toggle, Checkbox, Radio, Slider, Switch
- **Feedback**: Toast, Banner, Alert, Modal, Dialog, Snackbar
- **Navigation**: Tabs, Breadcrumb, CommandPalette, Menu, Dropdown
- **Data display**: DataTable, Card, Avatar, Badge, Chip, Tooltip, Popover
- **Overlays**: Popover, Tooltip, Dialog, Drawer

See `imperial-ui.jsx` directly for the complete API of each component.

### `primitives/imperial-ui.css` — styles for primitives

## Usage from references / recipes

```jsx
// Import icon (from any icon set)
import { StatusInProgress, PriorityHigh } from "../foundation/icons/linear.jsx";

// Use token in CSS (never hardcode)
.some-element {
  background: var(--bg);
  color: var(--foreground);
  /* Theme-aware mixing: */
  border: 1px solid color-mix(in srgb, var(--accent) 24%, transparent);
}

// Use primitive component
<Modal title="Edit plan">
  <TextField label="Plan name" />
</Modal>
```

## Search before adding

Before writing any new icon, color, or component:

```bash
# Icon search
grep -rE "^const [A-Z][A-Za-z]*" assets/foundation/icons/

# Token search
grep -E "^  --" assets/foundation/tokens.css

# Primitive search
grep -E "^const [A-Z]" assets/foundation/primitives/imperial-ui.jsx
```

If it doesn't exist *and* no existing primitive can be composed → only then propose adding to foundation (and document the rationale).
