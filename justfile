# Verify the repo: the same checks CI runs.
default: check

# Full check, the same command CI runs.
check:
    bun run check

# Linter alone.
lint:
    bunx biome check .

# Rewrite formatting.
format:
    bun run format

# Production build.
build:
    bun run build

# Hot-reloading dev server.
dev:
    bun run dev

# Remove build output and dependencies.
clean:
    bun run clean

# Refresh dependencies to their latest allowed versions.
update:
    bun run update

# package.json script: bump.
release:
    bun run bump

# package.json script: check-releases.
check-releases:
    bun run check-releases

# package.json script: preview.
preview:
    bun run preview

# package.json script: scrape.
scrape:
    bun run scrape

# Regenerate the SvelteKit types before a check.
sync:
    bunx svelte-kit sync

# Verify a commit message file, as the commit-msg hook passes it.
commit-check file *args:
    cog verify --file {{file}} {{args}}
