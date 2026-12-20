# game-factory-gateway

> Pipeline manager: an API gateway / service mesh for factory subsystems with policy, normalised envelopes and FLX events.

| | |
|---|---|
| GitHub | [bsommers/game-factory-gateway](https://github.com/bsommers/game-factory-gateway) (planned; not published yet) |
| Local sibling | `game-factory-gateway` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `game-factory-gateway` |
| Role | gateway |
| Status | building (as of 2026-12-20) |
| Visibility | unpublished |
| Owner persona | foreman (see [05](../05-agents-and-sessions.md#personas)) |
| Checkpoint | None yet; the repo has no commits. |

## Purpose

The **pipeline manager**: for the factory, what an API gateway or service mesh is for microservices. A service registry, envelope and exit-code normalisation across the four subsystem dialects, routing, policy (risk, cost caps, budgets, approvals), cross-subsystem job orchestration over an FLX factory graph, and FLX event emission.

## Status

- Building (2026-12-20). Local only, no commits yet. On disk: service descriptors for `game-factory`, `game-pipeline`, `audio-build` and `ai-audio`; `service.v1` and `policy.v1` schemas; source modules for argv templating, dialects, envelope, FLX emit, policy, redaction, registry, plan and run; tests for dialects, call, registry, policy, argv-run, plan and flx-emit. `serve` and `mcp` surfaces are roadmap items.

## CLI and entry points

- `gw services [--gm <concept>]`, `gw mechanics [<concept>]` (route by `gm` concept), `gw describe <svc>[.<cap>]`, `gw call <svc>.<cap> --input JSON [--mode fake|offline|real] [--max-cost USD] [--approve ...]`, `gw health`, `gw plan <factory.json>` (topological order plus policy verdicts, executes nothing).
- Env: `GW_POLICY`, `GW_SERVICES_DIR`, `GW_APPROVE`, `GW_FACTORY`, `<SERVICE>_CMD` overrides. Exit codes 0/1/2/3/4.

## Key docs

Design: the `SPEC/` folder once published.

- [`README.md`](https://github.com/bsommers/game-factory-gateway/blob/HEAD/README.md)
- [`SPEC/README.md`](https://github.com/bsommers/game-factory-gateway/blob/HEAD/SPEC/README.md)
- [`AGENTS.md`](https://github.com/bsommers/game-factory-gateway/blob/HEAD/AGENTS.md)

_These links start working once the repo is published._

## Integration points

- **Subsystems**: calls the four CLIs through descriptors; secrets are declared per service and per mode, never logged (`redact`).
- **Lines**: emits `flx.event` lines; vendors the FLX schemas and validator (`sync-flx` script and a drift check).
- **secret-keeper**: real-mode calls obtain credentials via exec injection.
- **Routing by mechanic**: `gw mechanics` finds the capability that implements a `gm:` concept.

## Checkpoint and handoff

None yet; the repo has no commits. Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

The gateway never edits the systems behind it; it wraps them.

<!-- refresh-after: game-factory-gateway -->
Refresh this page once `game-factory-gateway` has a published `SPEC/` and README: re-check the CLI list, the status and the integration points.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
