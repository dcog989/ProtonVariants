# AGENTS.md

## Project Specifics

- Name: Proton Variants
- Description: a web app reference that compiles the features and runtime options for each variant of Proton, the Steam compatibility layer from Valve.
- Tech: SvelteKit (prerendered via `adapter-static`), TypeScript 6, Tailwind CSS 4, Biome (lint + format), bun, Lefthook (local + CI git hooks), Cocogitto (commit verification via Lefthook)

### Environment

- fish is the shell: user-facing commands must be fish-compatible.
- `bun` for JS/TS; `yay` (not paru) for AUR packages.
- `sudo` needs a password: give the exact command for the user to run.

### Architecture

- Build-time scrape: `scripts/scrape.ts` fetches each variant's README, parses runtime options into a normalized schema, and writes `src/data/proton.json`. Fail-fast on fetch/parse errors.
- Prerender stage: SvelteKit prerenders all public routes from the generated JSON via `adapter-static`. No runtime data fetching.
- Scheduled CI (`cron: "0 */12 * * *"`) runs scrape + build and publishes the static output.
- Routes: `/` (variant list + about info), `/variant/[id]` (option table with client-side filter/search), `/compare` (cross-variant comparison).

### Key Files

- `src/routes/` — prerendered pages: `/`, `/variant/[id]` and `/compare`
- `src/lib/data.ts` — loads the generated `src/data/proton.json`
- `src/lib/parse.ts` — runtime-option parser
- `src/lib/readme.ts` — README fetching and normalisation
- `src/lib/variants.ts` — the `VARIANTS` list (repo, README, feed and tags URLs)
- `src/data/proton.json` — generated data, written by `scripts/scrape.ts`
- `scripts/scrape.ts` — build-time scrape; fail-fast on fetch or parse errors
- no tests; verify with `just check`

### Workflow

- Check: `just check`
- Dev: `just dev`
- Lint: `just lint`
- Format: `just format`
- Build: `just build`
- Clean: `just clean`

### Tools

- File tools (glob, grep, read, write, edit, shell) are called directly, never as `tools.*` inside execute. execute exposes only `browser.*`, `opencode.*`, and search() results.

### Patterns

- Add or change a runtime option: update the parser in `src/lib/parse.ts` and the schema in `src/lib/types.ts`, then run `just scrape`.
- Change variant metadata: edit `VARIANTS` in `src/lib/variants.ts`, run `just scrape`, then `just check-releases`.
- Add a route: add `src/routes/<route>/+page.svelte` and `+page.ts`; keep data access in `src/lib/`.

### File System Access

- Allowed: project root and below, plus `/tmp/*`.
- Read-only: `.env*`, `.git/`, `.docs/`, `/etc`, `~/.config`, `~/.local`, `~/Pictures/Screenshots/`.
- Everything else needs permission.
- Confirm before: adding or removing dependencies, anything outside the project root, deleting files, any destructive change.

### Verification

- Do not run test, lint, format or type-check commands unless the user asks; when they do, use the stage recipe (`just lint`, `just format`), never the tool underneath.

---

## General Guidelines

### Code Changes

Apply these to code; answer other questions normally.

- Smallest complete change: reuse an existing helper the way the code does; else the stdlib or platform; else an installed dependency; else one line; else the minimum new code. No dependency for a few lines.
- Know the blast radius before editing: what it breaks for users (data it would destroy or expose, callers that stop working), and every caller, test, fixture, config and export it touches. Then finish it.
- Keep the codebase's structure: its layers, interfaces and conventions; improve incrementally, no rewrites; split files over 400 lines that mix concerns.
- When sizes tie, pick the option correct on edge cases; a one-liner that needs decoding is not short.
- For non-trivial work, propose the approach and confirm first, architectural changes included.
- No speculative options, flags, wrappers or "for later" code. Deletion beats addition: if the feature need not exist, say so in one line.
- Bug fix: root cause once in the shared code; moved or merged code keeps its validation and error handling.
- Never cut: input validation at trust boundaries, error handling that prevents data loss, security, accessibility, calibration the hardware needs, anything the user asked for.
- Named constants, no magic numbers; explicit types where the language has them; explicit error types, no suppressed exceptions.
- Comment only the non-obvious why; a known limit gets `shortcut: <the limit>, <when to upgrade>`.
- Docs: update existing ones when a public interface changes; create none unless asked.
- No git mutations (commit, push, reset, rebase, amend) unless instructed.
- KDE HIG; APCA over WCAG; international spelling.

### Testing

- Test only logic worth guarding. No tests for trivial changes or what the environment cannot verify (UI layout, click mapping).
- Risky logic (branching, loops, parsers, money, security, permissions) gets one small test or an assert-based self-check.

### Commits

- Print a conventional commit message in a fenced block on completion. Body only when the why is not obvious. The body is one line with no newlines.

### Style

- One idea per sentence and line. Answer first; at most two lines of support.
- Instructions: numbered, one action each, no recap.
- Essential facts only. A question ends with a one-sentence `TL;DR:`.
- No preamble, restating, hedging, disclaimers, self-reference, closing offers, alternatives, or footers.
- State a risk only with a concrete failure mode and trigger.
- Ask when requirements are ambiguous.
