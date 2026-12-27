# 03 FLX and ontologies

**FLX** (Factory Line eXchange, `flx/1`) is the shared, extensible format in which every user of the factory (AI agents, humans, IDEs, CI) tracks pipeline progress, describes a factory graph, records operational learnings and models the game being built. It gives persistence and one common view across tools that previously each had their own state format.

> **Canonical definition:** the `SPEC/` folder of [game-factory-lines](02-repos/game-factory-lines.md) (normative: `SPEC/02-flx-format.md`; vocab and the four tiers: `SPEC/03`; game mechanics: `SPEC/07`). This page is a summary for orientation, checked against lines `b35cac3` on 2026-12-20. If it disagrees with the SPEC, the SPEC wins (and the SPEC itself says the schemas and tests win over its prose).

## Why a common format

| System | Native state | Problem |
|---|---|---|
| gantt-swarm-tracker | `.tracker/events/*.jsonl` with `start/progress/done/blocked/failed/note` | agents only; no cost, no artifacts |
| game-pipeline | `build/events.jsonl`, epoch-float times, `CACHED/BUILT/...` | different time and state vocabulary |
| audio-build-subsys | report `built/skipped/failed`, bare JSON | no events, no envelope |
| ai-audio-pipeline | exit code only, UPPER_CASE errors | no progress model |
| `docs/LEARNINGS*.md` | prose | cannot be queried or trended |

FLX maps each of these to one canonical vocabulary, so a single visualizer and a single register can read them all.

## Core decisions

