# gantt-swarm-tracker

> Zero-dependency swarm tracker: Gantt dashboard, agent cards, token and cost analytics over the .tracker/ protocol.

| | |
|---|---|
| GitHub | [bsommers/gantt-swarm-tracker](https://github.com/bsommers/gantt-swarm-tracker) |
| Local sibling | `../gantt-swarm-tracker` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `gantt-swarm-tracker` |
| Role | tracking |
| Status | active (as of 2026-12-20) |
| Visibility | public |
| Owner persona | foreman (see [05](../05-agents-and-sessions.md#personas)) |
| Checkpoint | None checked in; the repo is stable. |

## Purpose

Zero-dependency local web tracker for agent swarms: a collapsible parallel Gantt timeline, agent swarm cards with model routing (Claude, Gemini, GPT-OSS), token and cost analytics (version-aware pricing), a Claude Code token collector, a live MP4 progress video replay and generative agent-activity music.

It is the origin of the **`.tracker/` protocol** that every swarm uses: `plan.json {project, phases[], agents[]}`, `events/<agentId>.jsonl` lines `{t, agent, state: start|progress|done|blocked|failed|note, pct, msg}`, and `checks/<name>.json {name, status: pass|fail|running|skip, detail, t}`. One writer per file; the dashboard serves SSE (port 4780 by default).

## Status

- Node ESM, branch `main` at `e2402ab`, clean tree, last commit 2026-12-10, public. `package.json` declares the MIT license (the other repos are Apache-2.0).

## CLI and entry points

- `gantt-tracker` (dashboard server), `gantt-track` (append events), `gantt-record` (video), `gantt-claude-tokens`, `gantt-song`. `npm test` runs `node --test`.

## Key docs

`PROTOCOL.md` defines the file protocol; the README documents the dashboard.

- [`README.md`](https://github.com/bsommers/gantt-swarm-tracker/blob/HEAD/README.md)
- [`PROTOCOL.md`](https://github.com/bsommers/gantt-swarm-tracker/blob/HEAD/PROTOCOL.md)

## Integration points

- **game-factory**: `swarm/` reuses the protocol (`swarm plan`, `swarm track`).
- **Lines**: an adapter maps tracker states to FLX canonical states (`start` and `progress` to `running`, `done` to `succeeded`, `blocked`, `failed`, `note` to no change).
- **plane-sync**: tasks carry an `external_id` such as `<repo>:agent-task:<key>`.

## Checkpoint and handoff

None checked in; the repo is stable. Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

FLX is designed to be a superset of what the tracker records, not a replacement for it.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
