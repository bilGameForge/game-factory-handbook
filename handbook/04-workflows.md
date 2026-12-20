# 04 Workflows

How a new game goes from an idea to something people can play, and which repo does what at each step. The steps are the same whether a human or an agent drives them; every tool has a CLI with `--json`.

## Overview

```mermaid
flowchart LR
  A["1 Idea and spec"] --> B["2 Scaffold"]
  B --> C["3 Kits and mechanics"]
  C --> D["4 Sprites / models"]
  D --> E["5 Assets"]
  E --> F["6 Audio"]
  F --> G["7 Pipeline run"]
  G --> H["8 Tracking"]
  H --> I["9 Foreman records"]
  I --> J["10 Verify and release"]
  J -->|feedback| A
```

## Step by step

| # | Step | Who and how | Repo |
|---|---|---|---|
| 1 | **Idea and spec.** Write a short spec (what and why), a contract-first plan, and pick the genre. Ask the guide: `factory guide route "<goal>"`. Decide the engine: Godot for 3D, web Canvas2D for small 2D. | Designer persona | [game-factory](02-repos/game-factory.md) |
| 2 | **Scaffold.** `factory new <dir> "<Title>" [--web] [--with kits=art,character]`. You get tests, a verify gate, `AGENTS.md`, the tracker and (web) a zero-dependency build and smoke test. | Machinist | game-factory |
| 3 | **Kits and mechanics.** Add kits with `factory call kits.add`. Name the mechanics in an `flx.game` model (`gm` concepts) and point each at the factory primitive that implements it (`spec/v4` combat3d, locomotion3d, ...). | Designer | game-factory, [lines](02-repos/game-factory-lines.md) |
| 4 | **Sprites and models.** 2D: the humanoid rig kit plus `tools/sprites.mjs` (contact sheet and checks). 3D: reference art through `image_to_3d` and Blender stages. | Machinist | game-factory, [game-pipeline](02-repos/game-pipeline.md) |
| 5 | **Assets.** Pull shared cast and looks from the hash-locked library; publish new reusable ones back. | Designer | [shinobi-rx-assets](02-repos/shinobi-rx-assets.md) |
| 6 | **Audio.** Plan first (free), then build with a cost cap: SFX, music and speech via the manifest; stems and Godot wiring if needed. | Machinist | [audio-build-subsys](02-repos/audio-build-subsys.md), [ai-audio-pipeline](02-repos/ai-audio-pipeline.md) |
| 7 | **Pipeline run.** `plan` (free, shows cost) then `run` in `fake`, `offline` or `real` mode; cached stages are never rebuilt or re-paid. | Foreman | game-pipeline, [gateway](02-repos/game-factory-gateway.md) |
| 8 | **Tracking.** Agents report to `.tracker/` (and `.flx/events/` as adapters land); the dashboard and visualizer show the live line; Plane mirrors it for planning. | Foreman, Manager | [gantt-swarm-tracker](02-repos/gantt-swarm-tracker.md), [plane-sync](02-repos/plane-sync.md) |
| 9 | **Foreman records.** Record operations, pitfalls, learnings and decisions as FLX records; the Analyst reports trends. | Foreman, Inspector, Analyst | [foreman](02-repos/game-factory-foreman.md) |
| 10 | **Verify and release.** The repo's gate (`npm run verify` or `scripts/verify.sh`), then package, Pages sync and release. Commit and push only when the owner asks. | Inspector, Manager | the game repo |

Throughout, the **checkpoint** file keeps the state of the work resumable by another session, and credentials come from [secret-keeper](06-secrets.md), not from files in the repo.

## Sequence: one factory run

How a station in a factory graph runs through the gateway (the target design: the subsystems and their CLIs exist today, the gateway and FLX emission are in build).

```mermaid
sequenceDiagram
  autonumber
  actor Agent as Agent / human
  participant GW as gateway (gw)
  participant SK as skeeper
  participant SUB as subsystem CLI
  participant FX as .flx/events
  participant VIS as visualizer
  participant FM as foreman register

  Agent->>GW: gw plan factory.json
  GW-->>Agent: topological order + policy verdicts (cost, risk, approvals)
  Agent->>GW: gw call game-pipeline.run --mode real --max-cost 1
  GW->>FX: flx:run.started, flx:station.state queued
  GW->>SK: need MESHY_API_KEY (real mode)
  SK-->>GW: value injected into child env only
  GW->>SUB: run (argv, no shell)
  SUB-->>GW: native output (dialect: bare JSON or envelope)
  GW->>GW: normalise to {ok,data,error,next}, map exit code
  GW->>FX: flx:station.state succeeded, flx:artifact.produced, flx:cost.incurred
  FX-->>VIS: state projection (per station, per line)
  GW-->>Agent: envelope + next[]
  Agent->>FM: foreman record learning / pitfall (if something surprised us)
```

## Recipes

### Add a sprite character to a web game

1. `factory call kits.add '{"project":".","kits":["character"]}'`
2. Build a spec on `humanoidSpec` (20x32, poses idle, run, climb, jump, stun).
3. `node tools/sprites.mjs <module> --bg '#1b1f27'` and fix SPEC, EMPTY, OPAQUE, MARGIN, PALETTE or CONTRAST failures. A dark outline vanishes on a dark stage; use the light default `#cfd8e6`.
4. Blit through `OffscreenCanvas`; keep the simulation untouched (render-only change).
5. Run the repo gate and re-sync the Pages site if there is one.

### Plan a paid build safely

1. `plan` first (free preview with cost).
2. Cap it: `--max-cost`, and for audio the per-process call limit.
3. Run one stage (`--stage <id>`) before the whole manifest.
4. Check the ledger (`build/ledger.jsonl`, audio records) and record any surprise with `foreman record pitfall`.

### Start a new game session after a break

1. Open the game repo; tell the agent to read its checkpoint and verify its claims (`git status -s`, the gate).
2. Check the [hub checkpoint](05-agents-and-sessions.md#checkpoints-and-handoffs) if the work crosses repos.
3. Run the gate before changing anything; a green baseline is your evidence.

## Pitfalls we have already hit

- Adding a capability to game-factory needs skill coverage, a `guide.index` refresh, `clients.generate` and a risk entry, or tests fail on drift.
- Bare `node --test test/` fails on game-factory's layout; use `npm test`.
- Changing level data or README in a Pages-backed game makes the site test fail until `site-src/sync.mjs` is re-run.
- A dark sprite outline disappears on a dark background; the contrast check catches this.

More of these live in each repo's `docs/LEARNINGS.md` and will accumulate in the foreman register.
