# Proton Variants

Proton is Steam's compatibility layer, produced by Valve Software, which allows you to run Windows games on Linux. There are numerous variants of this base Proton version.

This web app scrapes the runtime environment variables for each variant of Proton from their respective README files on an 8 hour schedule. It then allows you to compare and explore those environment variables.

The Proton variants are referenced from [CachyOS Gaming Wiki](https://wiki.cachyos.org/configuration/gaming/) and [ProtonPlus](https://github.com/Vysp3r/protonplus).

---

## Proton Variants

- <https://github.com/ValveSoftware/Proton>
- <https://github.com/CachyOS/proton-cachyos>
- <https://github.com/Etaash-mathamsetty/Proton>
- <https://github.com/GloriousEggroll/proton-ge-custom>
- <https://dawn.wine/dawn-winery/dwproton>
- <https://github.com/SpookySkeletons/proton-ge-rtsp>

## Features

- Landing page listing all Proton variants with summary cards.
- Per-variant page with a filterable env-var table.
- Cross-variant comparison table.
- Client-side search/filter over pre-rendered data.
- Static output: fast load, no runtime database.

## Tech Stack

- SvelteKit (pre-rendered via `adapter-static`)
- TypeScript + Tailwind
- Biome (lint + format)
- bun (dev, build, package scripts)
- Lefthook (local + CI git hooks)

## Build & Deploy

1. `bun run scrape` — fetch and parse variant READMEs into `src/data`.
2. `bun run build` — prerender the static site via SvelteKit.
3. `bun run dev` - run dev server
4. A scheduled CI workflow (`cron: "0 0 * * *"`) runs steps 1–2 and publishes the build output.

## License

MIT
