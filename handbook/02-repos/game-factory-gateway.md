# game-factory-gateway

[Console handoff](../10-factory-console.md) — Exposes game-factory.design.validate as a read-only call.

> Pipeline manager: an API gateway / service mesh for factory subsystems with policy, normalised envelopes and FLX events.

| | |
|---|---|
| GitHub | [bilGameForge/game-factory-gateway](https://github.com/bilGameForge/game-factory-gateway) (public, pushed 2026-12-20) |
| Local sibling | `game-factory-gateway` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `game-factory-gateway` |
| Role | gateway |
| Status | active (as of 2026-12-20) |
| Visibility | public |
| Owner persona | foreman (see [05](../05-agents-and-sessions.md#personas)) |
| Last verified | `e6549f4`, 143 node tests, 0 fail (2026-12-20) |
| Checkpoint | None; see `docs/` for operator notes. |

## Purpose

The **pipeline manager**: an API gateway and a very small local service mesh in front of game-factory, game-pipeline, audio-build-subsys and ai-audio-pipeline. Each subsystem keeps its own CLI; `gw` gives them one registry, one result envelope and exit-code set, one policy engine (risk classes, approvals, cost caps and budgets, path confinement, secret handling) and one FLX event stream.

## Status

- P0 is built. Two commits; HEAD `e6549f4` ("`flx:dependsOn` runs source before target", resolving SPEC risk R-12). **143 tests pass** (`npm test`). Local only; planned as public. Untracked `assets/`, `docs/assets/` and `tools/` were present when checked.
- Built: descriptor registry (four starter services), dialect adapters (`gf`, `gp`, `ab`, `aa`, `bare`), policy engine, single calls, health checks, `gw plan` (order, parallel waves, policy verdicts and estimated cost; executes nothing), FLX event emission and routing by gameplay concept.
- Not built (stubs or specified only): `gw run` (orchestration; currently `UNKNOWN_COMMAND`), `gw serve` and `gw mcp` (return `NOT_IMPLEMENTED`; roadmap P3).
- Verified by running: `gw mechanics parry` resolves `gm:action.defense.parry` to game-factory `combat3d.validate` and `combat3d.simulate`; `gw plan` over the Pallet Runner example factory returns 12 stations in 4 waves.

## CLI and entry points

- `gw services [--gm <concept>]`, `gw mechanics [<concept>]`, `gw describe <svc>[.<cap>]`, `gw call <svc>.<cap> [--input JSON|@file] [--mode fake|offline|real] [--max-cost USD] [--approve ...]`, `gw health [svc]`, `gw plan <factory.json>`; `gw serve` and `gw mcp` are stubs.
- The default mode is `fake`. `real` needs `--approve <svc.cap>` and `--max-cost`. Commands are argv arrays with no shell; the child gets a scrubbed environment, keys only in `real` mode, redacted from returned output. A subsystem's native exit and error codes are kept in `error.details.native`.
- Env: `GW_POLICY`, `GW_SERVICES_DIR`, `GW_APPROVE`, `GW_FACTORY`, and `GAME_FACTORY_CMD`, `GAME_PIPELINE_CMD`, `AUDIO_BUILD_CMD`, `AI_AUDIO_CMD` overrides. Exit codes 0/1/2/3/4. `npm run verify` is the gate.

## Key docs

Start with `SPEC/README.md` (descriptor format, dialect mapping tables, routing and policy, orchestration, threat model, roadmap).

- [`README.md`](https://github.com/bilGameForge/game-factory-gateway/blob/HEAD/README.md)
- [`SPEC/README.md`](https://github.com/bilGameForge/game-factory-gateway/blob/HEAD/SPEC/README.md)
- [`AGENTS.md`](https://github.com/bilGameForge/game-factory-gateway/blob/HEAD/AGENTS.md)

_These links start working once the repo is pushed._

## Integration points

- **Subsystems**: service descriptors under `services/` (game-factory, game-pipeline, audio-build, ai-audio); descriptors found in a game repo (`.gw/services/`) are ignored unless `--trust-project`.
- **Lines**: emits `flx.event` JSONL with the `gw` pack event types `gw:job.dispatched`, `gw:job.completed`, `gw:approval.requested`, `gw:approval.granted`, `gw:budget.exceeded` and `gw:policy.denied`; `flx:dependsOn` edges run the source station first. Pinned copy of FLX in `vendor/flx/` (`scripts/sync-flx.mjs`, with a drift check).
- **secret-keeper**: real-mode credentials; descriptors name the secrets per mode.
- **Routing by mechanic**: `gw mechanics` finds the capability that implements a `gm:` concept.

## Checkpoint and handoff

None; see `docs/` for operator notes. Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

The gateway never edits the systems behind it; it wraps them. Its SPEC proposes changes to those systems but makes none.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
