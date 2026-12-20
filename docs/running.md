# Running sync-check

[Back to the root README](../README.md)

```text
node scripts/sync-check.mjs [options]

  --json              print the {ok,data,error,next} envelope
  --report-only       missing backlinks and stale pages are warnings, not failures
  --src-root DIR      base dir for catalog "local" paths (env HANDBOOK_SRC_ROOT; default: parent of this repo)
  --stale-days N      flag pages older than the repo's last commit by more than N days (default 14)
  -h, --help          this text
```

`--handbook-root DIR` is also accepted (used by the tests; defaults to this checkout).

## npm scripts

| Script | Runs |
|---|---|
| `npm test` | `node --test test/` |
| `npm run sync-check` | `node scripts/sync-check.mjs` |
| `npm run verify` | tests, then `sync-check --report-only` |

## Environment

| Variable | Meaning |
|---|---|
| `HANDBOOK_SRC_ROOT` | Directory the catalog's `local` paths are relative to. Same as `--src-root`. |
| `DIAGRAMS_AS_CODE` | Checkout of diagrams-as-code used by `docs/diagrams/render.sh`. |

## Exit codes

| Code | Meaning | Example |
|---|---|---|
| 0 | No problems (warnings allowed) | `node scripts/sync-check.mjs --report-only` |
| 1 | Problems found | `my-new-repo: handbook page missing: handbook/02-repos/my-new-repo.md` |
| 2 | Usage error | `error: unknown argument: --bogus` |

## Output

```text
Game Factory Handbook sync-check (report-only)
catalog: 16 repos, 16 present locally
  game-factory-lines           b35cac3 2026-12-20 backlink=ok
  ...
links: 350 checked in 46 files, 0 broken
refresh-after markers: 0
warning: ...
OK
```

`backlink=` is `ok`, `missing`, `no-readme` or `not-expected`; a trailing `STALE` flags an old page.

## JSON envelope

`--json` prints `{ok, data, error, next}`. `data` holds `handbook`, `reportOnly`, `staleDays`, `catalog`, `repos[]` (id, present, head, lastCommit, backlink, pageDate, stale, lagDays), `present`, `missingBacklinks`, `stale`, `links {files, checked, broken}`, `refreshMarkers[]`, `problems`, `warnings`. On failure `error` is `{code: "SYNC_PROBLEMS", message, details}`; a bad flag gives code `BAD_INPUT`.

## Render the figures

```bash
export DIAGRAMS_AS_CODE=/path/to/diagrams-as-code
docs/diagrams/render.sh                 # all figures, SVG + PNG beside each script
docs/diagrams/render.sh --lint          # must report 0 findings
docs/diagrams/render.sh docs/diagrams/flx/02_flx_data_flow.py
node tools/brand/gen.mjs                # brand kit (needs inkscape for PNG; --no-png skips)
```
