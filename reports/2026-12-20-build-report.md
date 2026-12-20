# Build report, 2026-12-20: what we built and how it fits together

*Snapshot of 2026-12-20. First written in the early afternoon while four repos were still being built, then **refreshed the same afternoon** against their committed state (lines `f40eb36`, gateway `9190f28`, foreman `349aaac`, secret-keeper `16771f8`); the CLIs and test suites were run for the refresh. It cites repos, commits and test counts so every claim can be checked; see [what was re-run](#7-evidence-index).*

## 1. Executive summary

The Game Factory is now a family of **sixteen repos** with one shared way to track what they do. Over the last weeks and especially today:

- **Three games exist.** [Shinobi Rx](https://github.com/bsommers/shinobi-rx), a 3D Godot 4.7 stealth game, is released as **v0.3.0** with two missions. [Pallet Runner](https://github.com/bsommers/pallet-runner), a zero-dependency web arcade game, is playable on GitHub Pages and has pixel-art runners plus a switchable detailed 16-bit art mode. [Pixel Shinobi Rx](https://github.com/bsommers/pixel-shinobi-rx), a 2D pixel-art game, went from open questions to a **playable slice with audio** the same day.
- **A sprite creator now lives in the factory**: a humanoid rig kit, a contact-sheet and quality-check tool, a `web.sprites` capability and a skill. It was dogfooded on Pallet Runner (pixel-identical output) and reused by Pixel Shinobi Rx. [game-factory](https://github.com/bsommers/game-factory) has 591 tests green.
- **A common tracking format, FLX (Factory Line eXchange), was designed**, together with three companion repos built in parallel by agents: **lines** (the format, vocab packs, validator, adapters, visualizer), **gateway** (a pipeline manager that works like an API gateway for the factory's subsystems) and **foreman** (personas, machinery catalog and the central register of operations, pitfalls and learnings). All three are committed locally with a full `SPEC/` and passing tests (61, 143 and 99); none is pushed to GitHub yet.
- **Game mechanics are now an ontology.** The `gm` vocabulary pack and the `flx.game` document name combat, defense, movement, stealth, interaction and more, link each to the factory primitive that implements it, and track implementation status. The first two instances (13 abilities for Shinobi Rx, 10 for Pallet Runner) are grounded in the real code.
- **A secrets manager, secret-keeper (`skeeper`)**, is built and committed locally (131 tests passed, 1 skipped) so that agents can use credentials without ever seeing them. Its GitHub repo will be private.
- **Work was split into per-repo agent sessions** with per-repo checkpoints, so each session stays small and resumable.
- **This handbook** was created to document all of it, with a machine-readable catalog and a checker that verifies the handbook and the repos link to each other.

What needs a human next: review and merge game-factory PR #36, decide whether to publish game-pipeline, push the four new repos (the owner or orchestrator creates the GitHub repos), playtest the games (nobody has played them by hand yet), and adopt the one-line backlink in each repo's README.

## 2. The ecosystem at a glance

```mermaid
flowchart TB
  subgraph G["Games"]
    SR["shinobi-rx v0.3.0"]
    PR["pallet-runner"]
    PSR["pixel-shinobi-rx"]
    AL["shinobi-rx-assets"]
  end
  subgraph C["Factory core"]
    GF["game-factory"]
    GP["game-pipeline"]
    AB["audio-build-subsys"]
    AA["ai-audio-pipeline"]
  end
  subgraph X["FLX layer (new, unpublished)"]
    FL["lines: FLX + visualizer"]
    GW["gateway: gw"]
    FM["foreman: personas + register"]
  end
  subgraph T["Tracking and ontology"]
    GT["gantt-swarm-tracker"]
    PS["plane-sync"]
    OGV["ontology-graph-visualizer"]
    OL["OntoLogic"]
  end
  SK["secret-keeper (new)"]

  GF --> SR & PR & PSR
  AL --> SR & PR
  PR -- unlocks --> SR
  GF --> GP --> AB
  GW -.-> GF & GP & AB & AA
  GW -.-> FL
  FM -.-> FL
  GT -.-> FL
  FL -.-> OGV
  FL -.-> OL
  GT --> PS
  SK -.-> GW
```

The full map with every edge is in [01 Ecosystem map](../handbook/01-ecosystem-map.md). Per-repo detail is in [02 Repos](../handbook/02-repos/README.md).

### Status ledger

State read from git and the per-repo checkpoints at the time of writing.

| Repo | Branch @ HEAD | Remote | Working tree | Evidence |
|---|---|---|---|---|
| shinobi-rx | `main` @ `87d6d92` (v0.3.0) | pushed, release + tarball | clean | Godot 68 passed / 0 failed, `VERIFY OK`, package and smoke boot both missions |
| pallet-runner | `main` @ `4f3a909` | pushed, Pages live | step 4 work in progress (HD drums, girders) uncommitted | `npm run verify` 266 of 266, botplay 5/5 |
| pixel-shinobi-rx | `main` @ `799b9ff` | pushed | 9 entries uncommitted (Neo sheet, sprite tools) | 208 tests, verify, build, `smoke:web` green |
| game-factory | `feat/arthurian-stud-audio` @ `25c6b15` | pushed; **PR #36 open** | another session's library work uncommitted | `npm test` 591 pass, 0 fail, 4 skipped |
| shinobi-rx-assets | `main` @ `0c73986` | pushed | clean | validator clean |
| game-pipeline | `master` @ `71d7eb7` | **no remote** | clean | not re-run today |
| audio-build-subsys | `main` @ `90719da` | pushed | clean | not re-run today |
| ai-audio-pipeline | `main` @ `a65c660` | pushed | 43 entries (not inspected) | not re-run today |
| gantt-swarm-tracker | `main` @ `e2402ab` | pushed | clean | not re-run today |
| plane-sync (private) | `main` @ `65cfd28` | pushed | 5 entries | not re-run today |
| ontology-graph-visualizer | `main` @ `9c63653` | pushed | 4 entries | not re-run today |
| OntoLogic | `feat/v1.9-p0-corpus` @ `de14821` | public repo; local origin is an archive | 1 entry | not re-run today |
| game-factory-lines | `main` @ `f40eb36` | local only (planned public) | untracked `docs/diagrams/` | **61 tests pass**; `flx validate` clean on the Pallet Runner example |
| game-factory-gateway | `main` @ `9190f28` | local only (planned public) | untracked `assets/`, `docs/assets/`, `tools/` | **143 tests pass**; `gw mechanics parry` and `gw plan` run |
| game-factory-foreman | `main` @ `349aaac` | local only (planned public) | clean | **99 tests pass**; 6 personas, 21 machinery descriptors |
| secret-keeper | `main` @ `16771f8` | local only (planned **private**) | clean | **131 passed, 1 skipped**; `skeeper` runs, `skeeper backends` lists 6 local and 6 cloud stub backends |

> **A correction worth knowing about.** The orchestrator's brief for this report listed the Pallet Runner sprites and the game-factory sprite creator as *uncommitted, pending review*. By the time the per-repo sessions wrote their checkpoints they had been committed: Pallet Runner sprites as `0f85cb1` (on `main`, pushed), the game-factory sprite creator as `7ac38bf` (pushed on the feature branch; PR #36 open, not merged). This report follows git.

## 3. What was built

### 3.1 Pallet Runner: sprites, warehouse, detailed art mode

[pallet-runner](../handbook/02-repos/pallet-runner.md) turned its three runners into pixel art.

- **Sprites.** Neo, Kiko and Benkai as 20x32 rigs on the factory character-kit humanoid rig, with idle, run, climb, jump and stun animations, a mirrored left-facing set and a light outline (`#cfd8e6`) because a dark outline vanished on the dark stage. Drawing goes through `OffscreenCanvas`, with a coloured-rectangle fallback so Node tests run. The simulation was not touched. Tests RS-01..08.
- **Warehouse restyle**: blue steel girders, ladders, a goal seated on a girder (`7a355b7`); tests WH-01..05; the runner outline became dark again on the lighter backdrop.
- **Detailed art mode** (the owner asked for "even more detailed mode, 16-bit", easily switchable): `art-mode.js` with classic and detailed sets, F2 and an Options entry and `?art=detailed`, canvas 960x540 or 1920x1080. 40x64 HD runners shaded on fixed four-tone ramps so the palette check still passes (`efeeba2`), and an HD warehouse backdrop (`4f3a909`). Tests AM-01..06, HD-01..06, WD-01..05.
- **In progress:** HD drums (32x32) and I-beam girders with ladders (step 4). Files exist locally and are uncommitted.
- **Evidence:** `npm run verify` 266 of 266 on the Linux build host; botplay clears 5 of 5; site smoke OK; `node tools/sprites.mjs` reports 3 characters, 0 problems. Live at https://bsommers.github.io/pallet-runner/.

### 3.2 game-factory: the sprite creator

A reusable answer to "turn my characters into sprites", per the rule *save tooling you build for reuse*. Committed as `7ac38bf` ([game-factory](../handbook/02-repos/game-factory.md)).

| Piece | What |
|---|---|
| Kit | `templates/web-project/src/kits/character-kit/humanoid.js`: `humanoidSpec`, `humanoidRig`, slim and wide builds, poses idle, run, climb, jump, stun, `buildFacingSprites`, `pickPlatformerAnim`, `createFacingView` |
| Tool | `tools/web/sprites.mjs` (games get `tools/sprites.mjs`): 6x contact sheet on a chosen background, packed sheet and manifest, checks SPEC, EMPTY, OPAQUE, MARGIN, PALETTE, CONTRAST (at least 3:1) |
| Capability | `web.sprites` with risk class `exec`; Go, Python and Rust clients regenerated |
| Skill | `skills/sprite-creator.md`; `guide route "turn my characters into sprites from reference plates"` ranks it first |
| Fix | `check-imports` now understands destructured exports |
| Evidence | 591 tests, 0 fail, 4 skipped; `guide.index` and `clients.generate` check clean; Pallet Runner output pixel-identical (ImageMagick AE 0) |

Adding a capability needs skill coverage, a guide index refresh, regenerated clients and a risk entry, or the drift tests fail. That is a learning for the register.

### 3.3 Per-repo sessions and checkpoints

The single hub session was split on 2026-12-20 into **one Claude Code session per repo**, run in the Bilterm terminal multiplexer: Pallet Runner, Shinobi Rx, game-factory tools and Pixel Shinobi Rx. Each repo keeps a `CHECKPOINT.md` with `status`, `next` and `depends`, and a new session starts by reading it and verifying its claims. The hub checkpoint lists them all. Rules and the 70% context rule are in [05 Agents and sessions](../handbook/05-agents-and-sessions.md).

### 3.4 FLX and the three companion repos (refreshed against the commits)

The request: a pipeline manager "like an API mesh or gateway", a pipeline visualizer built on a common ontology and taxonomy so that agents, humans and IDEs track progress in one persisted format, and a foreman with designer personas and machinery that record operations, pitfalls and learnings to a central register.

The design is **FLX `flx/1`**: JSON documents and JSONL streams, zero-dependency validation, CURIE-identified vocabulary packs, canonical states, append-only one-writer-per-file storage in `.flx/`. Three repos split the work ([03 FLX and ontologies](../handbook/03-flx-and-ontologies.md)):

| Repo | Role | State on disk now |
|---|---|---|
| [game-factory-lines](../handbook/02-repos/game-factory-lines.md) | Owns FLX; validator, adapters, visualizer | P0 complete, 61 tests. Seven document kinds (`vocab, factory, event, record, game, state, lock`) with JSON Schemas and a JSON-LD context; 8 vocab packs (`flx, gf, gp, ab, aa, fm, gw, gm`); `flx validate / project / adapt / export scene-ir / game coverage / init`; `flx serve` is a stub; the visualizer is a static swimlane page (`web/index.html`); 2 game examples; 14-document `SPEC/` |
| [game-factory-gateway](../handbook/02-repos/game-factory-gateway.md) | Pipeline manager | P0 built, 143 tests. `gw services / mechanics / describe / call / health / plan`; four service descriptors and dialects (`gf, gp, ab, aa, bare`); policy engine; `flx:dependsOn` runs the source station first; events `gw:job.dispatched`, `gw:job.completed`, `gw:approval.*`, `gw:budget.exceeded`, `gw:policy.denied`; vendored FLX. `gw run`, `gw serve` and `gw mcp` are stubs |
| [game-factory-foreman](../handbook/02-repos/game-factory-foreman.md) | Personas, machinery, register | 0.1.0 skeleton, 99 tests. Six personas, 21 machinery descriptors, the `foreman record / list / show / supersede / transition / ingest / index / report / validate` CLI, `fm` pack v1.2.0 (adopted by lines), records with an `x_fm` payload, vendored FLX pinned to lines `f40eb36`, LEARNINGS ingest with a seed example. HTTP and MCP surfaces are specified only |

```mermaid
flowchart LR
  subgraph writers["Writers"]
    A1["agents"]
    A2["gateway"]
    A3["adapters<br/>tracker, game-pipeline, audio-build"]
    A4["foreman personas"]
  end
  A1 --> EV[".flx/events/&lt;writer&gt;.jsonl"]
  A2 --> EV
  A3 --> EV
  A4 --> RC[".flx/records/&lt;writer&gt;.jsonl"]
  FA[".flx/factory.json"] --> PRJ
  EV --> PRJ["flx project"]
  PRJ --> ST["flx.state"]
  ST --> VZ["visualizer<br/>(factory lines per game)"]
  ST --> SIR["Scene IR export"]
  SIR --> OGV["ontology-graph-visualizer"]
  RC --> REG["register index"]
  REG --> RPT["foreman report<br/>(analyst, manager)"]
  GM[".flx/game.json (flx.game)"] --> VZ
  GM --> COV["flx game coverage"]
```

### 3.5 The game-mechanics ontology

After the first design, the owner added: *"Make sure the game factory or someone else in the structure has primitives for things like combat, defense, other types of actions at that level. Make sure we start [applying] a taxonomy or an ontology to track the game."*

What already existed: per-module primitives in game-factory `spec/v4` (combat3d with hitbox and hurtbox, block arc, parry window, poise, hitstop, knockback, damage types and statuses; fighter2d; locomotion3d; ai3d; boss3d). What was missing was a cross-genre vocabulary and a way to track a game against it. Both were added to the design and, in lines, to code:

- the **`gm` pack** (21 classes; schemes for action types with 62 concepts, effect, damage, resource, gameplay-event, mechanic-status, genre and objective kinds), each concept able to say `implementedBy` a factory primitive;
- the **`flx.game`** document kind and `flx game coverage`;
- **first instances grounded in real code**: Shinobi Rx (13 abilities: walk, run, sprint, jump, dodge, hide-in-cover, guard-detect, pickup-item, craft-tonic and deliver-reagent are `tested`; block, melee-strike and boss-zone-attack are `implemented`) and Pallet Runner (10 abilities: run, jump, climb-ladder, stun-charge, auto-smash and drum contact are `tested`; the pallet-jack, toxin-spark, shuriken and powder-keg contacts are `designed`). `flx game coverage`, run for this refresh, reports one true gap for Shinobi Rx (`boss-zone-attack` has no defense counter) and four `OFFENSE_NO_COUNTER` gaps for Pallet Runner's designed hazards;
- **routing already works**: `gw mechanics parry` resolves `gm:action.defense.parry` to game-factory `combat3d.validate` and `combat3d.simulate`;
- **proposals, not edits**: a `mechanics.*` capability family and a `track-game-mechanics` skill in game-factory; the Designer persona owning `game.json`; the gateway routing by `gm` concept (`gw mechanics` already exists).

```mermaid
flowchart TB
  gm["gm:ActionType"] --> Mv["Movement<br/>walk run sprint jump climb dodge_roll dash"]
  gm --> Of["Offense<br/>melee_strike combo ranged_shot special_move finisher"]
  gm --> Df["Defense<br/>block parry dodge_iframes armor counter shield"]
  gm --> St["Stealth<br/>hide_in_cover sneak takedown detection_alert"]
  gm --> It["Interaction<br/>pickup craft deliver carry"]
  Df -- implementedBy --> p1["gf:combat3d#block"]
  Df -- implementedBy --> p2["gf:combat3d#parryWindow"]
  Mv -- implementedBy --> p3["gf:locomotion3d#dodge"]
  Of -- implementedBy --> p4["gf:fighter2d#blockstun"]
  St -. "tracked in" .-> G1["shinobi-rx game.json<br/>guard sight cone, cover, alert meter"]
  Mv -. "tracked in" .-> G2["pallet-runner game.json<br/>run, climb, jump, stun"]
```

Gameplay telemetry from botplay or playtests is ordinary `flx.event` lines with `gm:` event types (hit, blocked, parried, detected, crafted, delivered, mission_won), so balance and feel can be trended.

### 3.6 secret-keeper

After the owner asked for a local secrets manager with later cloud support and "common awareness", a search of the registry and source tree found none, only ad-hoc patterns. The new repo ([secret-keeper](../handbook/02-repos/secret-keeper.md): `skeeper`, `skeeper-mcp`) is Python standard library only, with six local backends (`systemd-creds` default, `gpg`, `file`, `env`, `command`, `keyring`) and six cloud stubs (GCP, AWS, Azure, Vault, 1Password, Bitwarden), a project manifest, scan, catalog, doctor, audit and **exec injection**. Committed as `16771f8` with 131 tests passed and 1 skipped; the GitHub repo will be **private**; importing real keys is left to the owner.

```mermaid
sequenceDiagram
  actor Agent
  participant SK as skeeper
  participant ST as backend (systemd-creds, gpg, ...)
  participant CMD as command (gw call, audio-build, ...)
  Agent->>SK: skeeper exec --manifest . -- gw call game-pipeline.run --mode real
  SK->>SK: read manifest: which secret names, which modes
  SK->>ST: fetch MESHY_API_KEY
  ST-->>SK: value (never printed)
  SK->>CMD: start child, value in its environment only
  CMD-->>SK: output
  SK->>SK: redact, append audit row (name, time, caller)
  SK-->>Agent: redacted output + exit code
```

Details and rules: [06 Secrets](../handbook/06-secrets.md).

### 3.7 The games, in short

| Game | What it is | State |
|---|---|---|
| [Shinobi Rx](../handbook/02-repos/shinobi-rx.md) | 3D stealth on Godot 4.7: scout, craft at the alembic, infiltrate past sight-cone guards, deliver. Missions: Sagano bamboo and Castle Kurogane. Consumes Pallet Runner unlock drops. | v0.3.0 released; playtest feedback pending |
| [Pallet Runner](../handbook/02-repos/pallet-runner.md) | Warehouse arcade climber; three runners, hazards, contracts, deterministic bot | live on Pages; art work continuing |
| [Pixel Shinobi Rx](../handbook/02-repos/pixel-shinobi-rx.md) | 2D pixel ninja stealth/action; Level 1-2 Stone Ruins; audio for all 11 sim events | slice 1 playable; its earlier open decisions (engine, art source, editor, first slice, repo) were closed on 2026-12-20 |

### 3.8 This handbook

A documentation repo with its own catalog (`catalog/repos.json`, 16 repos, with the HEAD and test result last verified for the four new ones), a page per repo, a sync checker with 18 unit tests, a backlink snippet and an agent clause. See [09 Maintenance](../handbook/09-maintenance.md).

## 4. How a factory run flows

Combining the gateway, FLX, the visualizer, the foreman and secrets. The subsystems, `gw call` and `gw plan`, FLX emission and `flx project` exist; the live visualizer server (`flx serve`) and `gw run` orchestration do not yet, so a human or agent sequences the `gw call` steps today.

```mermaid
sequenceDiagram
  autonumber
  actor U as Agent / human
  participant GW as gateway
  participant POL as policy
  participant SK as skeeper
  participant GP as game-pipeline
  participant AB as audio-build
  participant FX as .flx/events
  participant VZ as visualizer
  participant FM as foreman

  U->>GW: gw plan factory.json
  GW->>POL: risk, cost caps, approvals per station
  POL-->>GW: verdicts
  GW-->>U: order + verdicts (nothing executed)
  U->>GW: gw call game-pipeline.run --mode real --max-cost 1 --approve game-pipeline.run
  GW->>FX: run.started, station.state running
  GW->>SK: exec injection for real mode
  GW->>GP: run pipeline.yaml
  GP->>AB: audio_bank stage
  AB-->>GP: built / skipped (cached)
  GP-->>GW: events.jsonl, ledger rows
  GW->>FX: station.state succeeded or cached, cost.incurred, artifact.produced
  FX-->>VZ: projected state per station and line
  GW-->>U: envelope {ok,data,error,next}
  U->>FM: foreman record learning (e.g. a stage that surprised us)
  FM->>FX: record appended to .flx/records
```

## 5. Decisions taken

| Decision | By | Where |
|---|---|---|
| Godot 4.7 / `mystery-action-3d` for Shinobi Rx; web Canvas2D for Pallet Runner | earlier, locked | shinobi-rx and pallet-runner checkpoints |
| Pixel Shinobi Rx: web Canvas2D; both art sources; editor folded into game-factory's sprite tool; slice 1 = Stone Ruins; public Apache-2.0 | 2026-12-20 | pixel-shinobi-rx `CHECKPOINT.md` |
| Detailed art mode must be easily switchable | owner, 2026-12-20 | pallet-runner |
| FLX is canonical in lines; gateway and foreman vendor and drift-check it | design brief | [03](../handbook/03-flx-and-ontologies.md) |
| Foreman, gateway and lines are public, Apache-2.0; secret-keeper is private | design brief | catalog |
| "Don't ask me or stop unless something is dangerous" for the trio build | owner | hub checkpoint |
| Commit and push only when asked | owner, standing | [07](../handbook/07-conventions.md) |

## 6. Open decisions and next steps

**Needs the owner**

1. Review and merge game-factory **PR #36**; decide what to do with the other session's uncommitted library work in the same tree.
2. Publish or keep local: `game-pipeline` (has no remote), and push `lines`, `gateway` and `foreman` as public repos and `secret-keeper` as a private one (GitHub creation and push are the orchestrator's step after review). The main missing features are `gw run`, `gw serve`, `gw mcp` and `flx serve`.
3. Playtest all three games. Shinobi Rx guard fairness and camera feel have never been checked by hand; the Pixel Shinobi Rx audio mix has not been heard by a person.
4. Adopt the [backlink](../docs/BACKLINK.md) and agent clause in each repo, then make `npm run verify` strict.
5. Import real keys into `skeeper` yourself, then move plane-sync, audio and Meshy credentials under it.
6. Pallet Runner: the sprites are drawn 1:1 with the 16x28 hitbox; scaling up would need a hitbox decision.

**Next engineering steps**

| Step | Repo | Exit criterion |
|---|---|---|
| Finish HD drums, girders and ladders; commit | pallet-runner | verify green, `docs/play` re-synced |
| Key the 5x4 Neo sheet to alpha; tune jump and slash | pixel-shinobi-rx | tests, human playtest |
| Push; resolve open SPEC risks and untracked files; adopt the handbook backlink | lines, gateway, foreman, secret-keeper | each repo's verify green on GitHub; backlink present |
| `gw run` orchestration, then `gw serve` and `gw mcp`; `sync-capabilities` | gateway | a factory graph runs end to end; calls through HTTP and MCP return the envelope |
| `flx serve` and the richer visualizer views; `flx lock`; tracker dual-write | lines | live swimlanes served locally; lock file validates |
| Foreman HTTP/MCP surfaces and Plane projection | foreman | roadmap P4 exit criteria |
| Move plane-sync, Meshy and Gemini keys under `skeeper` | secret-keeper, owner | `skeeper doctor` finds no key files left |
| `mechanics.*` capabilities and `track-game-mechanics` skill | game-factory | `mechanics.check` reports gaps on both example games |
| Add a `flx.game` model for Pixel Shinobi Rx; close the Shinobi Rx boss-attack defense gap | lines, designer persona | validates; coverage reports no `OFFENSE_NO_COUNTER` |
| Ingest all `docs/LEARNINGS*.md` into the real register (not just the dry-run seed) | foreman | records validate; first report generated |

## 7. Evidence index

| Claim | Evidence |
|---|---|
| game-factory green | `npm test` 591 tests, 0 failed, 4 skipped (2026-12-19 23:10, game-factory checkpoint) |
| Pallet Runner green | `npm run verify` 266 of 266 on the Linux build host, botplay 5/5 (pallet-runner checkpoint) |
| Shinobi Rx green | Godot 68 passed, 0 failed, `VERIFY OK`, `PACKAGE_OK`, smoke boots both missions (shinobi-rx checkpoint) |
| Pixel Shinobi Rx green | 208 tests, verify, build, `smoke:web` green (pixel-shinobi-rx checkpoint) |
| Sprite output identical | ImageMagick AE 0 between hand-built and kit-built Pallet Runner sprites |
| Handbook checker | 18 unit tests, `npm run verify` green (this repo) |
| game-factory-lines | `npm test`: 61 pass, 0 fail (re-run 2026-12-20, `f40eb36`); `flx game coverage` run on both examples |
| game-factory-gateway | `npm test`: 143 pass, 0 fail (re-run, `9190f28`); `gw mechanics parry`, `gw plan`, `gw run` and `gw serve` exercised |
| game-factory-foreman | `npm test`: 99 pass, 0 fail (re-run, `349aaac`); `foreman personas` and `foreman machinery` exercised |
| secret-keeper | `uv run pytest`: 131 passed, 1 skipped (re-run, `16771f8`); `skeeper --help` and `skeeper backends` exercised |

Test counts for the older repos come from their own checkpoints and were not re-run for this report. The four new repos were re-run for the refresh.

## Refresh log

- 2026-12-20, early afternoon: first version, written while lines, gateway, foreman and secret-keeper were uncommitted.
- 2026-12-20, afternoon: sections 1, 2, 3.4 to 3.6, 6 and 7 refreshed against the committed repos; all `refresh-after` markers resolved.
