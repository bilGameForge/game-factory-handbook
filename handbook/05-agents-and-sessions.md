# 05 Agents and sessions

## Who does the work

Most of the factory's work is done by AI coding agents (Claude Code, Cursor agents, Gemini, others) coordinated by an orchestrator and, in the end, by the owner. Agents are first-class users: every tool has a CLI with `--json`, an `AGENTS.md`, and a skill or capability index.

| Mechanism | What it is | Where |
|---|---|---|
| `AGENTS.md` | Short, repo-local instructions for any agent (how to drive the repo, conventions, what not to touch) | every ecosystem repo; [this handbook's](../AGENTS.md) is meant to be pasted into the others |
| Skills | Markdown playbooks, indexed and routed by `factory guide route` | game-factory `skills/` (53 indexed) |
| Capabilities | The same actions as typed calls over CLI, HTTP and MCP | game-factory registry |
| Subagents | Short-lived workers launched for one task with a model tier | see model guidance below |
| Swarm | Several agents on one project with disjoint file ownership, reporting to `.tracker/` | game-factory `swarm/`, gantt-swarm-tracker |

### Model guidance

Cheap models for mechanical work, stronger models only where the risk is. In practice: Haiku-class for searches, mechanical edits and lint fixes; Sonnet-class for multi-file integration, debugging, review and all planning or research agents; Opus-class only for architecture or high-risk security audits. Subagents keep replies short. `factory guide route` suggests a tier per step.

## Personas

The [foreman repo](02-repos/game-factory-foreman.md) defines six personas. A persona is a role an agent or a human adopts: a mandate, inputs and outputs, what it may write, a cadence, authority limits, tool access and model guidance. Records carry `author.persona` so the register shows who recorded what.

| Persona | Mandate | Typical repos |
|---|---|---|
| **Foreman** | Runs the floor: dispatches work, watches the lines, enforces gates, logs operations and incidents | gateway, tracker |
| **Designer** | Owns game, level and art direction; owns the `flx.game` model; gives acceptance | shinobi-rx, pallet-runner, pixel-shinobi-rx, assets |
| **Machinist** | Maintains the machinery (repos and tools); turns repeated pain into tools | game-factory, pipelines, lines, secret-keeper |
| **Inspector** | Checks the work, hunts regressions, independently verifies fixes, records pitfalls | all gates |
| **Analyst** | Mines the register for trends, proposes improvements, produces reports | foreman, visualizer |
| **Manager** | Consumes reports and KPIs; approves decisions, budgets and priorities | plane-sync, reports |

Each repo page names its owner persona.

Each persona is this factory's name for a duty that every factory has, called its **archetype**: Manager is the *owner*, Designer the *director*, Foreman the *supervisor*, Machinist the *toolmaker*; Inspector and Analyst keep their names. The seventh archetype, *maker*, is the agent or tool bound to a station. A factory for another product keeps the archetypes and names its own personas. See the foreman's [persona specification](https://github.com/bilGameForge/game-factory-foreman/blob/main/SPEC/02-personas.md).

## Per-repo sessions

Work is split into **one agent session per repo**, so each session has a small context, a single set of conventions and a checkpoint it owns. On 2026-12-20 the hub work was split this way, in the [Bilterm](#bilterm) terminal multiplexer (one pane per session):

| Session | Launch from | First message |
|---|---|---|
| Pallet Runner | `pallet-runner/` | read `docs/CHECKPOINT.md` and verify its state claims |
| Shinobi Rx | `shinobi-rx/` | same |
| game-factory tools | the `game-factory` checkout | same |
| Pixel Shinobi Rx | `pixel-shinobi-rx/` | read `CHECKPOINT.md` |
| Hub / cross-repo | the Shinobi Rx hub folder | read the hub `docs/CHECKPOINT.md` |

Rules for cross-repo work: a session **reads** other repos freely but edits only its own; changes needed elsewhere are written down as a proposal (a `SPEC/` integration page or an issue) or done by that repo's session.

![Session and agent topology](../docs/diagrams/sessions/06_session_topology.svg)

*Figure 6: session topology.* ([PNG](../docs/diagrams/sessions/06_session_topology.png), source: `docs/diagrams/sessions/06_session_topology.py`)

### Bilterm

Bilterm is the terminal multiplexer used to run these sessions side by side, each in its own pane with its own working directory. It is operational tooling, not part of the published ecosystem, so this handbook does not catalogue it.

## Checkpoints and handoffs

A **checkpoint** is a short Markdown file that makes a session resumable by a fresh agent.

- Location: `docs/CHECKPOINT.md` in most repos (`CHECKPOINT.md` at the root of pixel-shinobi-rx). Some are git-ignored on purpose (`docs/` is the Pages root in pallet-runner; shinobi-rx keeps its local). game-factory's is tracked.
- Front matter: `status`, `next`, `depends`.
- Contents: state (branch and HEAD, clean or not), decisions in the user's words, dead ends, evidence (test counts), gotchas, background processes, and the **exact next command**.
- Resume: start a **new chat** and say "read the checkpoint and verify its state claims"; do not trust it blindly, run `git status -s` and the gate.
- Refresh at every phase or commit boundary, and before the context window gets large. A `docs/HANDOFF.md` carries the longer narrative when needed.
- Never commit or push as part of a checkpoint unless the owner asked.

The hub checkpoint lists the per-repo checkpoints and what is uncommitted where, so one read tells a new session what to open next.

## Context discipline

Past about 70% of a model's context window, a session becomes unreliable. The rule is: finish the small request, write the checkpoint and handoff, stop, and ask for a fresh chat. Do not start the next piece of work in an overloaded session.

## How agents keep the handbook current

Any agent that changes a repo's **purpose, CLI or status** updates that repo's page in this handbook and, if it is a new repo, adds a catalog entry. The wording to paste into a repo's `AGENTS.md` is in [../AGENTS.md](../AGENTS.md). See [09 Maintenance](09-maintenance.md).
