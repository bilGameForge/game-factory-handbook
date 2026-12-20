# Mam's Club: Pallet Runner

> High-Rack Havoc - zero-dependency web Canvas2D warehouse arcade companion, playable on GitHub Pages.

| | |
|---|---|
| GitHub | [bsommers/pallet-runner](https://github.com/bsommers/pallet-runner) |
| Local sibling | `Shinobi-Rx/pallet-runner` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `pallet-runner` |
| Role | game |
| Status | released (as of 2026-12-20) |
| Visibility | public |
| Owner persona | designer (see [05](../05-agents-and-sessions.md#personas)) |
| Checkpoint | `docs/CHECKPOINT.md` (git-ignored because `docs/` is the Pages root). |

## Purpose

**High-Rack Havoc**: a Donkey Kong-style warehouse arcade companion to Shinobi Rx. Zero-dependency web Canvas2D, single-file build hosted on GitHub Pages. Three runners with different builds (Neo, Kiko, Benkai), run, climb, jump and stun; drums and girders as hazards; contracts; a deterministic botplay contract (the bot clears 5 of 5 stages).

Art: pixel-art runner sprites (20x32 rigs built on the factory character-kit humanoid rig; idle, run, climb, jump, stun; mirrored left set; OffscreenCanvas blit with a coloured-rect fallback in Node), a warehouse restyle, and a switchable **detailed 16-bit art mode** (F2, Options, `?art=detailed`) with 40x64 HD runners and an HD backdrop.

## Status

- Branch `main` at `4f3a909`, pushed, Pages live. Sprites `0f85cb1`, warehouse restyle `7a355b7`, art-mode switch `ed83ced`, HD runners `efeeba2`, detailed backdrop `4f3a909`. Step 4 work (HD drums and girders) is in progress and uncommitted on 2026-12-20: `drum-sprites-hd.js`, `girders-hd.js`, their tests, and a rebuilt `docs/play`.
- Evidence: `npm run verify` 266 of 266 on the Linux build host; sprite tests RS-01..08, art-mode AM-01..06, HD-01..06, WD-01..05; `node tools/sprites.mjs` reports SPRITES OK.
- Next: finish step 4, detailed drums (32x32) and I-beam girders with ladders; until it lands the detailed set borrows the classic drums, girders and ladders.

## CLI and entry points

- `npm run verify`, `npm run build`, `npm run smoke:web`, `node tools/sprites.mjs <module> --bg <hex>`, `node site-src/sync.mjs --check`.

## Key docs

`docs/TESTING.md` is the playtest guide; `docs/architecture.md` covers layers and the cross-progression seam.

- [`README.md`](https://github.com/bsommers/pallet-runner/blob/HEAD/README.md)
- [`docs/TESTING.md`](https://github.com/bsommers/pallet-runner/blob/HEAD/docs/TESTING.md)
- [`docs/architecture.md`](https://github.com/bsommers/pallet-runner/blob/HEAD/docs/architecture.md)
- [`spec.md`](https://github.com/bsommers/pallet-runner/blob/HEAD/spec.md)

## Integration points

- **game-factory**: kits and tools synced in (`src/kits/`, `tools/sprites.mjs`, `tools/check-imports.mjs`).
- **shinobi-rx**: writes unlock drop files that Shinobi Rx consumes.
- **pixel-shinobi-rx**: Neo's rig is reused there.
- **Lines**: `examples/pallet-runner/game.json` is a `flx.game` mechanics model grounded in `src/` (run, climb, jump, stun, drums, girders, contracts).

## Checkpoint and handoff

`docs/CHECKPOINT.md` (git-ignored because `docs/` is the Pages root). Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

Pallet Runner was the dogfood project for the sprite creator: the factory kit produced pixel-identical output to the hand-built rig.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