- **Encoding**: JSON documents plus JSONL streams. Every document and line carries `"flx": 1`.
- **Schemas**: JSON Schema 2020-12 in `schemas/` of the lines repo; validation is implemented zero-dependency (a subset, like game-factory's `schema.mjs`) so every repo stays zero-dependency Node ESM.
- **Linked data**: optional JSON-LD `@context` so any document maps to RDF.
- **IDs**: terms are CURIEs `prefix:local` (`flx:Station`, `gp:image_to_3d`, `ab:sfx`, `fm:Pitfall`, `gm:Ability`). Entity ids are lowercase `^[a-z][a-z0-9_.-]{0,127}$`; event and record ids are ULIDs.
- **Time**: ISO-8601 UTC with `Z`. Adapters convert epoch and offset times.
- **Storage in a game repo**: `.flx/factory.json`, `.flx/game.json`, `.flx/vocab.lock.json`, `.flx/events/<writer>.jsonl`, `.flx/records/<writer>.jsonl`. Append-only, one writer per file, exactly like `.tracker/`.

## Document kinds

| `kind` | What it is | Written by |
|---|---|---|
| `flx.vocab` | A vocabulary pack: classes (tiered), properties, SKOS-like taxonomies, state mappings | pack owners; core in lines |
| `flx.factory` | The factory graph for one game: lines, stations, ports, edges, artifacts | designers, agents |
| `flx.event` | Something that happened (JSONL): run started, station state, progress, artifact produced, cost, check, note, gameplay event | gateway, adapters, agents |
| `flx.record` | Foreman and management activity (JSONL): operation, pitfall, learning, improvement, decision, incident, metric, review | foreman, personas |
| `flx.game` | The game's mechanics model: entities, abilities, rules, objectives, implementation status | designer persona |
| `flx.state` | Derived projection for the visualizer: per-station state, percent, cost, line rollups. Never hand-written (`flx project`) | lines |
| `flx.lock` | `.flx/vocab.lock.json`: the vocab packs a repo uses, pinned with sha256 (generating it with `flx lock` is roadmap P1) | lines |

```mermaid
flowchart LR
  V["flx.vocab packs<br/>flx gf gp ab aa fm gw gm"] --> F["flx.factory<br/>lines, stations, edges"]
  V --> G["flx.game<br/>mechanics model"]
  F --> E["flx.event stream"]
  G --> E
  E --> S["flx.state projection"]
  S --> VIS["visualizer"]
  R["flx.record register"] --> REP["reports"]
  E --> REP
```

### Canonical states

`planned, queued, blocked, running, succeeded, cached, skipped, failed, cancelled`. Mapping tables live in the vocab packs:

| Source | Mapping |
|---|---|
| tracker | `start`/`progress` to `running`, `done` to `succeeded`, `blocked`, `failed`, `note` to no change |
| game-pipeline | `CACHED` to `cached`, `STALE`/`PENDING` to `queued`, `BLOCKED` to `blocked`, `DISABLED` to `skipped`, `BUILT` to `succeeded`, `FAILED` to `failed`, `SKIPPED`/`SKIPPED_BUDGET` to `skipped` |
| audio-build | `build` to `queued`, `skip` to `cached`, `blocked` to `blocked`, `built` to `succeeded`, `skipped` to `cached`, `failed` to `failed` |
| ai-audio | exit 0 to `succeeded`, anything else to `failed` |

### Vocabulary packs

| Prefix | Owner | Covers |
|---|---|---|
| `flx` | lines | core: Station, Line, Machine, Artifact, StationState, event types |
| `gf` | lines | game-factory capabilities and primitives (`gf:combat3d#block`) |
| `gp` | lines | game-pipeline node types |
| `ab` | lines | audio-build asset kinds |
| `aa` | lines | ai-audio commands |
| `fm` | foreman (v1.3.0; lines bundles v1.2.0) | foreman record types and taxonomies: areas including gameplay, root causes, pitfall categories, stacks, detection, outcomes, persona archetypes, personas, machine roles |
| `gw` | lines | gateway policy and service terms |
| `gm` | lines | **game mechanics** (below) |
| `mf` | lines | factories that make recorded music: album designs, takes, masters, listening reports, and the stations of an album forge |

Packs can only **add** terms; no pack may redefine another prefix's terms. Anyone can add a pack with a new prefix. The core pack says nothing about games, so a factory for another product adds its own pack beside `flx`; `mf` is the first. Nine packs ship in lines today; the gateway and foreman vendor pinned copies of the schemas, core and `gm` vocab and validator, and check them for drift.

### Core event types

`flx:run.started`, `flx:run.finished`, `flx:station.state`, `flx:station.progress`, `flx:artifact.produced`, `flx:cost.incurred`, `flx:check.reported`, `flx:note`. Extension packs add their own, for example the gateway's `gw:job.dispatched`, `gw:job.completed`, `gw:approval.requested`, `gw:approval.granted`, `gw:budget.exceeded` and `gw:policy.denied`. Gameplay telemetry uses `gm:` event types. Records and foreman-specific data: a `flx.record` allows no unknown top-level fields, so the foreman puts its payload under `x_fm`.

## The `gm` game-mechanics ontology

The factory already had mechanics as code (game-factory `spec/v4`: combat3d, fighter2d, locomotion3d, ai3d, boss3d). What was missing was a cross-genre ontology to name them and a way to **track a game against it**. The `gm` pack and the `flx.game` document provide both.

Concept ids are hierarchical and dotted, for example `gm:action.defense.parry` or `gm:action.movement.climb` (the diagram below shows the leaf names only).

Classes: `Game, Mode, Level, Entity (Character, PlayerCharacter, NPC, Enemy, Boss, Item, Hazard, Prop, Projectile), Ability, Action, Effect, Resource, Rule, Objective, Outcome, GameplayEvent`.

Taxonomy schemes: `gm:ActionType` (a tree of 62 concepts), `gm:EffectType`, `gm:DamageType`, `gm:ResourceType`, `gm:GameplayEventType`, `gm:MechanicStatus` (`idea, designed, implemented, tested, tuned, cut`), `gm:Genre`, `gm:ObjectiveKind`.

```mermaid
flowchart TB
  AT["gm:ActionType"]
  AT --> MOV["Movement"]
  AT --> OFF["Offense"]
  AT --> DEF["Defense"]
  AT --> STE["Stealth"]
  AT --> INT["Interaction"]
  AT --> TRV["Traversal / Environment"]
  AT --> NAR["Social / Narrative"]
  MOV --> m1["walk, run, sprint, jump,<br/>double_jump, climb, crouch,<br/>dodge_roll, dash, swim, glide, mount"]
  OFF --> o1["melee_strike, combo, heavy_attack,<br/>charged_attack, ranged_shot,<br/>projectile_throw, grab_throw,<br/>area_attack, special_move, finisher"]
  DEF --> d1["block, parry, dodge_iframes,<br/>armor_superarmor, evade,<br/>guard_break_resist, counter,<br/>shield, heal_self"]
  STE --> s1["hide_in_cover, sneak, distract,<br/>takedown, detection_alert, disguise"]
  INT --> i1["pickup, use_item, craft, talk,<br/>trade, deliver, open, activate, carry"]
  TRV --> t1["push_pull, hazard_avoid, platform_ride"]
  NAR --> n1["dialog_choice, reveal_clue, accuse"]
```

![Game mechanics ontology tracking](../docs/diagrams/flx/05_game_mechanics_tracking.svg)

*Figure 5: game mechanics tracking.* ([PNG](../docs/diagrams/flx/05_game_mechanics_tracking.png), source: `docs/diagrams/flx/05_game_mechanics_tracking.py`)

Each concept may carry `implementedBy[]` references to factory primitives, for example `gf:combat3d#block`, `gf:combat3d#parryWindow`, `gf:locomotion3d#dodge`, `gf:fighter2d#blockstun`. That is how a designer sees, for a given game, which mechanics exist and which factory module implements them.

### `flx.game`: tracking a game

```json
{
  "flx": 1, "kind": "flx.game", "id": "pallet-runner", "title": "Pallet Runner",
  "genre": ["gm:genre.arcade_climber"],
  "entities": [{"id": "neo", "type": "gm:PlayerCharacter", "resources": {}, "abilities": ["climb", "jump"]}],
  "abilities": [{
    "id": "climb", "action": "gm:action.movement.climb", "status": "tested",
    "implementedBy": [{"module": "src/sim", "ref": "climb"}], "tests": ["..."], "counters": []
  }]
}
```

(Illustrative; the schema in the lines repo is authoritative.) Statuses record reality: `idea, designed, implemented, tested, tuned, cut`. `flx game coverage <game.json> [--strict]` reports per `ActionType` branch how many abilities exist and their statuses, and gaps such as `OFFENSE_NO_COUNTER` (an Offense ability with no live Defense counter), `EMPTY_BRANCH` and abilities without tests. Gameplay telemetry (botplay, playtests) uses ordinary `flx.event` lines with `type: gm:<GameplayEventType>` (`hit`, `blocked`, `parried`, `detected`, `crafted`, `delivered`, `mission_won`...) and `data{actor, target, ability, amount}`, so balance and feel can be tracked over time.

**First instances** ship in the lines repo and are grounded in the real code, with paths relative to each game repo:

- `examples/shinobi-rx/game.json` (13 abilities: 10 tested, 3 implemented; coverage reports one true gap, `boss-zone-attack` has no defense counter): guard sight cone and alert meter, cover, pickups, crafting at the alembic, deliver and extract, caught and fell fail states, unlock consumption. Source: `game/scripts/mission/` in [shinobi-rx](02-repos/shinobi-rx.md).
- `examples/pallet-runner/game.json` (10 abilities: 6 tested, 4 designed; coverage reports `OFFENSE_NO_COUNTER` for the four designed hazard contacts and four empty branches): run, climb, jump, stun, drums and girders as hazards, contracts, three runners with different builds. Source: `src/` in [pallet-runner](02-repos/pallet-runner.md). Both were run through `flx game coverage` for this page (2026-12-20).

## The four-tier mapping

FLX vocab packs export to the [ontology-graph-visualizer](02-repos/ontology-graph-visualizer.md) **Scene IR**, which organises knowledge in four tiers. The `tier` field on every FLX vocab class is the same enum.

| Tier | Scene IR | In FLX |
|---|---|---|
| 1 | `bfo` | External BFO anchors that classes reference through `subClassOf` (independent continuant, process, quality, role, object aggregate, generically dependent continuant, function, material entity) |
| 2 | `middle` | The core `flx` pack: Factory, Line, Station, Machine, Port, Artifact, Run, Actor, Event, Record, ExecutionState, each with a BFO parent and CCO mappings (for example Station is modelled as a BFO function, Run as a process, ExecutionState as a quality) |
| 3 | `domain` | Extension packs: `gp:image_to_3d`, `ab:sfx`, `gm:action.defense.parry`, `fm:Pitfall` |
| 4 | `instance` | Live data: a particular game's stations, events, abilities and records |

Scene IR shape: `{schemaVersion:"1.0.0", id, title, graphs[{id,label,tier}], nodes[{id,uri?,label,tier,graphId,kind?}], edges[{id,source,target,predicate}]}` with node kinds `class, property, shape, instance, event, subgraph`. Turtle export uses the `ogv:` namespace.

An optional later phase exports the FLX core vocabulary to an [OntoLogic](02-repos/ontologic.md) `.logic` file, so the format itself can be checked for consistency with an SMT solver and compiled to other targets.

## Who owns what

| Thing | Owner repo |
|---|---|
| FLX schemas, core and `gm` packs, validator, adapters, visualizer | [game-factory-lines](02-repos/game-factory-lines.md) |
| `fm` pack, `x_fm` payload | [foreman](02-repos/game-factory-foreman.md) |
| Vendored copies (drift-checked) | [gateway](02-repos/game-factory-gateway.md), [foreman](02-repos/game-factory-foreman.md) |
| `flx.game` authoring | Designer persona in [foreman](02-repos/game-factory-foreman.md) |
| `mechanics.*` capabilities (proposed) | [game-factory](02-repos/game-factory.md) |

See the [glossary](08-glossary.md) for terms.

## Design vocabulary and build targets

See [Factory Console](10-factory-console.md). The gm 1.1.0 pack adds StoryBeat and GameplayLoop. The gf 1.1.0 pack adds DesignTask, BuildTarget and LaunchProfile. These describe intent, with links to existing characters, levels, actions and stations. Keep execution events and mechanic evidence in their existing FLX documents. The new vocabulary does not change the flx/1 wire format.
