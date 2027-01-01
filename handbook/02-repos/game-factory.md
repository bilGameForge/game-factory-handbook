# game-factory

[Model Vault](game-universe.md#model-vault) is available through bgf vault for existing Meshy and Tripo results.

[Console handoff](../10-factory-console.md) — Hosts bin/gf, the project design validator, platform checks and the console with optional authenticated controls.

> Capability registry, CLI/HTTP/MCP surfaces, kits, skills and the web/Godot scaffolds every game is built from.

| | |
|---|---|
| GitHub | [bilGameForge/game-factory](https://github.com/bilGameForge/game-factory) |
| Local sibling | `game-factory` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `game-factory` |
| Role | game-tool |
| Status | active (as of 2026-12-26) |
| Visibility | public |
| Owner persona | machinist (see [05](../05-agents-and-sessions.md#personas)) |
| Checkpoint | `docs/CHECKPOINT.md` (tracked in git). |

## Purpose

The toolbox. One **capability registry** (`{name, summary, inputSchema, outputSchema, handler}` returning `{ok,data,error,next}`) with four equal front doors: the `factory` CLI, an HTTP/OpenAPI/SSE server bound to 127.0.0.1, an MCP stdio server, and direct import. Generated clients exist for Go, Python and Rust.

Around the registry it ships what a new game needs: scaffolds (Godot project template and a zero-dependency `--web` template), reusable **kits** (art-kit, character-kit with the humanoid rig, audio-kit, physics, combat), indexed **skills**, genre guides (isometric-builder, mystery-action-3d, fighter-2.5d, brawler-2.5d, stud open world), asset-library tooling, the swarm planner and a game-mechanics spec family (`spec/v4`: combat3d, fighter2d, locomotion3d, ai3d, boss3d, limb3d, camera3d, level3d) that the `gm` ontology points at.

It also hosts the local Factory Console (`bin/gf`) and the `bin/bgf` bootstrap that opens an existing game for planning or scaffolds a new one; the [console handoff](../10-factory-console.md) explains both.

It was extracted from the KASEKRIEG: RAT OPS game and grows by the rule "save tooling you build for reuse".

## External callers

Use the [read-only handoff example](../../bootstrap/README.md#preview-a-read-only-handoff) to check discovery, routing and a repeatable simulation before delegating work.

## Isometric builder

Run `bin/factory new ../sound "Reed Sound" --web --genre isometric-builder` from the factory checkout to create a turn-based settlement map in an unused directory. The [genre guide](https://github.com/bilGameForge/game-factory/blob/main/docs/GENRE-ISOMETRIC-BUILDER.md) covers replay and ontology checks.

## Status

- `main` at `4183bbd` (2026-12-26). No open pull requests or issues; CI is green on Ubuntu, Windows and macOS with Node 22 and 24.
- Evidence at that commit: `npm test` on a Linux builder copy without `.git`: 650 tests, 635 pass, 14 skipped, 1 fail. The failure is the hygiene test that calls `git ls-files`; it passes in a real checkout.
- 147 capabilities and 53 indexed skills.
- Merged since 2026-12-20 (up to pull request #63): the sprite creator, the action catalog and Godot action modules, the `look` asset type, `meshy.fetch` and the Meshy polycount and credit fixes, the Factory Console with live controls, `bin/bgf`, flow maps with private FLX activity, the level forge, `bgf universe` routing, and learnings from three more game builds.
- Several sessions share this repo. Each works on its own branch in its own worktree.

## CLI and entry points

- `bin/factory capabilities --json` lists everything; `bin/factory call <capability> '<json>' --json` calls one.
- `factory new <dir> "<Title>" [--web] [--with kits=art,character]` scaffolds a game; `factory sync <dir>` refreshes its tooling.
- `factory guide route "<goal>"` ranks skills, capabilities, kits and next commands; `factory serve --port N`; `factory mcp`.
- `bin/gf <command> [--project DIR] [--json]`: the Factory Console. `gf serve` opens the loopback dashboard, `gf design validate` checks a game's `design/project.json`, `gf status`, `gf jobs` and `gf scan` report, `gf target list|add` manages platform profiles. `gf build` and `gf run` preview and act only with `--execute`. See the [console handoff](../10-factory-console.md).
- `bin/bgf PATH|OWNER/REPO` opens an existing game with a private plan and read-only source observation; `bgf new DIR "Title" [--godot]` scaffolds a fresh one; `bgf GAME --report TASK_ID --state <state>` records agent status; `bgf universe init|add|refresh|check|serve` routes to [game-universe](game-universe.md). Needs Node 22+, a sibling handbook checkout or `BGF_HANDBOOK`, and `gh` for GitHub sources.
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
- [`docs/CONSOLE.md`](https://github.com/bilGameForge/game-factory/blob/HEAD/docs/CONSOLE.md)

## Integration points

- **Gateway**: registered as service `game-factory` (dialect `gf`); its risk classes `read|write|exec|net` feed gateway policy.
- **game-pipeline**: `pipeline.*` capabilities shell to the Python CLI.
- **Foreman**: its `docs/LEARNINGS*.md` files are ingested into the register; the repo is a machinery catalog entry.
- **Lines (proposal)**: a `mechanics.*` capability family (`mechanics.catalog`, `mechanics.check`) and a skill `track-game-mechanics` to work with `flx.game` models. Proposed in a `SPEC/`, not built.
- **Tracker**: `swarm/` carries the `.tracker/` protocol used by every agent swarm.
- **game-skills**: factory skills are written here in `skills/*.md` and imported into [game-skills](game-skills.md) with its `scripts/import-game-factory.py`.
- **game-universe**: `bgf universe` hands off to a sibling [game-universe](game-universe.md) checkout or the one named by `BGF_UNIVERSE`.
- **Handbook**: `bin/bgf` reads this handbook's catalog from a sibling checkout or `BGF_HANDBOOK`.

## Checkpoint and handoff

`docs/CHECKPOINT.md` (tracked in git). Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

The sprite creator was the first piece of tooling to be dogfooded in [pallet-runner](pallet-runner.md) (pixel-identical output) and reused by [pixel-shinobi-rx](pixel-shinobi-rx.md). The most recent additions are the Factory Console, `bin/bgf` and the level forge.

## Model reuse before spending

Before paid Meshy or Tripo work, check the local vault and confirm spending authority. Configured Factory Meshy and Pipeline Tripo submissions pause on possible reuse or unavailable checks. Inspect digest prefixes with `bgf vault search PREFIX`. Recover existing jobs or reuse compatible licensed assets first. Use `BGF_VAULT_REVIEWED=1` only for a reviewed, authorized submission. Never persist it or retry automatically.

Use `bgf vault studio` for Studio exports. Run `bgf vault archive` to preserve local copies and `bgf vault verify` to check integrity. The [vault dashboard](http://127.0.0.1:8423/) shows archive coverage and the last sync. See the [vault guide](https://github.com/bilGameForge/game-universe/blob/main/docs/VAULT.md) for scheduled retrieval.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
