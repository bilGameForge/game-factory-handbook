# Pixel Shinobi Rx

> 2D pixel-art stealth/action platformer starring Neo; web Canvas2D, slice 1 (Stone Ruins) playable.

| | |
|---|---|
| GitHub | [bsommers/pixel-shinobi-rx](https://github.com/bsommers/pixel-shinobi-rx) |
| Local sibling | `Shinobi-Rx/pixel-shinobi-rx` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `pixel-shinobi-rx` |
| Role | game |
| Status | active (as of 2026-12-20) |
| Visibility | public |
| Owner persona | designer (see [05](../05-agents-and-sessions.md#personas)) |
| Checkpoint | `CHECKPOINT.md` at the repo root. |

## Purpose

The third game: a 2D side-scrolling pixel-art ninja stealth/action platformer starring Neo, built on the web Canvas2D stack. Source specs (HUD, a 5x4 Neo sprite sheet, four biomes, a Sprite and Tileset Editor concept) live in the hub's `raw-specs/`.

Decisions taken 2026-12-20 (the earlier open questions are closed): web Canvas2D; art from both procedural kit rigs first and the generated 5x4 sheet keyed to alpha later; the sprite editor is folded into game-factory's sprite tool; first slice is Level 1-2 Stone Ruins; public repo, Apache-2.0.

## Status

- **Slice 1 is playable**: Level 1-2 Stone Ruins (72x18 tiles) with Neo, guards, a wisp, spikes with checkpoint respawn, katana slash, silent takedown, vials, combo and the full HUD; plus audio (SFX for all 11 sim events, a looping theme, jingles).
- Branch `main` at `799b9ff`, pushed. Evidence: 208 tests, verify, build and `smoke:web` green on the Linux build host; the bot clears 10 of 10 seeds at skill 1. Nine uncommitted entries (Neo sheet loader, sprite tools) on 2026-12-20.
- Next: playtest feel (jump and slash tuning, audio mix by ear), key the 5x4 sheet to alpha, editor work in game-factory.

## CLI and entry points

- `npm run verify`, `npm run build`, `npm run smoke:web` (scaffolded from `factory new --web`).

## Key docs

`ARCHITECTURE.md` is the contract; `AGENTS.md` has agent rules.

- [`README.md`](https://github.com/bsommers/pixel-shinobi-rx/blob/HEAD/README.md)
- [`ARCHITECTURE.md`](https://github.com/bsommers/pixel-shinobi-rx/blob/HEAD/ARCHITECTURE.md)
- [`AGENTS.md`](https://github.com/bsommers/pixel-shinobi-rx/blob/HEAD/AGENTS.md)

## Integration points

- **game-factory**: scaffold, art-kit, character-kit humanoid rig, audio-kit, `tools/sprites.mjs`.
- **pallet-runner**: Neo's rig is reused.
- **shinobi-rx-assets**: shared cast art.
- **Lines (planned)**: a `flx.game` model for this game once its mechanics settle.

## Checkpoint and handoff

`CHECKPOINT.md` at the repo root. Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

An earlier brief described this game as planned with open decisions; the checkpoint shows them decided and slice 1 built, so this page follows the checkpoint.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
