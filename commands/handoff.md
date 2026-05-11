---
description: Generate a structured handoff document for Claude Code (or another agent) to implement a completed mockup. Maps reused assets, lists new components, specifies behavior and acceptance criteria. Used after a mockup is approved.
allowed-tools: Read, Write, Glob, Grep
---

# /handoff

Transform an approved mockup into a precise Claude Code implementation task.

## Argument

The user may specify the mockup file path. If not given, ask which mockup to hand off.

## Workflow

1. **Invoke the `design-handoff` skill** (in `skills/design-handoff/SKILL.md`).
2. The skill reads the mockup, scans for reused vs new components, infers data model, lists behaviors, and writes acceptance criteria.
3. The handoff doc is saved as `<mockup-name>.handoff.md` next to the mockup.
4. **Print** at the end:
   - File path of handoff
   - A ready-to-paste Claude Code invocation:
   ```
   cd <project-dir>
   claude-code "Implement <mockup-name> following the handoff at <path>. \
   Plugin assets are at ~/.claude/plugins/imperial-design-system/."
   ```

## When this is right

Use this **after** a mockup is approved. The handoff is the bridge between *design decisions* and *engineering work*. Without it, Claude Code receives a fuzzy "make this work" prompt.

## When to NOT use this

- If the mockup is still being iterated → finish design first
- If the task is a small CSS tweak → just describe inline
- If the file is already a working implementation (not a mockup) → use `/design-review` instead

## Example

User: `/handoff /mnt/user-data/outputs/plot-notes-mockup.html`

Claude:
1. Reads mockup
2. Detects: A reference shell (`.a-shell`), foundation icons (StatusInProgress, Brain, Sparkles), no new atoms needed
3. Writes `plot-notes-mockup.handoff.md`
4. Prints:
   ```
   ✓ Handoff saved: plot-notes-mockup.handoff.md
   
   Run:
   cd ~/projects/plot
   claude-code "Implement plot-notes-mockup following handoff at /mnt/user-data/outputs/plot-notes-mockup.handoff.md. Plugin at ~/.claude/plugins/imperial-design-system/."
   ```
