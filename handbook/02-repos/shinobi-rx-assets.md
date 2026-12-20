# shinobi-rx-assets

> Hash-locked shared asset library (characters, looks) in the game-factory library format.

| | |
|---|---|
| GitHub | [bsommers/shinobi-rx-assets](https://github.com/bsommers/shinobi-rx-assets) |
| Local sibling | `Shinobi-Rx/assets-library` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `shinobi-rx-assets` |
| Role | assets |
| Status | active (as of 2026-12-20) |
| Visibility | public |
| Owner persona | designer (see [05](../05-agents-and-sessions.md#personas)) |
| Checkpoint | None needed; the repo is small and clean. |

## Purpose

Shared asset library for Shinobi Rx and Pallet Runner in the game-factory asset-library format: `library.json` manifest, `assets/<id>/asset.json` descriptors, generated `INDEX.json` and `INDEX.md`. Asset types: `character` (named cast with a `bible.json` and a reference plate) and `look` (reusable art style, armour or uniform packs that carry no face). Compose looks such as `look.inked-feudal-character-art` plus `look.mams-club-cyber-shinobi-uniform`.

## Status

- Branch `main` at `0c73986`, clean, public, last commit 2026-12-14. Apache-2.0, assets self-owned.

## CLI and entry points

- `node tools/library/validate-cli.mjs validate .` and `... index .` (Node 22 or newer).

## Key docs

Browse `INDEX.md`.

- [`README.md`](https://github.com/bsommers/shinobi-rx-assets/blob/HEAD/README.md)
- [`INDEX.md`](https://github.com/bsommers/shinobi-rx-assets/blob/HEAD/INDEX.md)

## Integration points

- **shinobi-rx and pallet-runner**: consume it through a hash-locked `assets.lock.json`.
- **game-factory**: defines the library and `look` asset type; `library publish` and `find-reuse-assets` skills.

## Checkpoint and handoff

None needed; the repo is small and clean. Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

The repo directory is `assets-library` locally; the GitHub name is `shinobi-rx-assets`.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
