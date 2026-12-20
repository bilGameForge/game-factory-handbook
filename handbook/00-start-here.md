# 00 Start here

## What the Game Factory is

The Game Factory is a set of small, separate repos that together let people and AI agents build games quickly and repeatably:

- a **toolbox** ([game-factory](02-repos/game-factory.md)) that scaffolds a game, supplies reusable kits (sprites, audio, physics, combat, dialog) and exposes everything as capabilities over CLI, HTTP and MCP;
- **pipelines** that turn reference art and manifests into models, environments, music, sound effects and speech ([game-pipeline](02-repos/game-pipeline.md), [audio-build-subsys](02-repos/audio-build-subsys.md), [ai-audio-pipeline](02-repos/ai-audio-pipeline.md));
- **games** built with it ([shinobi-rx](02-repos/shinobi-rx.md), [pallet-runner](02-repos/pallet-runner.md), [pixel-shinobi-rx](02-repos/pixel-shinobi-rx.md));
- **tracking** so a human can see what a swarm of agents is doing ([gantt-swarm-tracker](02-repos/gantt-swarm-tracker.md), [plane-sync](02-repos/plane-sync.md));
- a new **common format, FLX**, and three companion repos that sit on top of it: [lines](02-repos/game-factory-lines.md) (format + visualizer), [gateway](02-repos/game-factory-gateway.md) (pipeline manager), [foreman](02-repos/game-factory-foreman.md) (personas, machinery, register);
- a **secrets manager** ([secret-keeper](02-repos/secret-keeper.md)) so agents can use credentials without ever seeing them.

This handbook is the one place that describes all of it and how the pieces fit.

## Who uses it

| User | How they touch the factory |
|---|---|
| AI agents (Claude Code, Cursor, Gemini, others) | `factory call ...`, the MCP server, skills, `AGENTS.md` in each repo |
| Humans | the CLIs, the tracker dashboard, the factory-line visualizer, Plane, Pages sites |
| IDEs | MCP tools and the generated clients (Go, Python, Rust) |
| CI and build hosts | the same CLIs, exit codes, and `npm run verify` / `scripts/verify.sh` gates |

## The ten-minute tour

1. Read the [ecosystem map](01-ecosystem-map.md). One diagram, every repo.
2. Skim the [repo pages](02-repos/README.md) for the repos you will touch.
3. Read [FLX and ontologies](03-flx-and-ontologies.md) to learn the shared vocabulary for tracking factory work and the games themselves.
4. Read [workflows](04-workflows.md) for the idea-to-playable path.
5. Read [conventions](07-conventions.md) before writing code or docs in any repo. They are short and they are enforced.

## What is solid and what is still moving

| Area | State on 2026-12-20 |
|---|---|
| game-factory, game-pipeline, audio subsystems, tracker | In use daily. Documented in their own repos. |
| Games | Shinobi Rx released (v0.3.0), Pallet Runner live on Pages, Pixel Shinobi Rx slice 1 playable |
| FLX, lines, gateway, foreman | P0 built and committed locally, each with a full `SPEC/`: lines 61 tests, gateway 143, foreman 99. Not yet pushed to GitHub. Gateway `run`, `serve` and `mcp`, `flx serve` and the foreman HTTP/MCP surfaces are still stubs or specified only. |
| secret-keeper | Built and committed locally (131 tests passed, 1 skipped); the GitHub repo will be private. Not yet pushed. |

The [build report](../reports/2026-12-20-build-report.md) has the full account with evidence.

## How to get help from an agent

Point the agent at the repo you are working in and tell it to read that repo's `docs/CHECKPOINT.md` (or `CHECKPOINT.md`) first. Every repo keeps one; see [agents and sessions](05-agents-and-sessions.md). If the work crosses repos, point it at this handbook too.

## Where things live

All ecosystem repos live under `https://github.com/bsommers/<repo>`. Locally they are siblings (some nested); [catalog/repos.json](../catalog/repos.json) records the relative paths and `HANDBOOK_SRC_ROOT` tells the sync checker where to look.
