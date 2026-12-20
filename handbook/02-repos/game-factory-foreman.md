# game-factory-foreman

> Personas, machinery catalog and the central register of operations, pitfalls, learnings and decisions as FLX records.

| | |
|---|---|
| GitHub | [bsommers/game-factory-foreman](https://github.com/bsommers/game-factory-foreman) (planned; not published yet) |
| Local sibling | `game-factory-foreman` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `game-factory-foreman` |
| Role | foreman |
| Status | building (as of 2026-12-20) |
| Visibility | unpublished |
| Owner persona | foreman (see [05](../05-agents-and-sessions.md#personas)) |
| Checkpoint | None yet; the repo has no commits. |

## Purpose

The **foreman, designer and other personas, plus the machinery catalog**, and the central **register** where operations, pitfalls, learnings, improvements, decisions and incidents are recorded as FLX `flx.record` documents for analysis and management reports. Ingests existing `docs/LEARNINGS*.md` prose.

Six personas: **foreman** (runs the floor, dispatches work, enforces gates, logs operations and incidents), **designer** (owns game, level and art direction, the `flx.game` model, and acceptance), **machinist** (maintains repos and tools, turns repeated pain into tools), **inspector** (checks work, hunts regressions, independently verifies fixes), **analyst** (mines the register, proposes improvements, writes reports), **manager** (consumes reports and KPIs, approves decisions, budgets and priorities).

## Status

- Building (2026-12-20). Local only, no commits yet. On disk: six `personas/*.persona.json`, 21 `machinery/*.machine.json` descriptors (the factory repos, historical games such as arthurian, catxzzon, cheesemageddon, pawfall, clubpharmacy, rat-ops and dumb-bunny, and the new repos), `fm` vocab, persona and machine schemas, and source for catalog, ingest, lifecycle, register, taxonomy and reports.

## CLI and entry points

- `foreman record <type> --title T [--tags ...] [--severity S] [--scope repo=...]`, `list`, `show`, `supersede`, `transition`, `ingest learnings <file.md...>`, `index`, `report [--since 7d] [--format md|json]`, `validate`, `machinery [id]`, `personas [id]`.
- Every command takes `--json`; exit 0/1/2/3/4. Records are append-only: an update is a new record that supersedes the old.

## Key docs

Design: the `SPEC/` folder once published.

- [`README.md`](https://github.com/bsommers/game-factory-foreman/blob/HEAD/README.md)
- [`SPEC/README.md`](https://github.com/bsommers/game-factory-foreman/blob/HEAD/SPEC/README.md)
- [`AGENTS.md`](https://github.com/bsommers/game-factory-foreman/blob/HEAD/AGENTS.md)

_These links start working once the repo is published._

## Integration points

- **Lines**: vendored FLX validator; records live in `.flx/records/<writer>.jsonl`.
- **game-factory**: ingests `docs/LEARNINGS*.md`; the Designer persona owns `flx.game` and a proposed `mechanics.check`.
- **Gateway**: the foreman persona dispatches work through it.

## Checkpoint and handoff

None yet; the repo has no commits. Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

See [05 Agents and sessions](../05-agents-and-sessions.md) for how personas are used day to day.

<!-- refresh-after: game-factory-foreman -->
Refresh this page once `game-factory-foreman` has a published `SPEC/` and README: re-check the CLI list, the status and the integration points.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
