# 09 Maintenance

How the handbook stays in sync with the repos, and the repos stay aware of the handbook. The two-way link is deliberate: a handbook nobody updates rots, and a repo nobody can discover is lost.

```mermaid
flowchart LR
  subgraph repos["Ecosystem repos"]
    R1["README.md<br/>backlink to handbook"]
    R2["AGENTS.md<br/>update-the-handbook clause"]
    R3["code, CLI, status"]
  end
  subgraph hb["Handbook"]
    CAT["catalog/repos.json"]
    PG["handbook/02-repos/&lt;repo&gt;.md"]
    SC["scripts/sync-check.mjs"]
  end
  R3 -- "agent changes purpose, CLI or status" --> R2
  R2 -- "updates" --> PG
  PG --- CAT
  SC -- "reads (never edits)" --> R1
  SC -- "reads git dates" --> R3
  SC -- "validates" --> CAT
  SC -- "validates" --> PG
```

![Sync sequence](../docs/diagrams/ecosystem/07_sync_sequence.svg)

*Figure 7: how a repo change reaches the handbook.* ([PNG](../docs/diagrams/ecosystem/07_sync_sequence.png), source: `docs/diagrams/ecosystem/07_sync_sequence.py`)

## The three links

1. **Repo to handbook (backlink).** Every repo that `expects_backlink` has one line in its README pointing at `https://github.com/bilGameForge/game-factory-handbook`. Exact snippet: [docs/BACKLINK.md](../docs/BACKLINK.md).
2. **Agent clause.** Every repo's `AGENTS.md` carries the paragraph in [AGENTS.md](../AGENTS.md): when you change purpose, CLI or status, update the handbook page (and the catalog if it is a new repo).
3. **Handbook to repo (catalog).** [catalog/repos.json](../catalog/repos.json) lists every repo with GitHub URL, local relative path, role, status, visibility, docs entry points, handbook page and whether it should link back.

## The sync checker

```bash
node scripts/sync-check.mjs [--json] [--report-only] [--src-root DIR] [--stale-days N]
```

`HANDBOOK_SRC_ROOT` (or `--src-root`) is the directory that the catalog's `local` paths are relative to. The default is the parent of the handbook checkout, so siblings resolve as `../<repo>`-style paths. Nested repos use an explicit path such as `Shinobi-Rx/shinobi-rx` or `../gantt-swarm-tracker`. A repo that is not present locally is skipped without error, so the checker works on any machine.

| Check | Fails the run? |
|---|---|
| (a) catalog shape: ids, enums, relative paths, unique pages | yes |
| (b) each local repo's README contains the handbook URL | yes, except in `--report-only` where it is a warning |
| (c) every catalog repo has a page and every page is in the catalog | yes |
| (d) every relative link and anchor inside the handbook resolves | yes |
| (e) last commit date and HEAD per local repo; page older than the repo's last commit by more than N days (default 14) | warning in `--report-only`, otherwise a problem |
| docs entry points listed in the catalog exist in the local repo | warning |

It never edits a repo. Exit codes: 0 ok, 1 problems, 2 usage. With `--json` it prints the `{ok,data,error,next}` envelope, including the list of repos missing backlinks, stale pages and `refresh-after` markers.

`npm run verify` runs the unit tests (on fixture directories) and then `sync-check --report-only`. Backlinks are warnings until the other repos adopt the snippet; when all have, switch `verify` to strict by removing `--report-only` from `package.json`.

## Routine

| When | Do |
|---|---|
| A repo changes purpose, CLI or status | Update its page and the catalog `status`; commit in the handbook |
| A new repo joins | Add a catalog entry, a page under `handbook/02-repos/`, a row in the README tables; add the backlink and agent clause to the new repo |
| A repo is published, renamed or made private | Update `github` and `visibility` in the catalog |
| Weekly, or before a report | Run `sync-check`; fix stale pages and broken links |
| After a `refresh-after: <repo>` target lands | Re-read that repo and resolve the marker (delete the comment when done) |

`sync-check` lists all open `refresh-after` markers, so the orchestrator or any agent can find what to finalise:

```bash
node scripts/sync-check.mjs --json | node -e 'JSON.parse(require("fs").readFileSync(0,"utf8")).data.refreshMarkers.forEach(m=>console.log(m.repo,m.file+":"+m.line))'
```

## Reports

Dated reports live in `reports/` and are snapshots: they are not edited afterwards except to fix errors. Each cites repos, commits and test counts so the claims can be checked. Add a row to the README table when you add one.

## Versioning

The handbook is versioned by date in the `CHANGELOG`. There is no build and no release process; GitHub renders the files directly.
