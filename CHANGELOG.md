# Changelog

Version history of notable project changes, using [conventional commits](https://www.conventionalcommits.org/):

- - -
## v0.8.0 - 2027-01-01
#### Features
- flag moved variant repositories in release check - (1fec80a) - dcog989
#### Bug Fixes
- update moved and renamed variant repository URLs - (1142f51) - dcog989
#### Documentation
- update moved/renamed repository links - (70a5282) - Augus1217

- - -

## v0.7.1 - 2026-12-31
#### Bug Fixes
- (**ci**) install just in the check-releases job - (39b3d36) - dcog989
#### Miscellaneous Chores
- (**deps**) bump taiki-e/install-action - (81f6966) - dependabot[bot]
- updates - (e99b7fb) - dcog989

- - -

## v0.7.0 - 2026-12-30
#### Features
- (**compare**) persist filters in URL and add variable anchors - (1b17e31) - dcog989
- (**compare**) add variant selector for columns - (25f7dc2) - dcog989
- (**compare**) add differences-only filter toggle - (6b6fa1e) - dcog989
- (**home**) add global environment variable search - (02245e2) - dcog989
- (**ui**) polish home and variant pages - (cb06ac1) - dcog989
- (**variant**) add variable copy actions - (aec0c7f) - dcog989
- add select all toggle to main page - (4d6da72) - dcog989
- add Proton Wineland variant - (d2e76c6) - dcog989
#### Bug Fixes
- (**ci**) pin tool versions - (c8c0e4f) - dcog989
- (**compare**) show filtered variable count beside filter box - (913c4bc) - dcog989
- (**deploy**) fail on release check errors and gate cache save - (dfbabf8) - dcog989
- keep tooltip panels above later triggers - (11298f2) - dcog989
- keep tooltip panels above later triggers - (a66d8c8) - dcog989
- apply Biome to ignored, CSS and HTML files - (d8c4754) - dcog989
- wire tests and tighten check gates - (fb0b224) - dcog989
- clean only build output and dependencies - (d1f5514) - dcog989
- label variant search and share date formatter - (c192247) - dcog989
- filter compare rows to selected variants - (2e6e985) - dcog989
- label errors by status and drop dead shell markup - (bd57b30) - dcog989
- make tooltips accessible from keyboard and screen readers - (04cc24c) - dcog989
- guard empty parses and share change detection - (4d7e7a0) - dcog989
- skip nightly prereleases when resolving releases - (ca11251) - dcog989
- parse README option definitions and types accurately - (aaf2aa7) - dcog989
#### Refactoring
- tighten variant and option data model - (0c511cc) - dcog989
#### Miscellaneous Chores
- (**deploy**) schedule updates every 12 hours - (ba297d1) - dcog989
- (**deps**) bump the actions group with 2 updates - (c1938d1) - dependabot[bot]
- updates - (1968e42) - dcog989

- - -

## v0.6.11 - 2026-12-20
#### Bug Fixes
- (**types**) add ts-content-mapper for TypeScript 7 svelte-check - (f3c3526) - dcog989
#### Refactoring
- (**svelte**) migrate deprecated const tags and class directives - (32aae70) - dcog989
#### Miscellaneous Chores
- (**deps**) bump taiki-e/install-action - (af314a5) - dependabot[bot]
- (**deps**) bump actions/setup-go - (2c419d8) - dependabot[bot]
- updates, TS 7.1 - (2f1f7a6) - dcog989

- - -

## v0.6.10 - 2026-12-10
#### Bug Fixes
- (**ci**) install the format tools the deploy build checks need - (7febaf2) - dcog989

- - -

## v0.6.9 - 2026-12-10
#### Bug Fixes
- (**ci**) feed grep a complete input in the release check - (13fda04) - dcog989
- (**ci**) scrape variant data before checks - (3341242) - dcog989
- (**taplo**) match excludes in nested directories - (1348c6a) - dcog989
#### Build system
- (**deps**) bump taiki-e/install-action - (4ac2fbf) - dependabot[bot]
#### Continuous Integration
- (**release**) check the tag against the manifest - (f018713) - dcog989
- (**release**) extract notes from CHANGELOG and verify the tag version - (3645455) - dcog989
- disable setup-go module cache - (4ef4657) - dcog989
#### Miscellaneous Chores
- (**cog**) add the cog.toml header - (054f593) - dcog989
- (**cog**) adopt the minimal cog.toml format - (22dd9ca) - dcog989
- (**deps**) set dependabot commit prefix - (ddcb917) - dcog989
- (**template**) exclude .copier-answers.yml from yamlfmt - (ef85556) - dcog989
- updates - (aeca287) - dcog989
- sync formatter setup from scaffold - (6bd231f) - dcog989
- sync .gitignore from scaffold - (a84f937) - dcog989

- - -

## v0.6.8 - 2026-11-30
#### Continuous Integration
- remove cargo+bun from dependabot - (cfe762a) - dcog989
- add the scaffold CI, release and build stack - (44ea0cc) - dcog989
- install just in the release check job - (120cbbf) - dcog989
#### Miscellaneous Chores
- (**build**) call just from the git hooks - (f8a7a59) - dcog989
- (**build**) call just from the git hooks - (c0e4687) - dcog989
- (**build**) close the remaining raw-command gaps - (c9a4859) - dcog989
- (**build**) call the just recipes from CI, hooks and docs - (cb30acb) - dcog989
- (**build**) wrap the remaining dev scripts in just - (29b537a) - dcog989
- (**build**) add an update recipe - (a5f64a1) - dcog989
- (**build**) add a justfile for the common dev tasks - (87846c6) - dcog989
- updates - (62f043c) - dcog989
- sync with scaffold - (1994234) - dcog989

- - -

## v0.6.7 - 2026-11-07
#### Bug Fixes
- (**ci**) limit Biome to source and JSON files - (55b2f27) - dcog989

- - -

## v0.6.6 - 2026-11-07
#### Bug Fixes
- declare color-scheme so dark-mode scrollbars render dark - (7787fe6) - dcog989
#### Documentation
- agents.md refined - (3d35147) - dcog989

- - -

## v0.6.5 - 2026-10-20
#### Bug Fixes
- (**scrape**) authenticate GitHub API requests to avoid rate limits - (48c30ab) - dcog989
#### Miscellaneous Chores
- updates - (6d0976a) - dcog989
- add logo to root - (20ec465) - dcog989

- - -

## v0.6.4 - 2026-10-09
#### Bug Fixes
- (**releases**) read release date for Valve git-tag versions - (ae6ac4a) - dcog989

- - -

## v0.6.3 - 2026-10-09
#### Bug Fixes
- (**ci**) rebuild when a variant README changes without a release - (89ac225) - dcog989
- (**parse**) ignore prose tokens without underscore as env vars - (77809ca) - dcog989
- (**releases**) read Valve Proton version from git tags - (fd02435) - dcog989
- (**scrape**) preserve scrapedAt until variant data actually changes - (2708c97) - dcog989
- (**ui**) format dates in UTC to prevent timezone day drift - (56533de) - dcog989
- correct tooltip schedule - (e13cfb2) - dcog989
#### Documentation
- add schedule to readme - (cb84766) - dcog989
- tidy readme + agents.md - (2a12976) - dcog989
- tidy readme - (42cbd1a) - dcog989
#### Miscellaneous Chores
- (**deps**) update, migrate to SvelteKit 3 and adapter-static 4 - (dd8c2c3) - dcog989

- - -

## v0.6.2 - 2026-09-16
#### Bug Fixes
- (**a11y**) add sr-only label content to variant overlay link - (4bf2c57) - dcog989
#### Continuous Integration
- drop bun ecosystem from dependabot - (a509772) - dcog989
- add dependabot configuration - (6a854dd) - dcog989
#### Miscellaneous Chores
- (**editorconfig**) generalize indentation rules for multi-language use - (3331353) - dcog989
- (**release**) run full checks in pre-bump hooks - (82e8616) - dcog989
- (**release**) enable changelog and publish it as GitHub release body - (d03be06) - dcog989
- lock biome to node version - (3502130) - dcog989
- updates - (a71ac9b) - dcog989

- - -

Changelog generated by [cocogitto](https://github.com/cocogitto/cocogitto).
