# 08 Glossary

| Term | Meaning |
|---|---|
| **Ability** | In `flx.game`, something an entity can do, tied to a `gm:ActionType` concept, with effects, counters and implementation status |
| **Adapter** | Converts an existing tool's native output (tracker events, `events.jsonl`, build reports) into FLX events |
| **`AGENTS.md`** | Short instructions for AI agents working in a repo |
| **Alembic** | The crafting station in Shinobi Rx where reagents become a tonic |
| **Analyst** | Persona that mines the register for trends and writes reports |
| **Backlink** | The line in another repo's README that points to this handbook; checked by `sync-check` |
| **BFO** | Basic Formal Ontology, the upper tier (Tier 1) of the four-tier model |
| **Bilterm** | The terminal multiplexer used to run one agent session per repo |
| **Botplay** | A deterministic scripted player used as a test and as gameplay telemetry |
| **Capability** | A typed action in the game-factory registry: `{name, summary, inputSchema, outputSchema, handler}` |
| **Catalog** | `catalog/repos.json`, the machine-readable list of every ecosystem repo |
| **Checkpoint** | A short file (`docs/CHECKPOINT.md`) that lets a fresh session resume work |
| **Concept** | A term inside a taxonomy scheme, such as `gm:action.defense.parry` |
| **CURIE** | Compact URI `prefix:local`, e.g. `gf:combat3d#block` |
| **Designer** | Persona that owns game, level and art direction and the `flx.game` model |
| **Dialect** | One subsystem's native envelope, error shape and exit codes, normalised by the gateway |
| **Envelope** | The standard result `{ok, data, error, next}` |
| **Exec injection** | Running a command with secrets placed in its environment so the caller never sees them |
| **`flx.*` kinds** | `vocab`, `factory`, `event`, `record`, `game`, `state`: the FLX document kinds |
| **FLX** | Factory Line eXchange, the shared format `flx/1` owned by game-factory-lines |
| **Foreman** | The persona that runs the floor, and the repo that holds the personas, machinery and register |
| **Gate** | The single command that decides if a repo is green: `npm run verify` or `scripts/verify.sh` |
| **Gateway** | `gw`, the pipeline manager: registry, normalisation, policy and orchestration for factory subsystems |
| **`gm`** | The game-mechanics vocab pack (prefix `gm`) |
| **Handoff** | A narrative document passing work to another session (`docs/HANDOFF.md`) |
| **Hub** | The Shinobi Rx parent folder (not a git repo) holding the games, the shared checkpoint and raw specs |
| **Inspector** | Persona that verifies work independently and records pitfalls |
| **Kit** | A reusable code module copied into a game (art-kit, character-kit, audio-kit, ...) |
| **Library (asset)** | A hash-locked set of reusable assets in the game-factory library format |
| **Line** | A production line (art, audio, levels, code, build/release, QA) in a factory graph |
| **Machine / machinery** | A repo or tool in the foreman's catalog; also the binding of a station to a gateway capability |
| **Machinist** | Persona that maintains the machinery |
| **Manager** | Persona that consumes reports and approves decisions |
| **MCP** | Model Context Protocol, the stdio tool interface used by IDEs and agents |
| **Mode (pipeline)** | `fake` (placeholders), `offline` (real local tools), `real` (paid providers) |
| **Pack (vocab)** | A versioned vocabulary of classes, properties and taxonomies under one prefix |
| **Persona** | A role (mandate, authority, tools, model guidance) that an agent or human adopts |
| **Pitfall / Learning** | Foreman record types capturing what went wrong and what we learned |
| **Plane** | The self-hosted project-management tool synced by plane-sync |
| **Record** | An append-only `flx.record` in the register (operation, pitfall, learning, improvement, decision, incident, metric, review) |
| **Register** | The central, aggregated collection of records |
| **`refresh-after`** | An HTML comment marking a section to revisit once a named repo changes |
| **Risk class** | `read`, `write`, `exec` or `net`; used by gateway policy |
| **Scene IR** | The ontology-graph-visualizer's scene format; FLX vocab packs export to it |
| **Sidecar** | A provenance file next to an asset, such as `<file>.pipeline.json` or `.audio.json` |
| **`skeeper`** | The secret-keeper CLI |
| **Skill** | A Markdown playbook in game-factory, routed by `factory guide route` |
| **Slice** | A thin end-to-end playable portion of a game (Pixel Shinobi Rx slice 1) |
| **SPEC/** | The uppercase folder holding a repo's detailed design documents |
| **State projection** | The derived `flx.state` the visualizer reads; never hand-written |
| **Station** | A node in a factory graph, bound to a machine capability, with input and output ports |
| **Swarm** | Several agents working one project with disjoint file ownership |
| **Tier** | One of four ontology levels: `bfo`, `middle`, `domain`, `instance` |
| **`.tracker/`** | The swarm tracker's file protocol: plan, per-agent events, checks |
| **Unlock drop** | A file Pallet Runner writes that Shinobi Rx reads to grant cross-game unlocks |
| **Vendored** | A checked-in copy of another repo's files (the gateway and foreman carry copies of the FLX schemas and validator) with a drift check |
| **Writer** | The single process or agent that appends to one event or record file |
