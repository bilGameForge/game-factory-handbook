# Game Factory Console and Coordinator

Start with the [catalog](../catalog/repos.json) and [coordination rules](07-conventions.md#coordination). The console answers three questions before dispatch. What does the player experience? Which assets and jobs make it possible? Can the result run within the selected target's constraints?

## First five minutes

From a checkout of [game-factory](02-repos/game-factory.md) with Node 22 or newer, run the following.

```sh
bin/gf design validate --project examples/console
bin/gf status --project examples/console --json
bin/gf serve --project examples/console
```

Open the local URL printed by the server. Beacon Run is a fictional fixture. Follow Mara through the pier and lantern room, then inspect the missing bell and pilot rig. Compare the queued web station and blocked handheld station with the actual files. These are deliberately different signals. No paid service or emulator is needed.

For a real game, create its plan once with `bin/gf init "Title" --project GAME`. Keep the plan beside the game so it can travel with a branch. Use the [console guide](https://github.com/bilGameForge/game-factory/blob/main/docs/CONSOLE.md) for command details and [example](https://github.com/bilGameForge/game-factory/blob/main/examples/console/design/project.json) for field names.

## Ownership and handoff

| Decision | Authoritative input | Who acts next |
| --- | --- | --- |
| Tool and repo discovery | Handbook catalog, authenticated GitHub metadata and local Git refs | Operator confirms matches and excludes false positives |
| Narrative and player intent | Game's design/project.json with beats, cast, places, loops and target profiles | Designer reviews branches, playability, input and recovery |
| Implementation coverage | Game's .flx/game.json and [Lines](02-repos/game-factory-lines.md) | Analyst checks ability evidence and gaps |
| Work and blockers | Station bindings and .flx/events/*.jsonl | [Foreman](02-repos/game-factory-foreman.md) checks the full projection and assigns an owner |
| Tool operations | [Gateway](02-repos/game-factory-gateway.md) policy and approved builders | Operator checks costs, permissions and artifacts |
| Acceptance | Playtests, measured outputs and Foreman decisions | Designer accepts, rejects or requests a revision |

The console belongs in game-factory because the existing registry already serves the plan validator over CLI, HTTP, MCP and library calls. The browser and terminal read the same snapshot code. This keeps the handbook documentation-only. Separate the console into a service if persistent multi-user scheduling, authentication or independent deployment becomes necessary.

## From story to playable build

1. Use the [game skills](02-repos/game-skills.md) entry `plan-game-design`. Specify one player goal, a recovery route, a cast member and an encounter. Name the actions before tuning them. Link gameplay verbs to the existing catalog and keep genre and style tags.
2. Name the producing station for each outstanding task. Connect assets by project-relative paths. Validate references with `design.validate`. It checks the plan, while `gf status` checks file presence. Record a separate playtest before accepting the result.
3. Use `factory-console` to compare local checkouts with bilGameForge and bsommers. Keep inventory reports private. Include default-branch checks explicitly with `--github --checks`. Names, descriptions and topics are heuristics. A missing checkout is scoped to the selected root and depth.
4. Adapt tracker, game-pipeline and audio-build data with Lines. Validate the writer files before placing them in the project. Use `gf jobs --follow` for recent updates. Never dispatch a retry solely because a station is absent from that bounded feed.
5. Use `target-matrix` for input requirements, export presets and byte gates. Review any external executable before using `--execute`. Do not put credentials or absolute executable paths in version-controlled plans.

## Platform review

| Family | Evidence before release |
| --- | --- |
| Browser | Package bytes, streaming, first gesture audio, touch and keyboard |
| Phones | iOS and Android safe areas, touch, compressed assets, thermal behavior and signing |
| Tablets | iPad and Android tablet layouts, resizing and alternate inputs |
| Desktop | Windows, macOS and Linux packaging, architecture, gamepad and window modes |
| Retro | Cartridge or disc layout, memory map, graphics and sound budgets, controller mapping and emulator boot |

Retro presets cover NES, SNES, GB, GBC, GBA, Genesis, N64, PS1, PS2 and Dreamcast. Starter values are editable project policies. Record hardware-specific evidence independently. An emulator detected on PATH is not a successful boot.

## Implementation boundary and backlog

The loopback dashboard defaults to viewing. Follow the [live controls guide](https://github.com/bilGameForge/game-factory/blob/b9967cc391f404ca26ef5fb175ade16853c397c0/docs/CONSOLE.md#live-controls) for a private editable copy. Keep the operator key outside the project. Save checks plan revisions. Restrict worker and builder IDs and enforce gateway approvals and spending limits in trusted wrappers. Watch restarts only the session emulator after a matching successful build with a changed artifact within budget. Test failure handling before enabling real work.

| Follow-up | Acceptance test |
| --- | --- |
| Long-running coordinator and event streaming | Reconnect after restart without double-counting events. Redact logs and distinguish stale workers from failed work. |
| Asset dependency graph and profile-specific export | Change an input and identify only affected exports. Compare measured memory maps, bundle totals and platform constraints. |
| Milestone, issue and workflow drill-down | Keep private data isolated, identify inaccessible repositories and retain provenance for every blocker. |

These follow-ups are design requirements from the console exploration. They are not available commands.

## Start with bgf

After reading the handbook, use the [Factory bootstrap guide](https://github.com/bilGameForge/game-factory/blob/main/docs/CONSOLE.md#bootstrap-with-bgf). With Node 22+ and sibling checkouts, run the Factory bin/bgf executable from your shell.

- Use `bgf ./game` or `bgf OWNER/REPO` for an existing game. Check the source path with `--status`. GitHub checkouts are cached snapshots.
- Open the printed loopback URL. Assets watches source metadata and Pipeline reads FLX. Private planning edits stay separate. Coordinate with the active owner before reconciling changes. Dispatch is limited to offline validation by default.
- Use `bgf new ./game "Title"` only for a new local repo. Add `--godot` to select Godot. Fill in the game plan, spec and asset provenance before assigning work.

## Reading flows and activity

Choose Flow map to trace task prerequisites, level exits and story branches. Click a node for details, drag to rearrange the browser layout and use Play to preview a route. A chapter or proposed milestone is planning evidence. Playback never executes work.

Pipeline distinguishes source FLX, file observations, local worker dispatch and explicit agent reports. The observer writes its own FLX in the private plan workspace. An agent using the same workspace can run `bgf GAME --report task.art --state running` and report the actual outcome with succeeded, blocked, cancelled or failed. Use a stable task ID. Never mark work complete based on file timestamps. See the [console guide](https://github.com/bilGameForge/game-factory/blob/main/docs/CONSOLE.md#flow-map-and-reporting).
