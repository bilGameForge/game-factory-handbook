# game-factory-lines

> Owns FLX (Factory Line eXchange): vocab packs, factory graph, events, records, game model, validator and the factory-line visualizer.

| | |
|---|---|
| GitHub | [bsommers/game-factory-lines](https://github.com/bsommers/game-factory-lines) (planned; not published yet) |
| Local sibling | `game-factory-lines` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `game-factory-lines` |
| Role | format |
| Status | building (as of 2026-12-20) |
| Visibility | unpublished |
| Owner persona | machinist (see [05](../05-agents-and-sessions.md#personas)) |
| Checkpoint | None yet; the repo has no commits. |

## Purpose

The canonical home of **FLX (Factory Line eXchange, `flx/1`)**: JSON Schemas, vocabulary packs (ontology plus taxonomies), the factory graph, execution events, records, the game-mechanics model, a zero-dependency validator, adapters from existing tool output, and the **visualizer** that draws the factory lines per game, live. See [03 FLX and ontologies](../03-flx-and-ontologies.md).

## Status

- Building (2026-12-20). Local only, no commits yet. On disk already: `schemas/` (flx.vocab, factory, event, record, state, game, lock, plus `flx.context.jsonld`), `vocab/` with eight packs (`flx`, `gf`, `gp`, `ab`, `aa`, `fm`, `gw`, `gm`), a validator, Scene IR export, adapters, `examples/` game models for `pallet-runner` and `shinobi-rx`, a `web/` folder for the visualizer, and the `flx` CLI. `SPEC/` was still empty when this page was written.
- Not yet on GitHub; the catalog URL is the planned name.

## CLI and entry points

- `flx validate <file|dir>...`, `flx project <dir>` (events to a `flx.state` document), `flx adapt <tracker|game-pipeline|audio-build> <path>`, `flx export scene-ir <factory.json>`, `flx game coverage <game.json> [--strict]`, `flx init [dir]`, and `flx serve` (visualizer, planned on 127.0.0.1:4790).
- Shared conventions: `--json`, envelope `{ok,data,error,next}`, exit 0/1/2/3/4.

## Key docs

Canonical FLX definition: the `SPEC/` folder once published.

- [`README.md`](https://github.com/bsommers/game-factory-lines/blob/HEAD/README.md)
- [`SPEC/README.md`](https://github.com/bsommers/game-factory-lines/blob/HEAD/SPEC/README.md)
- [`AGENTS.md`](https://github.com/bsommers/game-factory-lines/blob/HEAD/AGENTS.md)

_These links start working once the repo is published._

## Integration points

- **Everything writes FLX here**: gateway emits events, foreman writes records, adapters convert tracker, game-pipeline and audio-build output.
- **ontology-graph-visualizer**: Scene IR export. **OntoLogic**: optional `.logic` export (later).
- **Games**: `examples/shinobi-rx/game.json` and `examples/pallet-runner/game.json` apply the `gm` ontology to real code.

## Checkpoint and handoff

None yet; the repo has no commits. Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

FLX has one canonical definition, here. The gateway and foreman vendor copies of the schemas and validator and check them for drift.

<!-- refresh-after: game-factory-lines -->
Refresh this page once `game-factory-lines` has a published `SPEC/` and README: re-check the CLI list, the status and the integration points.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
