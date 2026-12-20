# Game Factory Handbook

The central documentation for the whole **game-factory ecosystem**: the repos that build games with a swarm of AI agents, the format they share to track their work (FLX), the personas that run the floor, and the conventions that keep it all consistent.

It is plain Markdown with [Mermaid](https://mermaid.js.org/) diagrams. GitHub renders everything; there is no build step.

> The handbook is **aware of the other repos and they are aware of it**. A machine-readable [catalog](catalog/repos.json) lists every repo, `scripts/sync-check.mjs` verifies the links in both directions, and [AGENTS.md](AGENTS.md) tells agents in any repo to update the handbook when they change something that matters. See [Maintenance](handbook/09-maintenance.md).

## Start here

| If you want to... | Read |
|---|---|
| Understand what this is in five minutes | [handbook/00-start-here.md](handbook/00-start-here.md) |
| See every repo and how they connect | [handbook/01-ecosystem-map.md](handbook/01-ecosystem-map.md) |
| Read the latest "what did we build" report | [reports/2026-12-20-build-report.md](reports/2026-12-20-build-report.md) |
| Take a game from idea to playable | [handbook/04-workflows.md](handbook/04-workflows.md) |
| Add the backlink to your repo's README | [docs/BACKLINK.md](docs/BACKLINK.md) |

## Map of the handbook

| Page | What it covers |
|---|---|
| [00 Start here](handbook/00-start-here.md) | What the factory is, who uses it, the 10-minute tour |
| [01 Ecosystem map](handbook/01-ecosystem-map.md) | Big diagram: data flows, capability calls, assets, audio, secrets, tracking |
| [02 Repos](handbook/02-repos/README.md) | One page per repo: purpose, status, CLI, docs, integration points |
| [03 FLX and ontologies](handbook/03-flx-and-ontologies.md) | The Factory Line eXchange format, vocab packs, the `gm` game-mechanics ontology, the 4-tier mapping |
| [04 Workflows](handbook/04-workflows.md) | Idea to playable, with a sequence diagram |
| [05 Agents and sessions](handbook/05-agents-and-sessions.md) | AI agents, personas, per-repo sessions, checkpoints and handoffs |
| [06 Secrets](handbook/06-secrets.md) | How credentials are handled (`skeeper`) |
| [07 Conventions](handbook/07-conventions.md) | Envelope, exit codes, `--json`, zero-dependency, `SPEC/` layout, hygiene rules |
| [08 Glossary](handbook/08-glossary.md) | Terms and acronyms |
| [09 Maintenance](handbook/09-maintenance.md) | How the handbook stays in sync with the repos |

## Reports

| Report | Date |
|---|---|
| [Build report: everything built, with diagrams](reports/2026-12-20-build-report.md) | 2026-12-20 |

## Repos at a glance

The authoritative list is [catalog/repos.json](catalog/repos.json); each has a page under [handbook/02-repos/](handbook/02-repos/README.md).

| Group | Repos |
|---|---|
| Games | [shinobi-rx](handbook/02-repos/shinobi-rx.md), [pallet-runner](handbook/02-repos/pallet-runner.md), [pixel-shinobi-rx](handbook/02-repos/pixel-shinobi-rx.md) |
| Factory core and pipelines | [game-factory](handbook/02-repos/game-factory.md), [game-pipeline](handbook/02-repos/game-pipeline.md), [audio-build-subsys](handbook/02-repos/audio-build-subsys.md), [ai-audio-pipeline](handbook/02-repos/ai-audio-pipeline.md), [shinobi-rx-assets](handbook/02-repos/shinobi-rx-assets.md) |
| FLX layer (new) | [game-factory-lines](handbook/02-repos/game-factory-lines.md), [game-factory-gateway](handbook/02-repos/game-factory-gateway.md), [game-factory-foreman](handbook/02-repos/game-factory-foreman.md) |
| Tracking | [gantt-swarm-tracker](handbook/02-repos/gantt-swarm-tracker.md), [plane-sync](handbook/02-repos/plane-sync.md) |
| Ontology tooling | [ontology-graph-visualizer](handbook/02-repos/ontology-graph-visualizer.md), [ontologic](handbook/02-repos/ontologic.md) |
| Security | [secret-keeper](handbook/02-repos/secret-keeper.md) |

## Using the sync tooling

```bash
npm test                                     # unit tests for the checker (node --test)
npm run verify                               # tests + sync-check in report-only mode
node scripts/sync-check.mjs --json           # strict: missing backlinks and stale pages fail
HANDBOOK_SRC_ROOT=/path/to/src node scripts/sync-check.mjs   # where the sibling repos live
```

Requires Node 20 or newer. No dependencies. The checker never edits any repo; it only reports.

## Status

Written and refreshed 2026-12-20. The four newest repos (lines, gateway, foreman, secret-keeper) were checked against their committed state and test suites that day; none is pushed to GitHub yet. Where a page depends on a repo that is still unfinished, mark it with a `<!-- refresh-after: <repo-id> -->` comment; `sync-check` lists open markers (currently none).

## License

Apache-2.0, copyright 2026 Bill Sommers. See [LICENSE](LICENSE).
