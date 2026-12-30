# Proton Variants

This app lists numerous variants of *Proton*, the compatibility layer for Valve Software's *Steam* gaming platform, which enables Windows games to run on Linux.

*Proton Variants* scrapes the runtime environment variables from the README file for each variant of Proton on a 12-hour schedule. It then lists those environment variables with their descriptions, and allows interactive comparison.

The Proton variants are compiled from [CachyOS Gaming Wiki](https://wiki.cachyos.org/configuration/gaming/) and [ProtonPlus](https://github.com/Vysp3r/protonplus).

---

## Proton Variants

- <https://dawn.wine/dawn-winery/dwproton>
- <https://github.com/CachyOS/proton-cachyos>
- <https://github.com/Etaash-mathamsetty/Proton>
- <https://github.com/GloriousEggroll/proton-ge-custom>
- <https://github.com/nanomatters/proton-salkim>
- <https://github.com/SpookySkeletons/proton-ge-rtsp>
- <https://github.com/ValveSoftware/Proton>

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

1. `just scrape` — fetch and parse variant READMEs into `src/data`.
2. `just build` — prerender the static site via SvelteKit.
3. `just dev` - run dev server
4. A scheduled CI workflow (`cron: "0 0 * * *"`) runs steps 1–2 and publishes the build output.

## License

MIT
