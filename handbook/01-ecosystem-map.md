# 01 Ecosystem map

One picture of every repo and the ways they talk to each other. Solid arrows are in use today. Dashed arrows are the FLX layer and secrets: built (P0) and committed locally in the new repos, specified in their `SPEC/` folders, but not yet adopted by the older repos.

## The big diagram

![Ecosystem map of all catalog repos grouped by role](../docs/diagrams/ecosystem/01_ecosystem_map.svg)

*Figure 1: the ecosystem map, generated from `catalog/repos.json`.* ([PNG](../docs/diagrams/ecosystem/01_ecosystem_map.png), source: `docs/diagrams/ecosystem/01_ecosystem_map.py`)

## Reading the diagram

### 1. Build-time: factory core to games

[game-factory](02-repos/game-factory.md) scaffolds a game (`factory new <dir> "<Title>" [--web]`), supplies kits and skills, and `factory sync` refreshes a game's copy of the tooling. Games own their rules; the factory owns the reusable parts. Shared art comes from [shinobi-rx-assets](02-repos/shinobi-rx-assets.md) through a hash-locked library. [pallet-runner](02-repos/pallet-runner.md) and [shinobi-rx](02-repos/shinobi-rx.md) are linked by **unlock drop files**: Pallet Runner writes them and Shinobi Rx reads them with strict limits on untrusted files.

### 2. Asset and audio pipelines

[game-pipeline](02-repos/game-pipeline.md) reads a YAML manifest and runs cached, cost-capped stages. Its `audio_bank` and `tts_speech` stages call [audio-build-subsys](02-repos/audio-build-subsys.md). game-factory exposes `pipeline.nodes|validate|plan|run` capabilities that shell to game-pipeline. [ai-audio-pipeline](02-repos/ai-audio-pipeline.md) generates Lyria music and stems and wires them into Godot projects without destroying existing import settings.

### 3. Capability calls through the gateway

![Gateway in front of the services](../docs/diagrams/ecosystem/03_gateway_in_front.svg)

*Figure 3: the gateway in front of the services.* ([PNG](../docs/diagrams/ecosystem/03_gateway_in_front.png), source: `docs/diagrams/ecosystem/03_gateway_in_front.py`)


[game-factory-gateway](02-repos/game-factory-gateway.md) (`gw`) is an API gateway for the factory. Each subsystem is a *service* with a descriptor. The four subsystems speak four different dialects (envelope or bare JSON, different exit codes, different error shapes); the gateway normalises them to the game-factory envelope `{ok,data,error,next}` and exit codes 0/1/2/3/4, applies policy (risk class, cost caps, approvals) and emits FLX events for every call.

### 4. FLX events, records and the visualizer

![FLX data flow across repos](../docs/diagrams/flx/02_flx_data_flow.svg)

*Figure 2: FLX data flow from writers to the projection and consumers.* ([PNG](../docs/diagrams/flx/02_flx_data_flow.png), source: `docs/diagrams/flx/02_flx_data_flow.py`)


[game-factory-lines](02-repos/game-factory-lines.md) owns the **FLX** format. Writers append to `.flx/events/<writer>.jsonl` (what happened on the line) or `.flx/records/<writer>.jsonl` (foreman and management records). Adapters convert existing outputs (tracker events, game-pipeline `events.jsonl`, audio-build reports) into FLX. A derived *state projection* feeds the visualizer, which draws the factory lines per game, live. Vocab packs export to the [ontology-graph-visualizer](02-repos/ontology-graph-visualizer.md) Scene IR; an optional export targets [OntoLogic](02-repos/ontologic.md) `.logic` files.

### 5. Foreman, personas and the register

[game-factory-foreman](02-repos/game-factory-foreman.md) holds the personas (foreman, designer, machinist, inspector, analyst, manager), the machinery catalog (the repos and tools themselves), and the central **register** of operations, pitfalls, learnings, improvements and decisions as FLX records. It ingests existing `docs/LEARNINGS*.md` prose.

### 6. Tracking

[gantt-swarm-tracker](02-repos/gantt-swarm-tracker.md) is the origin of the `.tracker/` protocol (plan, per-agent event streams, checks) and the live dashboard. [plane-sync](02-repos/plane-sync.md) mirrors git, agent and GitHub activity into a self-hosted Plane instance. FLX does not replace them; adapters read `.tracker/` and map it to FLX canonical states.

### 7. Secrets

[secret-keeper](02-repos/secret-keeper.md) (`skeeper`) stores credentials locally and **injects them into a child process's environment** so agents run commands without seeing values. See [06 Secrets](06-secrets.md).

## Data flows by format

```mermaid
flowchart LR
  subgraph native["Native formats today"]
    T[".tracker/events/*.jsonl<br/>start|progress|done|blocked|failed|note"]
    P["build/events.jsonl<br/>run_start, stage_done, cost..."]
    A["audio build report<br/>built|skipped|failed"]
    L["docs/LEARNINGS*.md<br/>prose"]
  end
  subgraph flx["FLX flx/1"]
    E[".flx/events/*.jsonl<br/>flx.event"]
    R[".flx/records/*.jsonl<br/>flx.record"]
    F[".flx/factory.json<br/>flx.factory"]
    G[".flx/game.json<br/>flx.game"]
    S["flx.state<br/>derived projection"]
  end
  T -- adapter --> E
  P -- adapter --> E
  A -- adapter --> E
  L -- foreman ingest --> R
  E --> S
  F --> S
  S --> V["visualizer"]
  R --> REG["foreman register + reports"]
  G --> V
  G --> REG
```

## Integration summary

| From | To | Mechanism | Status |
|---|---|---|---|
| game-factory | games | `factory new`, `factory sync`, kits, skills | in use |
| game-factory | game-pipeline | `pipeline.*` capabilities shelling to the Python CLI | on branch `feat/game-pipeline-capabilities` |
| game-pipeline | audio-build-subsys | `audio_bank` and `tts_speech` node types | in use |
| shinobi-rx-assets | shinobi-rx, pallet-runner | hash-locked asset library | in use |
| pallet-runner | shinobi-rx | unlock drop files in `out/unlocks` or `SHINOBI_UNLOCKS_DIR` | in use |
| gateway | subsystems | service descriptors, dialect normalisation, policy (`gw call`, `gw plan`) | built (P0); `gw run`, `serve`, `mcp` are stubs |
| gateway, adapters | lines | `.flx/events/*.jsonl` (`gw:job.*`, `gw:approval.*`, ...) and `flx adapt` | built (P0) |
| foreman | lines | `flx.record` with an `x_fm` payload, vendored FLX pinned to lines `b35cac3` | built (P0) |
| lines | ontology-graph-visualizer | `flx export scene-ir` | built (P0) |
| lines | OntoLogic | optional `.logic` export | later phase |
| secret-keeper | any CLI | `skeeper exec` injection; optional foreman-style records | built, local |
| foreman | game-factory | ingest of `docs/LEARNINGS*.md` | built (dry-run seed example) |
| tracker, game-factory skills | lines | dual-write, `flx.validate` capabilities | proposed in lines `SPEC/09` |

Status checked against each repo's README, `SPEC/` and CLI on 2026-12-20; lines, gateway and foreman are pushed (public); secret-keeper is pending (private).

## Related

- [Repo pages](02-repos/README.md)
- [FLX and ontologies](03-flx-and-ontologies.md)
- [Build report with sequence diagrams](../reports/2026-12-20-build-report.md)
