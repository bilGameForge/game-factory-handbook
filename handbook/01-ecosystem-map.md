# 01 Ecosystem map

One picture of every repo and the ways they talk to each other. Solid arrows are in use today. Dashed arrows are the FLX layer and secrets: built (P0) and committed locally in the new repos, specified in their `SPEC/` folders, but not yet adopted by the older repos.

## The big diagram

```mermaid
flowchart TB
  subgraph GAMES["Games"]
    SR["shinobi-rx<br/>3D, Godot 4.7"]
    PR["pallet-runner<br/>web Canvas2D"]
    PSR["pixel-shinobi-rx<br/>2D pixel, web"]
    AL["shinobi-rx-assets<br/>shared library"]
  end

  subgraph CORE["Factory core"]
    GF["game-factory<br/>capability registry, kits, skills"]
    GP["game-pipeline<br/>YAML asset pipeline"]
    AB["audio-build-subsys<br/>music, sfx, speech"]
    AA["ai-audio-pipeline<br/>Lyria stems, Godot wiring"]
  end

  subgraph FLXL["FLX layer (new)"]
    FL["game-factory-lines<br/>FLX format + visualizer"]
    GW["game-factory-gateway<br/>pipeline manager"]
    FM["game-factory-foreman<br/>personas, machinery, register"]
  end

  subgraph TRACK["Tracking"]
    GT["gantt-swarm-tracker<br/>.tracker/ + dashboard"]
    PS["plane-sync<br/>Plane PM"]
  end

  subgraph ONTO["Ontology tooling"]
    OGV["ontology-graph-visualizer<br/>4-tier Scene IR"]
    OL["OntoLogic<br/>FOL DSL to OWL/SHACL"]
  end

  SK["secret-keeper<br/>skeeper"]

  GF -- "scaffold, kits, skills, sync" --> SR
  GF -- "scaffold --web, kits, sprites" --> PR
  GF -- "scaffold --web, kits" --> PSR
  AL -- "hash-locked assets" --> SR
  AL -- "hash-locked assets" --> PR
  PR -- "unlock drop files" --> SR
  PR -. "Neo rig reused" .-> PSR

  GF -- "pipeline.* capabilities" --> GP
  GP -- "audio_bank, tts nodes" --> AB
  AA -. "optional Godot audio wiring" .-> SR

  GW -. "capability calls (envelope + policy)" .-> GF
  GW -. "capability calls" .-> GP
  GW -. "capability calls" .-> AB
  GW -. "capability calls" .-> AA
  GW -. "FLX events (.flx/events)" .-> FL
  FM -. "FLX records (.flx/records)" .-> FL
  FM -. "ingest LEARNINGS, machinery catalog" .-> GF
  GT -. "adapter: tracker events to FLX" .-> FL
  GP -. "adapter: events.jsonl to FLX" .-> FL
  AB -. "adapter: build report to FLX" .-> FL
  FL -. "Scene IR export" .-> OGV
  FL -. "optional .logic export" .-> OL
  FL -. "examples: flx.game mechanics model" .-> SR
  FL -. "examples: flx.game mechanics model" .-> PR

  GT -- ".tracker/ protocol, reused by swarm/" --> GF
  GT -- "external_id tasks" --> PS
  SK -. "exec injection, no values shown" .-> GW
  SK -. "keys for Meshy, Gemini, Plane" .-> GF
  SK -. "GEMINI_API_KEY" .-> AB
  SK -. "GEMINI_API_KEY" .-> AA
  SK -. "PLANE_API_KEY" .-> PS
```

## Reading the diagram

### 1. Build-time: factory core to games

[game-factory](02-repos/game-factory.md) scaffolds a game (`factory new <dir> "<Title>" [--web]`), supplies kits and skills, and `factory sync` refreshes a game's copy of the tooling. Games own their rules; the factory owns the reusable parts. Shared art comes from [shinobi-rx-assets](02-repos/shinobi-rx-assets.md) through a hash-locked library. [pallet-runner](02-repos/pallet-runner.md) and [shinobi-rx](02-repos/shinobi-rx.md) are linked by **unlock drop files**: Pallet Runner writes them and Shinobi Rx reads them with strict limits on untrusted files.

### 2. Asset and audio pipelines

[game-pipeline](02-repos/game-pipeline.md) reads a YAML manifest and runs cached, cost-capped stages. Its `audio_bank` and `tts_speech` stages call [audio-build-subsys](02-repos/audio-build-subsys.md). game-factory exposes `pipeline.nodes|validate|plan|run` capabilities that shell to game-pipeline. [ai-audio-pipeline](02-repos/ai-audio-pipeline.md) generates Lyria music and stems and wires them into Godot projects without destroying existing import settings.

### 3. Capability calls through the gateway

[game-factory-gateway](02-repos/game-factory-gateway.md) (`gw`) is an API gateway for the factory. Each subsystem is a *service* with a descriptor. The four subsystems speak four different dialects (envelope or bare JSON, different exit codes, different error shapes); the gateway normalises them to the game-factory envelope `{ok,data,error,next}` and exit codes 0/1/2/3/4, applies policy (risk class, cost caps, approvals) and emits FLX events for every call.

### 4. FLX events, records and the visualizer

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
| foreman | lines | `flx.record` with an `x_fm` payload, vendored FLX pinned to lines `f40eb36` | built (P0) |
| lines | ontology-graph-visualizer | `flx export scene-ir` | built (P0) |
| lines | OntoLogic | optional `.logic` export | later phase |
| secret-keeper | any CLI | `skeeper exec` injection; optional foreman-style records | built, local |
| foreman | game-factory | ingest of `docs/LEARNINGS*.md` | built (dry-run seed example) |
| tracker, game-factory skills | lines | dual-write, `flx.validate` capabilities | proposed in lines `SPEC/09` |

Status checked against each repo's README, `SPEC/` and CLI on 2026-12-20; the new repos are not yet pushed to GitHub.

## Related

- [Repo pages](02-repos/README.md)
- [FLX and ontologies](03-flx-and-ontologies.md)
- [Build report with sequence diagrams](../reports/2026-12-20-build-report.md)
