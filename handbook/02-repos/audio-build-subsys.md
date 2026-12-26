# audio-build-subsys

> Music, SFX and speech builds from a TOML manifest with cost previews, sidecar provenance and a lock file.

| | |
|---|---|
| GitHub | [bilGameForge/audio-build-subsys](https://github.com/bilGameForge/audio-build-subsys) |
| Local sibling | `audio-build-subsys` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `audio-build-subsys` |
| Role | audio |
| Status | released (as of 2026-12-25) |
| Visibility | public |
| Owner persona | machinist (see [05](../05-agents-and-sessions.md#personas)) |
| Checkpoint | `docs/CHECKPOINT.md`. |

## Purpose

Music, sound effects and speech for a project through one core exposed three ways: the `audio-build` CLI, the `audio-build-mcp` server and the `audio_build` Python library.

A TOML manifest (`schema=1`) lists `[[asset]]` entries of kind `song|music|stinger|sfx|ambience|speech`. Plans are free previews of a paid build; every file gets a `.audio.json` sidecar and `audio.lock.json` pins results. Providers: `lyria`, `gemini-tts`, `procedural` (free retro sfx), `omni-sfx`, `lyria-vertex`, and `fake` for tests.

## Status

- Released **v0.1.0** at `3ad1688` on 2026-12-25, with a [GitHub release](https://github.com/bilGameForge/audio-build-subsys/releases/tag/v0.1.0) and a changelog. No package is published; install from the tag.
- Python (uv), branch `main`, public, [project site](https://bilgameforge.github.io/audio-build-subsys/) on GitHub Pages.
- Budgets: `--max-cost` caps a request, a per-process call limit applies, the monthly allowance only warns; paid calls are recorded under the user data directory.

## CLI and entry points

- `uv run audio-build sfx blip --out click.wav` (free), `audio-build plan examples/audio.toml` (free preview), `audio-build music "<prompt>" --max-cost 0.25 --out forest.wav`.
- Output is a **bare payload** (no envelope); errors are `{code,message,hint,provider}`; exit codes 0 to 7 and 130 (3 = missing credential, 7 = budget).

## Key docs

The documentation index is `docs/README.md`; start with the quickstart.

- [`README.md`](https://github.com/bilGameForge/audio-build-subsys/blob/HEAD/README.md)
- [`AGENTS.md`](https://github.com/bilGameForge/audio-build-subsys/blob/HEAD/AGENTS.md)
- [`docs/quickstart.md`](https://github.com/bilGameForge/audio-build-subsys/blob/HEAD/docs/quickstart.md)
- [`docs/architecture.md`](https://github.com/bilGameForge/audio-build-subsys/blob/HEAD/docs/architecture.md)
- [`docs/README.md`](https://github.com/bilGameForge/audio-build-subsys/blob/HEAD/docs/README.md)

## Integration points

- **game-pipeline**: called by the `audio_bank` and `tts_speech` stages.
- **Gateway**: service `audio-build` (dialect `ab`), normalised to the envelope.
- **Lines**: build report states map `build` to `queued`, `skip` and `skipped` to `cached`, `blocked` to `blocked`, `built` to `succeeded`, `failed` to `failed`.
- **Secrets**: needs `GEMINI_API_KEY` for Google providers; see [secrets](../06-secrets.md).

## Checkpoint and handoff

`docs/CHECKPOINT.md`. Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

Google output carries a SynthID watermark; check `docs/licensing.md` before shipping.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
