# game-factory-lines

[Console handoff](../10-factory-console.md) — Maps the console design vocabulary to FLX and supplies pipeline adapters.

> Owns FLX (Factory Line eXchange): vocab packs, factory graph, events, records, game model, validator and the factory-line visualizer.

| | |
|---|---|
| GitHub | [bilGameForge/game-factory-lines](https://github.com/bilGameForge/game-factory-lines) (public, pushed 2026-12-20) |
| Local sibling | `game-factory-lines` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `game-factory-lines` |
| Role | format |
| Status | active (as of 2026-12-20) |
| Visibility | public |
| Owner persona | machinist (see [05](../05-agents-and-sessions.md#personas)) |
| Last verified | `b35cac3`, 62 node tests, 0 fail (2026-12-20) |
| Checkpoint | `docs/` holds contributor checkpoint notes; no `CHECKPOINT.md` yet. |

## Purpose

The canonical home of **FLX (Factory Line eXchange, `flx/1`)**: a small JSON-native format for describing a game factory (lines, stations, machines), what happened on it (events), what was decided about it (records), what the game itself is made of (mechanics) and the state derived from all of that. The repo owns the JSON Schemas, eight vocabulary packs, a zero-dependency validator and projector, adapters for existing tools, Scene IR export, mechanics coverage and a static swimlane visualizer page. See [03 FLX and ontologies](../03-flx-and-ontologies.md).

Seven document kinds: `flx.vocab`, `flx.factory`, `flx.event`, `flx.record`, `flx.game`, `flx.state` (generated) and `flx.lock` (pinned packs with sha256). Packs: `flx`, `gf`, `gp`, `ab`, `aa`, `fm` (v1.2.0, adopted from the foreman), `gw` and `gm` (21 classes; `ActionType` has 62 concepts with hierarchical ids such as `gm:action.defense.parry`).

## Status

- P0 is complete (SPEC roadmap). Two commits; HEAD `b35cac3` ("adopt fm pack v1.2.0 from game-factory-foreman"). **62 tests pass** (`npm test`). Untracked `docs/diagrams/` was present when checked. Local only; the GitHub repo is planned as public.
- Not built yet: `flx serve` (a stub; the planned address is 127.0.0.1:4790), the richer visualizer views, `flx lock` and tracker dual-write (roadmap P1 and later). The visualizer today is `web/index.html`, which loads a `state.json` produced by `flx project` and draws line swimlanes.
- Examples: `examples/pallet-runner` (factory, events, records, game) validates with 0 issues; `examples/shinobi-rx/game.json`. Coverage, run here: Shinobi Rx 13 abilities (10 tested, 3 implemented; gap `OFFENSE_NO_COUNTER` for `boss-zone-attack`); Pallet Runner 10 abilities (6 tested, 4 designed; four `OFFENSE_NO_COUNTER` gaps).

## CLI and entry points

- `flx validate <file|dir>... [--factory f.json] [--lenient]`, `flx project <dir> [--out state.json]`, `flx adapt <tracker|game-pipeline|audio-build> <path>`, `flx export scene-ir <factory.json> [--state ...]`, `flx game coverage <game.json> [--strict]`, `flx init [dir]`, `flx serve` (stub).
- Every command takes `--json` and prints `{ok,data,error,next}`; exit 0 ok, 1 failed, 2 usage or bad input, 3 not found, 4 conflict. `npm run verify` is the gate.

## Key docs

Start with the README, then `SPEC/README.md` (reading order; normative document formats are in `SPEC/02-flx-format.md`).

- [`README.md`](https://github.com/bilGameForge/game-factory-lines/blob/HEAD/README.md)
- [`SPEC/README.md`](https://github.com/bilGameForge/game-factory-lines/blob/HEAD/SPEC/README.md)
- [`AGENTS.md`](https://github.com/bilGameForge/game-factory-lines/blob/HEAD/AGENTS.md)

_These links start working once the repo is pushed._

## Integration points

- **Everything writes FLX here**: the gateway emits `flx.event` lines, the foreman writes `flx.record` lines, and the three adapters (tracker, game-pipeline, audio-build) convert native output.
- **ontology-graph-visualizer**: `flx export scene-ir` maps vocab and factory to Scene IR tiers.
- **OntoLogic**: optional `.logic` export is a later phase.
- **Games**: the two `game.json` examples apply the `gm` ontology to real code paths.
- **Vendoring**: the gateway and foreman carry pinned copies of the schemas, core and `gm` vocab and validator, with drift checks.

## Checkpoint and handoff

`docs/` holds contributor checkpoint notes; no `CHECKPOINT.md` yet. Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

FLX has one canonical definition, in this repo's `SPEC/`. Where prose and code disagree, the SPEC says the schemas and tests win.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
