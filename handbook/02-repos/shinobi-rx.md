# Mam's Club: Shinobi Rx

> Mams Club: Shinobi Rx - 3D cyber-shinobi stealth on Godot 4.7 (Sagano bamboo and Kurogane castle missions).

| | |
|---|---|
| GitHub | [bsommers/shinobi-rx](https://github.com/bsommers/shinobi-rx) |
| Local sibling | `Shinobi-Rx/shinobi-rx` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `shinobi-rx` |
| Role | game |
| Status | released (as of 2026-12-20) |
| Visibility | public |
| Owner persona | designer (see [05](../05-agents-and-sessions.md#personas)) |
| Checkpoint | `docs/CHECKPOINT.md` (git-ignored, local). |

## Purpose

**The Prescription of Shadows**: a 3D third-person cyber-shinobi stealth game on Godot 4.7 (genre `mystery-action-3d`). Cyber-shinobi pharmacists infiltrate fortresses, gather reagents, craft antidotes and deliver them. Playable loop: scout, craft a tonic at the alembic, infiltrate, gather three Night-Lotus, deliver; guards have a sight cone with ray occlusion and an alert meter; caught and fell are fail states.

Two missions, selectable on the title screen: **Sagano bamboo** and **Courtyard of Castle Kurogane** (data-driven: `data/missions/*.json`, levels, recipes). The game is contract-first (JSON Schemas in `contracts/` mirrored by zero-dependency JS validators and GDScript) with deterministic botplay.

## Status

- Released **v0.3.0** at `87d6d92`, pushed with a GitHub release and a Linux tarball; Pages site live. Clean tree.
- Gate on the Linux build host 2026-12-20: Godot 68 passed / 0 failed, `VERIFY OK`, package and smoke boot both missions.
- Not verified by a human yet: guard fairness and camera feel (the Sagano tests teleport the player).

## CLI and entry points

- `bash scripts/verify.sh` (the one gate), `tools/godot.sh --path game` (play), `tools/package_linux.sh && tools/smoke_linux.sh`, `node tools/botplay-sagano.mjs --seed 1`.
- `FACTORY_BIN=/path/to/factory scripts/verify.sh` points the gate at a game-factory checkout.

## Key docs

`docs/TESTING.md` is the playtest guide; `spec.md` and `plan.md` hold the contract-first spec.

- [`README.md`](https://github.com/bsommers/shinobi-rx/blob/HEAD/README.md)
- [`docs/TESTING.md`](https://github.com/bsommers/shinobi-rx/blob/HEAD/docs/TESTING.md)
- [`spec.md`](https://github.com/bsommers/shinobi-rx/blob/HEAD/spec.md)
- [`plan.md`](https://github.com/bsommers/shinobi-rx/blob/HEAD/plan.md)

## Integration points

- **game-factory**: scaffolded and synced from it; the level loader is factory-shared (do not edit it; colour pieces in the mission scene).
- **shinobi-rx-assets**: hash-locked cast and looks.
- **pallet-runner**: reads unlock drop files (`--unlocks-dir`, `SHINOBI_UNLOCKS_DIR`, `unlocks/` next to the binary, or `../pallet-runner/out/unlocks`).
- **Lines**: `examples/shinobi-rx/game.json` is the first `flx.game` mechanics model, grounded in `game/scripts/mission/` (sight cone, alert meter, cover, pickups, crafting, deliver, extract).

## Checkpoint and handoff

`docs/CHECKPOINT.md` (git-ignored, local). Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

Do not commit or push without being asked; releases need fresh approval each time.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
