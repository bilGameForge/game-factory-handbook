<p align="center"><img src="docs/assets/logo.svg" alt="Game Factory Handbook" width="900"></p>

# Game Factory Handbook

> **Start here.** This handbook is the bootstrap repository for every game using bilGameForge tooling. Read the [overview](README.md) and [agent instructions](AGENTS.md), then use the [catalog](catalog/repos.json) to choose tools before following their local setup steps.

> The central documentation for the whole **game-factory ecosystem**: the 23 repos that build games with a swarm of AI agents, the format they share to track their work (FLX), the personas that run the floor, and the conventions that keep it consistent.

Plain Markdown plus diagrams-as-code figures. GitHub renders everything; reading needs no build step. A machine-readable [catalog](catalog/repos.json) lists every repo, the zero-dependency `scripts/sync-check.mjs` verifies the links in both directions, and [AGENTS.md](AGENTS.md) tells agents in any repo to update the handbook when something that matters changes. See [Maintenance](handbook/09-maintenance.md).

![Ecosystem map](docs/diagrams/ecosystem/01_ecosystem_map.svg)

*The ecosystem map is generated from `catalog/repos.json`; see the [diagram gallery](docs/diagrams/README.md).*

## Getting Started

Use the [workspace bootstrap](bootstrap/README.md) to find tools, check local revisions and clone selected repositories. Start offline with `node scripts/bootstrap.mjs list`. To check a connection from another build system, [preview a read-only handoff](bootstrap/README.md#preview-a-read-only-handoff).

For cross-game character and asset indexing, see [Game Universe](handbook/02-repos/game-universe.md).

```bash
node --version                      # v20 or newer
npm run verify                      # unit tests + sync-check (report-only); expect "OK"
node scripts/sync-check.mjs --help  # flags and exit codes
```

Then read [handbook/00-start-here.md](handbook/00-start-here.md). The full walk-through is [docs/GETTING_STARTED.md](docs/GETTING_STARTED.md).

## Documentation

| Doc | What it covers |
|---|---|
| [docs/README.md](docs/README.md) | Index and reading order |
| [docs/GETTING_STARTED.md](docs/GETTING_STARTED.md) | How to read, run sync-check, add a repo |
| [docs/purpose.md](docs/purpose.md) | Why the handbook exists, tenets, trust boundaries |
| [docs/architecture.md](docs/architecture.md) | How the handbook stays in sync |
| [docs/running.md](docs/running.md) | sync-check flags, env vars, exit codes, JSON envelope |
| [docs/how-to.md](docs/how-to.md) | Recipes: add a repo, refresh a page, add a page, re-render diagrams |
| [docs/usermanual/](docs/usermanual/README.md) | Seven-chapter manual |
| [docs/diagrams/README.md](docs/diagrams/README.md) | Gallery of every figure |

Sibling repos: see the catalog or the [repo index](handbook/02-repos/README.md).

## Start here (the handbook itself)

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
| [10 Factory Console](handbook/10-factory-console.md) | Plan story and gameplay, monitor FLX and verify platform builds |

## Reports

| Report | Date |
|---|---|
| [Build report: everything built, with diagrams](reports/2026-12-20-build-report.md) | 2026-12-20 |

## Repos at a glance

The authoritative list is [catalog/repos.json](catalog/repos.json); each has a page under [handbook/02-repos/](handbook/02-repos/README.md).

| Group | Repos |
|---|---|
| 3D tools and workflows | [tripo3d-build-subsys](handbook/02-repos/tripo3d-build-subsys.md), [blender-swarm-kit](handbook/02-repos/blender-swarm-kit.md), [game-factory-workflows](handbook/02-repos/game-factory-workflows.md) |
| Games | [shinobi-rx](handbook/02-repos/shinobi-rx.md), [pallet-runner](handbook/02-repos/pallet-runner.md), [pixel-shinobi-rx](handbook/02-repos/pixel-shinobi-rx.md), [jesse-the-grey](handbook/02-repos/jesse-the-grey.md) |
| Factory core and pipelines | [game-factory](handbook/02-repos/game-factory.md), [game-skills](handbook/02-repos/game-skills.md), [game-pipeline](handbook/02-repos/game-pipeline.md), [audio-build-subsys](handbook/02-repos/audio-build-subsys.md), [ai-audio-pipeline](handbook/02-repos/ai-audio-pipeline.md), [shinobi-rx-assets](handbook/02-repos/shinobi-rx-assets.md), [nordic-pattern-generator](handbook/02-repos/nordic-pattern-generator.md) |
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

Written and refreshed 2026-12-20. The four newest repos (lines, gateway, foreman, secret-keeper) were checked against their committed state and test suites that day; lines, gateway and foreman have since been pushed (public) and secret-keeper (private). Where a page depends on a repo that is still unfinished, mark it with a `<!-- refresh-after: <repo-id> -->` comment; `sync-check` lists open markers (currently none).

## License

Apache-2.0, copyright 2026 Bill Sommers. See [LICENSE](LICENSE).
