# Pattern: Editor with Inspector

> **Domain-agnostic reusable pattern**
> **Compatible references**: A (primary), R (rare — when editing data record with rich fields)
> **Key atoms**: editor area, `.a-detail` panel, metadata sections

A full-height **document editor** with a **right-side metadata inspector**. The dominant pattern in Notion (page + properties), Bear (note + tags/info), Plot Notes, GitHub PR (diff + review state). Used when the primary action is *writing or editing content* and metadata is secondary but always visible.

---

## When to use

When the user's primary action is:
1. Writing / editing prose (notes, wiki, docs)
2. Editing a single record with rich text content
3. Reading long-form with adjacent metadata

Examples:
- **Plot Notes** — note body + tags/links/backlinks panel
- **Wiki page** — markdown body + TOC + infobox
- **Issue editor** — description + assignee/labels/dates panel
- **PR review** — diff + review state + checks panel
- **Email composer** — body + recipient/attachment/scheduling panel
- **CMS article editor** — content + SEO + publish settings panel

---

## Visual structure

```
┌──────────────────────────────────────────────────────────────────────────┐
│  Actbar │  Sidebar     │  Editor (1fr)                  │  Inspector    │
│   72px  │  (240px)     │                                │  (320px)      │
│         │              │  ┌─ Breadcrumb ───────┐        │  Properties   │
│   ●     │  Workspace   │  ├──────────────────────┤      │  ─────────── │
│   ●     │  Notes       │  │ Title                │      │  Status   ●  │
│   ●     │  Wiki        │  │                      │      │  Tags    ⋯   │
│         │              │  │ ## Heading           │      │  Created     │
│   ●     │  Folders     │  │                      │      │              │
│         │  ◆ Project A │  │ Lorem ipsum dolor    │      │  Outline     │
│         │  ◆ Project B │  │ sit amet, consec-    │      │  ─────────── │
│   ⋯     │              │  │ tetur adipiscing     │      │  Heading 1   │
│         │              │  │ elit, sed do eius-   │      │  Heading 2   │
│   ⚙     │              │  │ mod tempor...        │      │              │
│         │              │  │                      │      │  Backlinks   │
│         │              │  │ - List item          │      │  ─────────── │
│         │              │  │ - List item          │      │  ← Note A    │
│         │              │  │                      │      │  ← Note B    │
│         │              │  └──────────────────────┘      │              │
└──────────────────────────────────────────────────────────────────────────┘
```

Editor area gets the most space (1fr). Inspector is narrower (300-360px). Sidebar provides navigation context (current folder, related notes).

---

## Composition (Reference A)

```html
<div class="a-shell" data-actbar="open" data-sidebar="open" data-detail="open">
  <aside class="a-actbar">
    <!-- workspace + spaces (notes, wiki, calendar, ontology) -->
  </aside>

  <aside class="a-sidebar">
    <div class="a-sb-head">...</div>
    <div class="a-sb-scroll">
      <!-- folders, recent notes -->
    </div>
  </aside>

  <main class="a-main">
    <header class="a-editor-head">
      <nav class="a-crumb">
        <span class="a-crumb__item">Workspace</span>
        <span class="a-crumb__sep">/</span>
        <span class="a-crumb__item">Folder</span>
        <span class="a-crumb__sep">/</span>
        <span class="a-crumb__item a-crumb--current">Note title</span>
      </nav>
      <div class="a-editor-head__actions">
        <!-- toggle inspector, share, more -->
      </div>
    </header>

    <div class="a-editor">
      <h1 class="a-editor__title">Note title here</h1>
      <div class="a-editor__body" contenteditable="true">
        <!-- TipTap or other rich text editor mounts here -->
      </div>
    </div>
  </main>

  <aside class="a-detail">
    <div class="a-detail__head">
      <h2>Properties</h2>
      <button class="a-detail__close">×</button>
    </div>
    <div class="a-detail__body">
      <div class="a-detail__section">
        <div class="a-detail__label">About</div>
        <div class="a-detail__row"><span class="key">Status</span><span class="val">…</span></div>
        <div class="a-detail__row"><span class="key">Tags</span><span class="val">…</span></div>
        <div class="a-detail__row"><span class="key">Created</span><span class="val">…</span></div>
      </div>
      <div class="a-detail__section">
        <div class="a-detail__label">Outline</div>
        <!-- nested list of headings, auto-generated -->
      </div>
      <div class="a-detail__section">
        <div class="a-detail__label">Backlinks</div>
        <!-- list of notes that link to this one -->
      </div>
      <div class="a-detail__section">
        <div class="a-detail__label">Outgoing links</div>
        <!-- list of notes this one links to -->
      </div>
    </div>
  </aside>
</div>
```

---

## Editor area specifics

### Type scale

