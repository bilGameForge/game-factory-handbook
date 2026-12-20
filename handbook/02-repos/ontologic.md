# OntoLogic

> Haskell first-order-logic DSL that compiles one ontology into OWL, SHACL, JSON Schema and code; later target for FLX core vocab.

| | |
|---|---|
| GitHub | [bsommers/OntoLogic](https://github.com/bsommers/OntoLogic) |
| Local sibling | `../ontology/OntoLogic` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `ontologic` |
| Role | ontology |
| Status | active (as of 2026-12-20) |
| Visibility | public |
| Owner persona | machinist (see [05](../05-agents-and-sessions.md#personas)) |
| Checkpoint | `docs/CHECKPOINT.md` and `docs/HANDOFF.md`. |

## Purpose

A first-order-logic DSL (`.logic`) and multi-target compiler written in Haskell. Write an ontology once, check consistency with Z3, CVC5 or Vampire, then compile it to TypeScript/Zod, OWL, SHACL, JSON Schema, database schemas, knowledge-graph formats and diagrams. Includes a REPL and an LSP.

## Status

- Public at `bsommers/OntoLogic`. The local checkout's `origin` points at a private archive repo; branch `feat/v1.9-p0-corpus` at `de14821`, one uncommitted entry. Last commit 2026-12-05.

## CLI and entry points

- `stack build`; `stack exec ontologic-exe -- -i examples/smart_factory.logic -t lint|solve|ts -o <dir>`; `--repl`.

## Key docs

See `docs/purpose.md` and the quickstart in `docs/user-guide/`.

- [`README.md`](https://github.com/bsommers/OntoLogic/blob/HEAD/README.md)
- [`docs/purpose.md`](https://github.com/bsommers/OntoLogic/blob/HEAD/docs/purpose.md)
- [`docs/user-guide/quickstart.md`](https://github.com/bsommers/OntoLogic/blob/HEAD/docs/user-guide/quickstart.md)

## Integration points

- **Lines (later phase)**: export the FLX core vocab to `.logic` so the format can be checked with a solver and compiled to other targets.

## Checkpoint and handoff

`docs/CHECKPOINT.md` and `docs/HANDOFF.md`. Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

The catalog id is lowercase `ontologic`; the GitHub repo name is `OntoLogic`.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
