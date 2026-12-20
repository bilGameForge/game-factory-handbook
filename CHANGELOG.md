# Changelog

## 2026-12-20

- Initial handbook: README, `handbook/00`-`09`, one page per ecosystem repo (16), `catalog/repos.json`.
- Build report `reports/2026-12-20-build-report.md`.
- `scripts/sync-check.mjs`: catalog shape, README backlinks, page/catalog parity, relative links and anchors, last-commit and staleness report, `refresh-after` marker listing; `--json` envelope; exit 0/1/2.
- `docs/BACKLINK.md` and `AGENTS.md` (with the paste-ready agent clause).
- Tests for the checker (`node --test`), `npm run verify`.

## 2026-12-20 (afternoon)

- Resolved all `refresh-after` markers against the committed repos: lines `f40eb36` (61 tests), gateway `9190f28` (143), foreman `349aaac` (99), secret-keeper `16771f8` (131 passed, 1 skipped).
- Catalog: new repos set to `active`, secret-keeper `private`, others `public` (`published: false` until pushed); optional `published` and `verified {head, tests, date}` fields, validated by sync-check.
- Rewrote the four repo pages, FLX page (kinds, packs, event types, four-tier mapping, real coverage results), secrets page and the report sections 3.4 to 3.6, 6 and 7 from the repos' READMEs, SPECs and CLI output.
