# 02 Repos

One page per repo. Each lists purpose, status, entry points, key docs, integration points and where its checkpoint lives. The machine-readable source is [catalog/repos.json](../../catalog/repos.json); [sync-check](../09-maintenance.md) keeps this list and the catalog identical.

| Repo | Role | Status | Visibility | Summary |
|---|---|---|---|---|
| [game-factory-workflows](game-factory-workflows.md) | pipeline | active | private | Define 3D asset workflows and edit them in Studio. |
| [tripo3d-build-subsys](tripo3d-build-subsys.md) | game-tool | active | public | Prepare 3D model manifests and hash requests. |
| [blender-swarm-kit](blender-swarm-kit.md) | game-tool | active | public | Inspect meshes and rendered references before game import. |
| [game-universe](game-universe.md) | game-tool | active | public | Local reading room and cross-game graph for characters, stories, genres and asset libraries. |
| [game-skills](game-skills.md) | game-tool | active | public | Game factory and game development skills for Claude Code, Codex, Antigravity and Cursor / Grok Build. |
| [game-factory](game-factory.md) | game-tool | active | public | Capability registry, CLI/HTTP/MCP surfaces, kits, skills and the web/Godot scaffolds every game is built from. |
| [game-pipeline](game-pipeline.md) | pipeline | active | private | YAML-manifest asset pipeline: cached, cost-capped stages from reference art to models, environments, audio and video. |
| [audio-build-subsys](audio-build-subsys.md) | audio | released | public | Music, SFX and speech builds from a TOML manifest with cost previews, sidecar provenance and a lock file. |
| [ai-audio-pipeline](ai-audio-pipeline.md) | audio | active | public | Lyria-powered game audio: stems, loop crossfades, sync verification and non-destructive Godot wiring via CLI and MCP. |
| [gantt-swarm-tracker](gantt-swarm-tracker.md) | tracking | active | public | Zero-dependency swarm tracker: Gantt dashboard, agent cards, token and cost analytics over the .tracker/ protocol. |
| [plane-sync](plane-sync.md) | tracking | active | private | Keeps a self-hosted Plane project-management instance in sync with git, agent and GitHub activity. |
| [ontology-graph-visualizer](ontology-graph-visualizer.md) | ontology | active | public | 3D four-tier ontology visualizer and authoring studio; its Scene IR is the export target of FLX vocab packs. |
| [ontologic](ontologic.md) | ontology | active | public | Haskell first-order-logic DSL that compiles one ontology into OWL, SHACL, JSON Schema and code; later target for FLX core vocab. |
| [shinobi-rx](shinobi-rx.md) | game | released | public | Mams Club: Shinobi Rx - 3D cyber-shinobi stealth on Godot 4.7 (Sagano bamboo and Kurogane castle missions). |
| [pallet-runner](pallet-runner.md) | game | released | public | High-Rack Havoc - zero-dependency web Canvas2D warehouse arcade companion, playable on GitHub Pages. |
| [shinobi-rx-assets](shinobi-rx-assets.md) | assets | active | public | Hash-locked shared asset library (characters, looks) in the game-factory library format. |
| [pixel-shinobi-rx](pixel-shinobi-rx.md) | game | active | public | 2D pixel-art stealth/action platformer starring Neo; web Canvas2D, slice 1 (Stone Ruins) playable. |
| [game-factory-lines](game-factory-lines.md) | format | active | public | Owns FLX (Factory Line eXchange): vocab packs, factory graph, events, records, game model, validator and the factory-line visualizer. |
| [game-factory-gateway](game-factory-gateway.md) | gateway | active | public | Pipeline manager: an API gateway / service mesh for factory subsystems with policy, normalised envelopes and FLX events. |
| [game-factory-foreman](game-factory-foreman.md) | foreman | active | public | Personas, machinery catalog and the central register of operations, pitfalls, learnings and decisions as FLX records. |
| [secret-keeper](secret-keeper.md) | security | active | private | Local-first secrets manager (skeeper) with exec injection so agents never see values; cloud backends later. Private repo. |
| [jesse-the-grey](jesse-the-grey.md) | game | active | public | HD 16-bit Nordic action side-scroller starring Jesse (Freyja) and Colby (Torsten); playable Canvas2D runtime and Godot 4.x HD-2D asset pipeline. |
| [nordic-pattern-generator](nordic-pattern-generator.md) | game-tool | active | public | Deterministic 5-layer procedural Fair Isle and cable-knit seamless tile engine with .knit DSL, CLI and zero-dependency web studio. |

Local sibling repos not in the catalog: older games (arthurian, catxzzon, cheesemageddon, clubpharmacy, pawfall, rat-ops, dumb-bunny, super-mamsclub-fighter) appear in the foreman's machinery catalog as historical projects, and `game-factory-action-catalog` and `game-factory-pipeline-wt` are git worktrees of game-factory.
