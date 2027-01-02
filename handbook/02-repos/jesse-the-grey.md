# Jesse the Grey

> HD 16-bit Nordic action side-scroller starring Jesse (Freyja) and Colby (Torsten); playable Canvas2D runtime and Godot 4.x HD-2D asset pipeline.

| | |
|---|---|
| GitHub | [bilGameForge/jesse-the-grey](https://github.com/bilGameForge/jesse-the-grey) |
| Local sibling | `../game-catalog/JesseTheGrey` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `jesse-the-grey` |
| Role | game |
| Status | active (as of 2027-01-02) |
| Visibility | public |
| Owner persona | designer (see [05](../05-agents-and-sessions.md#personas)) |
| Checkpoint | `docs/CHECKPOINT.md` (tracked in git). |

## Purpose

An HD 16-bit Nordic 2.5D action-platformer starring dilute tortie **Jesse the Grey (Freyja)** and orange tabby brawler **Colby (Torsten)**. Ships a playable zero-dependency Web Canvas2D runtime (`1280x720`, `imageSmoothingEnabled = false`, deterministic 60 Hz simulation, Web Audio Dorian synth) alongside a Godot 4.x HD-2D asset intake and sprite-slicing pipeline (`92` verified HD 16-bit runtime assets: `32` canonical intake + `60` sliced sprites, `@nordic_knit_game` and `@nordic_pixel_vfx` style kits, and offline companion puddle specs).

## Status

- **4 playable Nordic stages**: Viking Longhouse (Mild) -> Winter Frost Woods -> Great Hall & Cernunnos Shrine -> 3-layer 2.5D Parallax Viking Longship Voyage to Iceland, featuring Stag Morph, 3 Cernunnos elemental puddles (Paralyzing Ice, Drowning Whirlpool, Fire Pee), hero swap, and 4 mythic enemy types.
- Branch `main` at `9cc8a1f` (2027-01-02), pushed (public, Apache-2.0). Evidence: `npm run verify` (`11` node tests + `15` browser playtest checks + `92` verified HD assets, `0` fail).

## CLI and entry points

- `npm run verify`: deterministic simulation tests, 4-stage autopilot, ES module and art reference checks.
- `npm run serve`: local zero-dependency Web Canvas2D dev server (`--host`, `--port`).
- `uv run tools/assets/slice_nordic_sheet.py`: connected-component sprite-sheet slicer emitting bottom-center-pivoted PNG slices and `<prefix>_manifest.json`.

## Key docs

`ARCHITECTURE.md` is the contract; `AGENTS.md` defines the HD 16-bit rendering and Godot 4.x import spec.

- [`README.md`](https://github.com/bilGameForge/jesse-the-grey/blob/HEAD/README.md)
- [`AGENTS.md`](https://github.com/bilGameForge/jesse-the-grey/blob/HEAD/AGENTS.md)
- [`ARCHITECTURE.md`](https://github.com/bilGameForge/jesse-the-grey/blob/HEAD/ARCHITECTURE.md)
- [`docs/GAME-PLAN.md`](https://github.com/bilGameForge/jesse-the-grey/blob/HEAD/docs/GAME-PLAN.md)
- [`assets/INDEX.md`](https://github.com/bilGameForge/jesse-the-grey/blob/HEAD/assets/INDEX.md)

## Integration points

- **nordic-pattern-generator**: companion tool producing horizontal seamless Fair Isle and cable-knit parallax tapestries (`@nordic_knit_game` palette) for Godot 4 `Parallax2D`.
- **game-skills**: reusable Gemini RGBA asset intake tooling (`gemini_intake.py`) contributed via PR.
- **gantt-swarm-tracker**: swarm session progress and live `appUrl` dashboard wiring over `.tracker/`.

## Checkpoint and handoff

`docs/CHECKPOINT.md` (tracked in git). Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
