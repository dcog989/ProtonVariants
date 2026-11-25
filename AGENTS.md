# AGENTS.md

## Project Specifics

- Name: Proton Variants
- Description: a web app reference that compiles the features and runtime options for each variant of Proton, the Steam compatibility layer from Valve.
- Tech: SvelteKit (prerendered via `adapter-static`), TypeScript 6, Tailwind CSS 4, Biome (lint + format), bun, Lefthook (local + CI git hooks), Cocogitto (commit verification via Lefthook)

### Architecture

- Build-time scrape: `scripts/scrape.ts` fetches each variant's README, parses runtime options into a normalized schema, and writes `src/data/proton.json`. Fail-fast on fetch/parse errors.
- Prerender stage: SvelteKit prerenders all public routes from the generated JSON via `adapter-static`. No runtime data fetching.
- Scheduled CI (`cron: "0 */8 * * *"`) runs scrape + build and publishes the static output.
- Routes: `/` (variant list + about info), `/variant/[id]` (option table with client-side filter/search), `/compare` (cross-variant comparison).

### Key Files

- `<path>` — entry point
- `<path>` — state
- `<path>` — tests

### Workflow

- Check: `just check`
- Dev: `just dev`
- Lint: `just lint`
- Format: `just format`
- Build: `just build`
- Clean: `just clean`

### Tools

- File tools (glob, grep, read, write, edit, shell) are called directly, never as `tools.*` inside execute. execute exposes only `browser.*`, `opencode.*`, and search() results.

### Common Patterns

- Add feature: Update store in `<stores-dir>`, add UI in `<components-dir>`, wire with events
- Backend call: Add command in `<backend-commands-dir>`, register in entry point, call from UI via the frontend wrapper
- State access: Import the central state from its store module
- These are examples. Follow only if they apply; otherwise state your approach before implementing.
-

### File System Access

- Allowed: <project root> and all contained directories + files; `/tmp/*`
- Read-Only: `.env*`, `.git/`, `.docs/`
- Disallowed: everything not listed in 'Allowed' unless user grants permission.
- Require confirmation: adding/removing dependencies, any operation outside project root
- Do not delete files or make destructive changes without permission / confirmation.

### Verification

- Do not run test, lint, format, or type-check commands unless the user explicitly asks.

---

## General Guidelines

### Code Changes

- For non-trivial work, propose an approach and confirm before implementing, including architectural changes.
- Keep modifications minimal and scoped; prefer incremental improvements over rewrites.
- Use explicit types and named constants (no magic numbers).
- Return explicit error types; do not suppress exceptions.
- Follow standard repository linting and formatting configs.
- Decompose files over 400 lines if they mix concerns.
- Name things clearly; reserve comments for the non-obvious why (workarounds, edge cases).
- Never run git mutations (commit, push, reset, rebase, amend) unless explicitly instructed.
- Do not create documentation files unless explicitly requested.
- Adhere to <https://develop.kde.org/hig/>.
- Use APCA rather than WCAG for color contrast.

### Author Environment

- Ryzen 5800X3D, Radeon RX 7900 XT, Display (AW3225QF); CachyOS, KDE, KWin / Wayland, Btrfs.
- fish shell, Ghostty terminal, Fresh TUI editor, yay package manager, bun npm manager, Firefox, Zed code editor.

### Testing

- Add tests only when the logic is genuinely testable and worth guarding. No test files for trivial changes or behavior the environment cannot test reliably (e.g. UI layout/click mapping).

### Definition of Done

- Logic fully implemented.
- Existing docs updated if public interfaces changed.
- Run the corresponding `Workflow` command when `Verification` requires it.

### Commit Messages

- On completion of an update or fix, print a conventional commit message in a fenced code block.
- Add a body only when the "why" isn't obvious.
- Never hard-wrap: one physical line per paragraph, however long.

### Communication Style

- Short declarative sentences, one idea per line.
- Instructions: numbered steps, one action each (exact command, path, or code); no prose recap.
- Explanations: essential context only. End question answers with `TL;DR:`, one sentence; omit for status updates and completed work.
- Tone: no preamble, restating, hedging, disclaimers, emotional framing, or closing offers.
- Ask when requirements are ambiguous.
- Answer only what was asked; omit skipped items, asides, and optional suggestions unless requested.
- Do not append a "skipped / risk" footer.
