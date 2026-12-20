# ontology-graph-visualizer

> 3D four-tier ontology visualizer and authoring studio; its Scene IR is the export target of FLX vocab packs.

| | |
|---|---|
| GitHub | [bsommers/ontology-graph-visualizer](https://github.com/bsommers/ontology-graph-visualizer) |
| Local sibling | `../graphics/ontology-graph-visualizer` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `ontology-graph-visualizer` |
| Role | ontology |
| Status | active (as of 2026-12-20) |
| Visibility | public |
| Owner persona | analyst (see [05](../05-agents-and-sessions.md#personas)) |
| Checkpoint | `docs/CHECKPOINT.md`. |

## Purpose

Interactive 3D visualization and authoring studio for multi-graph knowledge architectures organised in a **four-tier ontology**: Tier 1 BFO, Tier 2 middle (CCO, IAO, SWO, PROV-O, D3FEND), Tier 3 domain ontologies and SHACL, Tier 4 live operational knowledge graphs. Stacked plates, crown and roots flip, click-to-link editing, undo history and lossless `stack-1.0.0` and Turtle round-trips.

Its **Scene IR** (`{schemaVersion:"1.0.0", id, title, graphs[{id,label,tier}], nodes[{id,uri?,label,tier,graphId,kind?}], edges[{id,source,target,predicate}]}`, tiers `bfo|middle|domain|instance`) is the export target for FLX vocab packs.

## Status

- TypeScript, Vite, pnpm. Branch `main` at `9c63653`, public, last commit 2026-12-20; four uncommitted entries.

## CLI and entry points

- `pnpm install`, `pnpm dev`, `pnpm test`; see the README for scripts. Not a factory CLI: it is a human-facing app.

## Key docs

See the README, `docs/architecture.md` and `docs/SPEC.md`.

- [`README.md`](https://github.com/bsommers/ontology-graph-visualizer/blob/HEAD/README.md)
- [`AGENTS.md`](https://github.com/bsommers/ontology-graph-visualizer/blob/HEAD/AGENTS.md)
- [`docs/architecture.md`](https://github.com/bsommers/ontology-graph-visualizer/blob/HEAD/docs/architecture.md)
- [`docs/SPEC.md`](https://github.com/bsommers/ontology-graph-visualizer/blob/HEAD/docs/SPEC.md)

## Integration points

- **Lines**: `src/export/scene-ir.mjs` exports any FLX vocab pack (classes, properties, taxonomy concepts) to Scene IR, preserving the tiers.
- **OntoLogic**: shares the ontology-first approach; an optional `.logic` export from FLX is a later phase.

## Checkpoint and handoff

`docs/CHECKPOINT.md`. Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

It is not part of the factory runtime, which is why the catalog sets `expects_backlink: false`.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