```css
.a-editor__title {
  font-size: 32px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.15;
  margin-bottom: 24px;
}

.a-editor__body {
  font-family: var(--font-sans);  /* or var(--font-serif) for editorial mode */
  font-size: 16px;
  line-height: 1.7;        /* generous for reading */
  letter-spacing: -0.005em;
}

.a-editor__body h2 { font-size: 22px; font-weight: 600; margin: 32px 0 12px; }
.a-editor__body h3 { font-size: 18px; font-weight: 600; margin: 24px 0 8px; }
.a-editor__body p { margin: 0 0 16px; }
.a-editor__body code {
  font-family: var(--font-mono);
  font-size: 14px;
  padding: 1px 6px;
  background: var(--bg-elev-1);
  border-radius: 4px;
}
.a-editor__body pre {
  font-family: var(--font-mono);
  font-size: 14px;
  padding: 16px;
  background: var(--bg-elev-1);
  border: 1px solid var(--border-subtle);
  border-radius: 8px;
  overflow-x: auto;
}
```

### Width constraint

Editor body should be max-width constrained for readability:

```css
.a-editor {
  max-width: 720px;    /* optimal reading line length ~66-75 chars at 16px */
  margin: 0 auto;
  padding: 48px 24px 96px;
}
```

For wider screens, the editor stays centered with the inspector docked to the right. Don't let prose expand to 1200px wide — unreadable.

### Korean content

When content language is KR (or mixed), use Pretendard + line-height 1.7-1.8 (Korean glyphs need more leading):

```css
.a-editor__body[data-lang="ko"],
.a-editor__body[data-lang="mixed"] {
  font-family: var(--font-pretendard);
  line-height: 1.75;
}
```

---

## Inspector composition

Sections in priority order:

1. **About / Properties** — metadata (status, tags, dates, owner)
2. **Outline** — auto-generated TOC from headings
3. **Backlinks** — what links here
4. **Outgoing links** — what this links to
5. **Related** — semantic / co-occurrence suggestions
6. **History** — version snapshots / changes (optional)

Each section is **collapsible**. Default state: About + Outline expanded, others collapsed.

### Property editing

Inline editing where possible:

```html
<div class="a-detail__row">
  <span class="key">Status</span>
  <span class="val a-property-editable" tabindex="0">
    <!-- click → dropdown of options -->
    <span class="a-status-pill" style="...">Active</span>
  </span>
</div>
```

Press `e` (or click) to enter edit mode. `Enter` to commit, `Esc` to cancel.

---

## Editor toolkit (recommended: TipTap)

The editor body is a rich text editor. Recommendation: **TipTap v3** (Plot v2 architecture decision).

Required extensions:
- Document, Paragraph, Text, Heading
- Bold, Italic, Code, Strike
- BulletList, OrderedList, ListItem, TaskList, TaskItem
- Blockquote, CodeBlock
- Link, Image
- Slash command (`/`) menu — extension
- Internal link (`[[…]]`) — extension for wiki-style cross-linking

For Plot specifically: also Callout block (custom), Plot inline references, Plot embed.

---

## Variants

### Distraction-free / focus mode

Hide actbar + sidebar + inspector. Editor takes full width (max 720px centered):

```css
.a-shell[data-focus="true"] {
  grid-template-columns: 0 0 1fr 0;
}
.a-shell[data-focus="true"] > aside { display: none; }
```

Trigger: `⌘.` shortcut. Click anywhere outside editor to exit.

### Reading mode (read-only)

Editor body `contenteditable="false"`. Subtle visual cue: serif body font, no cursor.

```css
.a-editor[data-mode="read"] .a-editor__body {
  font-family: var(--font-serif);  /* Source Serif 4 */
  line-height: 1.75;
  cursor: default;
}
```

### Split editor (wiki edit + preview)

For wiki pages with explicit markdown editing:

```
[ markdown source ] | [ rendered preview ]
```

Two columns instead of one editor. Inspector becomes optional / hidden.

---

## Tokens used

```css
--bg, --bg-elev-1, --fg, --muted-fg
--border, --border-subtle
--font-sans, --font-pretendard, --font-mono, --font-serif
--accent, --accent-soft
--shadow-sm (subtle borders on code/quote blocks)
--t-fast (hover states)
```

---

## Anti-patterns specific to this pattern

❌ **Editor wider than 720px** — reading prose at 1200px wide is broken (use 65-75 char measure)
❌ **Inspector wider than editor** — inverts visual hierarchy; inspector is secondary
❌ **Auto-scrolling inspector** when editor scrolls — disorienting
❌ **Saving on every keystroke** without feedback — show subtle "saved 2s ago" indicator
❌ **Heavy chrome around editor** — editor area should feel like a sheet of paper, not a form field
❌ **More than 1 toolbar** above editor — Notion-style slash-command beats persistent toolbar
❌ **Inspector items that match list items** in chrome — inspector content is metadata, not navigation

---

## Real implementations

- Future: `recipes/applications/plot-notes.md` — Plot's daily/journal/note editor
- Future: `recipes/applications/plot-wiki.md` — Wiki page (with infobox in inspector)

---

## When NOT to use this pattern

- Browsing many items → use `grouped-list-with-detail` instead
- Real-time data inspection → use `dashboard-widgets` instead
- Quick capture / inbox → use a smaller modal or compose surface, not full editor
- Form filling (structured data entry) → use a form layout, not rich editor
