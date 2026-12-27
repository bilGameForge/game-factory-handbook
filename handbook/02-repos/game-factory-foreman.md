# game-factory-foreman

[Console handoff](../10-factory-console.md) — Pairs Designer acceptance with Foreman task and target checks.

> Personas, machinery catalog and the central register of operations, pitfalls, learnings and decisions as FLX records.

| | |
|---|---|
| GitHub | [bilGameForge/game-factory-foreman](https://github.com/bilGameForge/game-factory-foreman) (public, pushed 2026-12-20) |
| Local sibling | `game-factory-foreman` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `game-factory-foreman` |
| Role | foreman |
| Status | active (as of 2026-12-20) |
| Visibility | public |
| Owner persona | foreman (see [05](../05-agents-and-sessions.md#personas)) |
| Last verified | `c6bf4ec`, 99 node tests, 0 fail (2026-12-20) |
| Checkpoint | None; see `docs/` for notes. |

## Purpose

The **foreman, designer and other personas, plus the machinery catalog**, and the central **register** where operations, pitfalls, learnings, improvements, decisions and incidents are recorded as FLX `flx.record` documents for analysis and management reports. It ingests existing `docs/LEARNINGS*.md` prose.

Six personas: **foreman** (runs the floor, dispatches work, enforces gates, logs operations and incidents), **designer** (owns game, level and art direction, the `flx.game` model and acceptance), **machinist** (maintains repos and tools, turns repeated pain into tools), **inspector** (checks work and independently verifies fixes; only an inspector verifies a fix), **analyst** (mines the register, proposes improvements, writes reports; never moves a status) and **manager** (consumes reports and KPIs, approves decisions, budgets and priorities).

## Status

- Version 0.1.0, a working skeleton. Two commits; HEAD `c6bf4ec` ("vendor FLX schemas, core + gm vocab from game-factory-lines b35cac3"). **99 tests pass** (`npm test`). Local only; planned as public. Clean tree when checked.
- Built and tested: the register (append-only records, one file per writer, order-independent index), the LEARNINGS ingester, reports (KPIs K1 to K8 and M9 to M16), the CLI, 21 machinery descriptors and the six personas. A seed example (`examples/seed-register/`) is the dry-run output of ingesting the existing LEARNINGS files.
- Not built: HTTP and MCP surfaces, Plane projection and the visualizer overlay (roadmap P4). The vendored FLX copy is pinned to lines `b35cac3` (see `vendor/flx/MANIFEST.json`); the README inside `vendor/flx/` still says "not synced yet", which is out of date.

## CLI and entry points

- `foreman record <type> --title T [--body ...] [--tags ...] [--severity S] [--scope repo=...] [--redact]`, `list`, `show <id>`, `supersede <id>`, `transition <id> <status>`, `ingest learnings <file.md...> [--dry-run]`, `index`, `report [--since 7d] [--format md|json]`, `validate [file.jsonl...]`, `machinery [id] [--check]`, `personas [id] [--check]`.
- Every command takes `--json`; exit 0/1/2/3/4. Records are append-only: an update is a new record that supersedes the old one. Records containing secrets, personal data, host names or private paths are refused, or rewritten with `--redact`.

## Key docs

Start with the README, then `SPEC/README.md`; the record shape is in `SPEC/04-register.md`.

- [`README.md`](https://github.com/bilGameForge/game-factory-foreman/blob/HEAD/README.md)
- [`SPEC/README.md`](https://github.com/bilGameForge/game-factory-foreman/blob/HEAD/SPEC/README.md)
- [`AGENTS.md`](https://github.com/bilGameForge/game-factory-foreman/blob/HEAD/AGENTS.md)

_These links start working once the repo is pushed._

## Integration points

- **Lines**: owns the `fm` pack (v1.3.0, with areas including gameplay and persona archetypes); lines bundles v1.2.0; vendored FLX validator and schemas. Foreman-specific data lives under the record's `x_fm` payload because the core record schema forbids unknown top-level fields. Records are written to `register/records/<writer>.jsonl` or a repo's `.flx/records/`.
- **game-factory**: ingests `docs/LEARNINGS*.md`; the machinery catalog lists it and 20 other repos and games.
- **Designer persona**: owns `.flx/game.json`; every Offense ability needs a Defense counter or a recorded Decision explaining why not; records can tag `gm:` concepts.
- **secret-keeper**: its optional FLX records follow the same `flx.record` shape.

## Checkpoint and handoff

None; see `docs/` for notes. Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

See [05 Agents and sessions](../05-agents-and-sessions.md) for how personas are used day to day. Nothing in this repo edits another repository; integration is proposed in its `SPEC/09-integration.md`.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
