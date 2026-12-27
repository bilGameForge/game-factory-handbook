# Changelog

## Unreleased
- Describe the `mf` music pack (nine packs ship in lines) and the persona archetypes in the foreman.
- game-factory page: status refreshed to main `4183bbd` (pull request #36 was still listed as open), `bin/gf` and `bin/bgf` added to the entry points, skill count 53.
- Describe the level forge (`levelforge.*`) on the game-factory page.
- Add the Factory Console guide, planning vocabulary and target handoffs.
- audio-build-subsys: status `released` after its v0.1.0 release; page, index row and ecosystem map updated.

### Docs

- Brand kit (open book with a cube, green accent): `tools/brand/gen.mjs`, `docs/assets/`, `assets/`.
- Seven diagrams-as-code figures under `docs/diagrams/` (ecosystem map generated from `catalog/repos.json`, FLX data flow, gateway, secrets flow, mechanics tracking, session topology, sync sequence) with `render.sh`; embedded in the handbook pages and build report.
- User docs: README hero, `docs/GETTING_STARTED.md`, `purpose.md`, `architecture.md`, `running.md`, `how-to.md`, `usermanual/`, `diagrams/README.md`.
- `test/diagrams.test.mjs` keeps the committed map in step with the catalog.
- Catalog and pages: lines, gateway and foreman are pushed (public); heads refreshed after their history rewrite (lines now 62 tests).

## 2026-12-20

- Initial handbook: README, `handbook/00`-`09`, one page per ecosystem repo (16), `catalog/repos.json`.
- Build report `reports/2026-12-20-build-report.md`.
- `scripts/sync-check.mjs`: catalog shape, README backlinks, page/catalog parity, relative links and anchors, last-commit and staleness report, `refresh-after` marker listing; `--json` envelope; exit 0/1/2.
- `docs/BACKLINK.md` and `AGENTS.md` (with the paste-ready agent clause).
- Tests for the checker (`node --test`), `npm run verify`.

## 2026-12-20 (afternoon)

- Resolved all `refresh-after` markers against the committed repos: lines `f40eb36` (61 tests), gateway `9190f28` (143), foreman `349aaac` (99), secret-keeper `4a15e6f` (131 passed, 1 skipped).
- Catalog: new repos set to `active`, secret-keeper `private`, others `public` (`published: false` until pushed); optional `published` and `verified {head, tests, date}` fields, validated by sync-check.
- Rewrote the four repo pages, FLX page (kinds, packs, event types, four-tier mapping, real coverage results), secrets page and the report sections 3.4 to 3.6, 6 and 7 from the repos' READMEs, SPECs and CLI output.
