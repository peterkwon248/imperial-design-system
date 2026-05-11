---
description: Review existing UI code or mockup against the Imperial Design System rules. Identifies token violations, anti-pattern usage, naming convention breaks, missing foundation imports, and accessibility issues. Outputs structured review with severity levels and specific fixes.
allowed-tools: Read, Glob, Grep, Bash
---

# /design-review

Audit existing UI code against the Imperial Design System catalog.

## Argument

The user may specify a file path or directory. If not given, ask which file(s) to review.

## Workflow

1. **Read target file(s)**.
2. **Load rules** from `skills/design-mockup/SKILL.md` and the foundation index.
3. **Run checks** in this order:

### Check 1 — Foundation usage

- Hand-drawn SVG icons that should be foundation imports → flag with `foundation/icons/[set].jsx` suggestion
- Hardcoded colors (`#fff`, `rgb(...)`, named colors) → flag with token suggestion (`var(--bg)` etc.)
- `rgba()` for theme-aware colors → flag with `color-mix(in srgb, var(--token) X%, transparent)` suggestion
- Inline shadows → flag with `var(--shadow-*)` suggestion
- Component reimplementations (custom Modal, Button, Tabs) → flag with `imperial-ui.jsx` import suggestion

### Check 2 — Naming convention

- Class names without proper prefix → flag layer mismatch
  - Foundation primitives → no prefix
  - Reference A → `.a-*`
  - Reference R → `.r-*`
  - Recipe atoms → product prefix (e.g., `.plot-*`, `.reticle-*`)
- Mixed `.a-*` and `.r-*` in same file → flag as architectural inconsistency

### Check 3 — Typography

- Wrong font for context:
  - Geist for English UI ✓
  - Pretendard for Korean content ✓
  - Geist Mono / JetBrains Mono for numbers/code/kbd ✓
  - Fraunces italic in app chrome → flag (editorial only)
- Missing `font-variant-numeric: tabular-nums` on number columns → flag

### Check 4 — Anti-patterns

- "Compact mode" toggle without density tokens → flag
- Korean text with Latin line-height (1.45 instead of 1.5) → flag
- New CSS dependencies (shadcn, lucide, framer-motion) → flag as foundation replacement violation

### Check 5 — Light/dark parity

- Tokens used: ✓
- Hardcoded `#fff`/`#000`: flag
- `color-mix` usage: ✓
- Missing `.dark` overrides for any custom token: flag

### Check 6 — Accessibility

- Missing `aria-label` on icon-only buttons
- Color contrast (use AccessLint if available; otherwise flag visually low-contrast pairs)
- Missing `kbd` keyboard hints on shortcut-driven actions

## Output format

```
# Design Review — [file path]

## Verdict
✅ Passes / ⚠️ Needs minor fixes / 🔴 Major rework needed

## Critical (must fix)
1. **[Issue]**: Line X
   - Current: `[code]`
   - Should be: `[fix]`
   - Rationale: [1-line explanation referencing rule]
2. ...

## Important (should fix)
[same format]

## Minor (nice to fix)
[same format]

## Patterns done well
- ✓ Uses `var(--accent)` consistently
- ✓ `.r-shell` BEM convention followed
- ...

## Summary
- Critical: N
- Important: N
- Minor: N
- Lines reviewed: N

## Suggested next action
- [ ] Apply critical fixes (use `/handoff` to package fixes for Claude Code)
- [ ] Discuss design intent (if ambiguous)
- [ ] Re-run review after fixes
```

## Constraints

- Be **specific**: line numbers, exact code, exact replacement
- Be **kind**: positive reinforcement matters
- **Never** invent rules that aren't in SKILL.md — only enforce documented rules
- If a "violation" is actually a legitimate variation, mark it as **discussion** rather than violation
