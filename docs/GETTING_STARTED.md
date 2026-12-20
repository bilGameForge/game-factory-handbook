# Getting started

[Back to the root README](../README.md)

## Prerequisites

```bash
node --version      # v20 or newer (the checker uses only the standard library)
git --version       # sync-check reads git dates of sibling repos
```

Optional, only to re-render figures: `uv`, `inkscape` or another rasteriser supported by [diagrams-as-code](https://github.com/bsommers/diagrams-as-code), and a checkout of it (`DIAGRAMS_AS_CODE`).

## Install

There is nothing to install. Clone the repo and stay in its root.

## Verify

```bash
npm run verify
```

Expected: the unit tests pass, then `sync-check` runs in report-only mode and ends with `OK`:

```text
Game Factory Handbook sync-check (report-only)
catalog: 16 repos, 16 present locally
...
links: 350 checked in 46 files, 0 broken
refresh-after markers: 0
OK
```

(`present locally` depends on where your sibling repos are; see [running.md](running.md).) Warnings about missing README backlinks are expected until each repo adopts [BACKLINK.md](BACKLINK.md).

## How to read it

| Goal | Start at |
|---|---|
| Five-minute overview | [handbook/00-start-here.md](../handbook/00-start-here.md) |
| See every repo and how they connect | [handbook/01-ecosystem-map.md](../handbook/01-ecosystem-map.md) |
| One repo in detail | [handbook/02-repos/](../handbook/02-repos/README.md) |
| FLX format and the `gm` mechanics ontology | [handbook/03-flx-and-ontologies.md](../handbook/03-flx-and-ontologies.md) |
| Idea to playable | [handbook/04-workflows.md](../handbook/04-workflows.md) |
| What was built today | [reports/2026-12-20-build-report.md](../reports/2026-12-20-build-report.md) |

## Run sync-check

```bash
node scripts/sync-check.mjs                   # strict: missing backlinks and stale pages fail
node scripts/sync-check.mjs --report-only     # those become warnings
HANDBOOK_SRC_ROOT=/path/to/src node scripts/sync-check.mjs
```

The checker is read-only. Flags and exit codes: [running.md](running.md).

## Add a repo to the catalog

Short version (full steps in [how-to.md](how-to.md#add-a-repo)):

1. Add an entry to `catalog/repos.json`.
2. Create `handbook/02-repos/<id>.md`.
3. Run `npm run verify`, then re-render the ecosystem map.

## Next steps

- [purpose.md](purpose.md) and [architecture.md](architecture.md)
- [how-to.md](how-to.md)
