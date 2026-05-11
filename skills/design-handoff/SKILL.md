---
name: design-handoff
description: Use this skill when the user wants to convert a finished UI mockup into a precise implementation task for Claude Code (or another coding agent). Triggers on "generate handoff doc", "prepare Claude Code task for this mockup", "make this handoff", "split this mockup into implementation tasks", or whenever a mockup file path is mentioned alongside intent to implement. The skill scans the mockup for reused vs new components, infers data model, lists behaviors, and writes a structured markdown handoff document with acceptance criteria.
allowed-tools: Read, Write, Glob, Grep
---

# Design Handoff Generator

Transform a UI mockup into a precise, implementable task.

## Why this exists

A mockup answers **what it looks like**. A handoff answers **how to build it**:
- Which existing assets to import (don't reinvent)
- Which atoms are new (need creation, with full spec)
- What data model is required
- What interactions must work
- What "done" looks like (testable criteria)

Without a handoff, Claude Code receives ambiguous prompts and produces partial implementations.

## Step 1 — Read the mockup

Read the mockup file. If multiple files (HTML + CSS + JSX), read all.

Detect format:
- **HTML mockup** — single file, inline CSS, sample data
- **JSX mockup** — React component, possibly with TypeScript types
- **Markdown spec** — text description with structural diagrams

## Step 2 — Identify reused assets (Reuse Map)

Scan for:

| Pattern | Source | List as |
|---|---|---|
| `<StatusInProgress />`, `<PriorityHigh />`, etc. | `foundation/icons/linear.jsx` | "Linear icons: ..." |
| `<Brain />`, `<Sparkles />`, `<Home />` | `foundation/icons/general.jsx` | "General icons: ..." |
| `<PlotNote />`, `<PlotCallout />` | `foundation/icons/plot.jsx` | "Plot icons: ..." |
| `<Modal>`, `<Tabs>`, `<Button>` | `foundation/primitives/imperial-ui.jsx` | "Primitives: ..." |
| `.a-shell`, `.a-sidebar`, `.a-sb-link`, `.a-detail` | `references/content-app/shell.css` | "A shell classes: ..." |
| `.r-shell`, `.r-row`, `.r-cell--*` | `references/data-app/shell.css` | "R shell classes: ..." |
| `.r-gauge`, `.r-strategy-badge`, `.r-return-pill`, `.r-status-pill`, `.r-progress` | `references/data-app/atoms.css` | "R atoms: ..." |
| `--accent`, `--success`, `--destructive`, `--muted`, etc. | `foundation/tokens.css` | "Tokens used (not exhaustive): ..." |

Save as the **Reuse Map** section.

## Step 3 — Identify new components

Anything in the mockup NOT covered by step 2 is new. For each:

```
- ComponentName (.product-prefix-name)
  Purpose: [1 sentence — what it does for the user]
  Props/inputs: 
    - prop1: type
    - prop2: type
  Behavior:
    - On hover: ...
    - On click: ...
  Tokens used: --token1, --token2
  Approximate dimensions: WxH px
```

Naming follows the product prefix convention from SKILL.md (e.g., `.plot-callout`, `.reticle-gauge`).

## Step 4 — Infer data model

Walk the mockup. What dynamic data is rendered? Reverse-engineer the shape:

```typescript
type [DomainEntity] = {
  id: string;
  // ...inferred from what's shown
};
```

Include:
- Required vs optional fields
- Enums for fixed-value fields (e.g., status: 'active' | 'closed')
- Relationships (foreign keys, joins)

If the mockup is for a list view, define both the **item** and the **collection** structure.

## Step 5 — Specify state

Distinguish UI state from persisted state:

**UI state** (component-local, useState):
- selectedRow: string | null
- searchQuery: string
- detailPanelOpen: boolean
- ...

**Persisted state** (backend / IndexedDB / file):
- Items collection
- User preferences
- ...

If the mockup implies API contracts, list:
- GET / POST / PATCH endpoints
- Request/response shapes
- Optimistic update strategy (if any)

## Step 6 — List behaviors

Table format — one row per interactive element:

| Selector / Element | Trigger | Action | Result |
|---|---|---|---|
| `.r-row` | click | setSelectedId(id) | row highlights, detail panel updates |
| `.r-icb[title="New"]` | click | open new-plan modal | Modal opens with focused title field |
| `⌘K` keypress | global | open command palette | Palette modal, search input focused |
| ... | ... | ... | ... |

Include keyboard shortcuts.

## Step 7 — Write acceptance criteria

Specific, testable conditions:

```
- [ ] All foundation icons imported from `foundation/icons/`, no inline SVG
- [ ] All colors via `var(--*)` or `color-mix(in srgb, var(--*) X%, transparent)`
- [ ] `.r-shell` 4-column grid renders correctly at 1200px+ viewport
- [ ] Detail panel collapses gracefully below 1024px
- [ ] Light and dark themes both render without contrast violations (WCAG AA)
- [ ] Keyboard: `⌘K`, `C`, `↑/↓`, `Enter`, `⌘\\` all work
- [ ] Status pills show correct color per `--status-*` token
- [ ] All numeric columns use `font-variant-numeric: tabular-nums`
- [ ] Hover states are subtle (max `rgba(255,255,255,0.04)` opacity)
- [ ] Row height stays in 28-36px band
- [ ] [domain-specific]: ...
```

## Step 8 — Output the handoff document

Save as `<mockup-basename>.handoff.md` next to the mockup. Full structure:

```markdown
# Handoff: [Mockup Name]

**Source mockup**: [path]
**Reference**: A (content-app) | R (data-app) | A + R atoms
**Recipe**: [path to recipe, or "TBD — needs recipe authoring"]
**Estimated complexity**: small (< 4h) | medium (4-12h) | large (12h+)
**Created**: [date]

---

## What to build

[2-3 paragraph summary: what surface, what it does, why it matters]

---

## Reuse map

### Foundation
- Icons: [list with set names]
- Primitives: [list]
- Tokens used (key): [list]

### References
- Shell: [A or R, which classes]
- Atoms: [list]

---

## New components to build

[Per-component spec from Step 3]

---

## Data model

[TypeScript types from Step 4]

---

## State

### UI state
[from Step 5]

### Persisted state
[from Step 5]

### API contracts (if any)
[endpoints + shapes]

---

## Behaviors

[Behavior table from Step 6]

---

## Acceptance criteria

[Checklist from Step 7]

---

## Implementation order

Suggested phases (each phase ends in a working state):

1. **Foundation imports** — tokens, icons, primitives. Confirm no console errors.
2. **Shell skeleton** — reference shell with empty content. Verify grid + responsive.
3. **Static content** — render with mock data. Compare to mockup pixel by pixel.
4. **New atoms** — implement and unit-style verify each.
5. **State + interactions** — wire up handlers, keyboard shortcuts.
6. **Polish** — transitions, hover states, edge cases (empty/loading/error).
7. **Theme parity** — verify light + dark.
8. **Accessibility** — aria-labels, keyboard nav, contrast.

---

## Claude Code invocation

```bash
cd <project-dir>
claude-code "Implement [mockup-name] following handoff at <handoff-path>. \
Plugin assets at ~/.claude/plugins/imperial-design-system/. \
Apply implementation order from the handoff document."
```

---

## Open questions for design

[Anything unclear in the mockup that engineering will need answers on, e.g., "What happens when both Bull and Bear scenarios are at the same price?"]
```

## Step 9 — Print summary

After writing the handoff file, print to the user:

```
✓ Handoff: <relative path>
✓ Reuse: N foundation icons, M primitives, K reference classes
✓ New: N components specified
✓ Complexity: small | medium | large

Next:
cd <project-dir>
claude-code "..."  ← (copy/paste ready)
```

## Constraints

- **Be specific** about reused assets. If the mockup has `<StatusInProgress>`, list it explicitly — don't just say "Linear status icons".
- **Be honest** about complexity. If the new components are gnarly, say "large", not "medium".
- **Flag ambiguities**. Anything you had to guess about — put it in "Open questions for design", not silently decide.
- **Never** specify implementation details Claude Code doesn't need (e.g., "use a useReducer hook" — let the implementer decide unless there's a specific reason).
