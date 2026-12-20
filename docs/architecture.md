# Architecture: how the handbook stays in sync

[Back to the root README](../README.md)

## Layers

| Layer | Files | Role |
|---|---|---|
| Content | `handbook/00-09`, `handbook/02-repos/<id>.md`, `reports/` | What humans read |
| Catalog | `catalog/repos.json` | Single source of truth for which repos exist |
| Checker | `scripts/sync-check.mjs`, `test/` | Read-only verification |
| Figures | `docs/diagrams/**/NN_name.py` | diagrams-as-code, SVG + PNG beside each script |
| Brand | `tools/brand/gen.mjs`, `docs/assets/`, `assets/` | Logo, icon, social card |

## The three links

1. **Repo to handbook:** the README backlink ([BACKLINK.md](BACKLINK.md)).
2. **Agent clause:** every repo's `AGENTS.md` tells agents to update the handbook when purpose, CLI, status or integrations change ([AGENTS.md](../AGENTS.md)).
3. **Handbook to repo:** the catalog lists each repo's GitHub URL, local path, role, status, docs entry points and handbook page.

![Sync sequence](diagrams/ecosystem/07_sync_sequence.svg)

## What sync-check verifies

| Check | Failure mode |
|---|---|
| Catalog shape (ids, enums, relative paths, unique pages) | problem |
| README of each local repo contains the handbook URL | problem (warning with `--report-only`) |
| Every catalog repo has a page and every page is in the catalog | problem |
| Relative links and `#anchors` in README, AGENTS, CHANGELOG, `handbook/`, `reports/`, `docs/` | problem |
| Repo's last commit vs page date older than `--stale-days` | problem (warning with `--report-only`) |
| Docs entry points listed in the catalog exist in the repo | warning |
| `<!-- refresh-after: <repo-id> -->` markers | listed, never failing |

A repo that is not present locally is skipped, so the checker works on any machine.

## Generated figures stay current

The ecosystem map script reads `catalog/repos.json` and draws one box per entry, grouped by `role`; only the arrows between repos are a small curated list, drawn when both ends exist. A unit test (`test/diagrams.test.mjs`) fails if a catalog repo is missing from the committed SVG, so a catalog change forces a re-render.

![Ecosystem map](diagrams/ecosystem/01_ecosystem_map.svg)

## Decisions

- Mermaid is kept only where it adds something (small flows, the ontology tree, two sequence diagrams); the big system figures are generated.
- The checker never edits other repos; staleness is a dated heuristic, not proof.
- The handbook links to other repos by GitHub URL, never by local path.
