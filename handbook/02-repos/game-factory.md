# game-factory

[Console handoff](../10-factory-console.md) — Hosts bin/gf, the project design validator, platform checks and the console with optional authenticated controls.

> Capability registry, CLI/HTTP/MCP surfaces, kits, skills and the web/Godot scaffolds every game is built from.

| | |
|---|---|
| GitHub | [bilGameForge/game-factory](https://github.com/bilGameForge/game-factory) |
| Local sibling | `game-factory` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `game-factory` |
| Role | game-tool |
| Status | active (as of 2026-12-20) |
| Visibility | public |
| Owner persona | machinist (see [05](../05-agents-and-sessions.md#personas)) |
| Checkpoint | `docs/CHECKPOINT.md` (tracked in git). |

## Purpose

The toolbox. One **capability registry** (`{name, summary, inputSchema, outputSchema, handler}` returning `{ok,data,error,next}`) with four equal front doors: the `factory` CLI, an HTTP/OpenAPI/SSE server bound to 127.0.0.1, an MCP stdio server, and direct import. Generated clients exist for Go, Python and Rust.

Around the registry it ships what a new game needs: scaffolds (Godot project template and a zero-dependency `--web` template), reusable **kits** (art-kit, character-kit with the humanoid rig, audio-kit, physics, combat), 47 indexed **skills**, genre guides (mystery-action-3d, fighter-2.5d, brawler-2.5d, stud open world), asset-library tooling, the swarm planner and a game-mechanics spec family (`spec/v4`: combat3d, fighter2d, locomotion3d, ai3d, boss3d, limb3d, camera3d, level3d) that the `gm` ontology points at.

It was extracted from the KASEKRIEG: RAT OPS game and grows by the rule "save tooling you build for reuse".

## Status

- Branch `feat/arthurian-stud-audio` at `25c6b15`, pushed. The sprite creator is committed as `7ac38bf`; **PR #36 is open** (review and merge are the owner's call).
- Evidence at the sprite-creator commit: `npm test` 591 tests, 0 failed, 4 skipped; `guide.index` and `clients.generate` check clean.
- The working tree also holds another session's uncommitted asset-library work (library, look-assets); leave it to its owner.
- Two side worktrees exist: `feat/game-pipeline-capabilities` (adds `pipeline.nodes|validate|plan|run`) and `feat/action-catalog`.

## CLI and entry points

- `bin/factory capabilities --json` lists everything; `bin/factory call <capability> '<json>' --json` calls one.
- `factory new <dir> "<Title>" [--web] [--with kits=art,character]` scaffolds a game; `factory sync <dir>` refreshes its tooling.
- `factory guide route "<goal>"` ranks skills, capabilities, kits and next commands; `factory serve --port N`; `factory mcp`.
- `levelforge.*` (tool `tools/level-forge.mjs`, skill `level-forge`): make, check and approve levels for any 2D side-view game. The game supplies one adapter; code and the game's own bots decide if a level is playable, and only a person approves it. See [Level forge](https://github.com/bilGameForge/game-factory/blob/HEAD/docs/LEVEL-FORGE.md).
- `web.sprites` (tool `tools/web/sprites.mjs`): contact sheet and checks SPEC, EMPTY, OPAQUE, MARGIN, PALETTE, CONTRAST.

## Key docs

Start with the README, then `AGENTS.md` (how an agent drives it) and `docs/SURFACES.md`.

- [`README.md`](https://github.com/bilGameForge/game-factory/blob/HEAD/README.md)
- [`AGENTS.md`](https://github.com/bilGameForge/game-factory/blob/HEAD/AGENTS.md)
- [`docs/SURFACES.md`](https://github.com/bilGameForge/game-factory/blob/HEAD/docs/SURFACES.md)
- [`docs/KITS.md`](https://github.com/bilGameForge/game-factory/blob/HEAD/docs/KITS.md)
- [`docs/FACTORY-TOOLS.md`](https://github.com/bilGameForge/game-factory/blob/HEAD/docs/FACTORY-TOOLS.md)
- [`docs/LEARNINGS.md`](https://github.com/bilGameForge/game-factory/blob/HEAD/docs/LEARNINGS.md)
- [`docs/GUIDE.md`](https://github.com/bilGameForge/game-factory/blob/HEAD/docs/GUIDE.md)
- [`docs/CHECKPOINT.md`](https://github.com/bilGameForge/game-factory/blob/HEAD/docs/CHECKPOINT.md)

## Integration points

- **Gateway**: registered as service `game-factory` (dialect `gf`); its risk classes `read|write|exec|net` feed gateway policy.
- **game-pipeline**: `pipeline.*` capabilities shell to the Python CLI.
- **Foreman**: its `docs/LEARNINGS*.md` files are ingested into the register; the repo is a machinery catalog entry.
- **Lines (proposal)**: a `mechanics.*` capability family (`mechanics.catalog`, `mechanics.check`) and a skill `track-game-mechanics` to work with `flx.game` models. Proposed in a `SPEC/`, not built.
- **Tracker**: `swarm/` carries the `.tracker/` protocol used by every agent swarm.

## Checkpoint and handoff

`docs/CHECKPOINT.md` (tracked in git). Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

The sprite creator is the most recent addition and the first piece of tooling to be dogfooded in [pallet-runner](pallet-runner.md) (pixel-identical output) and reused by [pixel-shinobi-rx](pixel-shinobi-rx.md).

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
