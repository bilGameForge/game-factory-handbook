# nordic-pattern-generator

> Deterministic 5-layer procedural Fair Isle and cable-knit seamless tile engine with .knit DSL, CLI and zero-dependency web studio.

| | |
|---|---|
| GitHub | [bilGameForge/nordic-pattern-generator](https://github.com/bilGameForge/nordic-pattern-generator) |
| Local sibling | `../game-catalog/nordic-pattern-generator` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `nordic-pattern-generator` |
| Role | game-tool |
| Status | active (as of 2027-01-01) |
| Visibility | public |
| Owner persona | machinist (see [05](../05-agents-and-sessions.md#personas)) |

## Purpose

A deterministic 5-layer procedural Nordic Fair Isle and cable-knit tile generator (`primitives.py`, `elements.py`, `pattern_collections.py`, `renderer.py`, `compiler.py`). Compiles human-readable `.knit` DSL files into horizontally seamless PNG, SVG, and JSON outputs with 4 knit shaders (`stockinette`, `garter`, `rib_2x2`, `cable_knit`), named yarn palettes, automated wrap-seam verification, and an offline interactive HTML5 studio.

## Status

- Branch `main` at `d1450cb`, pushed (public, Apache-2.0). Evidence: `./scripts/verify.sh` (`45` pytest + `4` seamless tile checks + `9` browser studio checks, `0` fail).

## CLI and entry points

- `nordic-knit compile|render|gallery|verify-tile`: structured CLI supporting `--json` (`{ok, data, error}` envelope).
- `./scripts/verify.sh`: runs pytest, regenerates the showcase gallery, and verifies horizontal seamlessness on all example tiles.
- Zero-dependency studio: `web/index.html` and `docs/index.html` (live `.knit` preview, 2x2 seamless toggle, PNG/SVG/`.knit` export).

## Key docs

`ARCHITECTURE.md` covers the 5-layer pipeline and seamless horizontal tiling math; `AGENTS.md` defines repository conventions.

- [`README.md`](https://github.com/bilGameForge/nordic-pattern-generator/blob/HEAD/README.md)
- [`AGENTS.md`](https://github.com/bilGameForge/nordic-pattern-generator/blob/HEAD/AGENTS.md)
- [`ARCHITECTURE.md`](https://github.com/bilGameForge/nordic-pattern-generator/blob/HEAD/ARCHITECTURE.md)

## Integration points

- **jesse-the-grey**: shares the `@nordic_knit_game` palette tokens and generates horizontally seamless Fair Isle and cable-knit parallax tiles for Godot 4 `Parallax2D` backdrop layers.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
