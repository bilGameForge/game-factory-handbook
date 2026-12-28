# game-pipeline

> YAML-manifest asset pipeline: cached, cost-capped stages from reference art to models, environments, audio and video.

| | |
|---|---|
| GitHub | [bilGameForge/game-pipeline](https://github.com/bilGameForge/game-pipeline) |
| Local sibling | `game-pipeline` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `game-pipeline` |
| Role | pipeline |
| Status | active (as of 2026-12-20) |
| Visibility | private |
| Owner persona | machinist (see [05](../05-agents-and-sessions.md#personas)) |
| Checkpoint | `docs/CHECKPOINT.md`, plus `docs/LEARNINGS.md`. |

## Purpose

Builds game assets from reference art and a YAML manifest. Stages run in dependency order, outputs are cached by content, paid steps are priced before anything runs, and later phases (audio, speech, NPCs, video) are switched on with feature flags without re-paying for what exists.

Manifest `schema_version: 1`; stage ids match `^[a-z][a-z0-9_]{0,63}$`; inputs wire stages with `@stage.port`. Node types include `mask_to_spline`, `image_to_3d` (Meshy via game-factory, Tripo), `mesh_enhance` (Blender), `procedural_water|env|scatter`, `npc_definitions`, `audio_bank`, `tts_speech`, `video` and a generic `exec`.

## Status

- Python (uv) project on the private GitHub repository, branch `main`.
- Plan statuses `CACHED|STALE|PENDING|BLOCKED|DISABLED`; run outcomes `BUILT|FAILED|SKIPPED|SKIPPED_BUDGET`; modes `fake|offline|real`.

## CLI and entry points

- `uv run game-pipeline nodes|validate|inventory|plan|run <pipeline.yaml>`; `--real --max-cost USD --stage <id>` for a paid single stage.
- Every command takes `--json` and prints `{ok,data,error,next}`; exit codes 0 ok, 1 failed, 2 bad input, 3 not found, 4 conflict.
- Writes `build/events.jsonl` (run_start, stage_start, stage_done, stage_failed, stage_skipped, run_end, cost, exec, resume), `build/ledger.jsonl` (cost rows), `state/<stage>.json` and `<file>.pipeline.json` provenance sidecars.

## Key docs

The README is the manual; `docs/LEARNINGS.md` records what went wrong.

- `README.md`
- `docs/LEARNINGS.md`
- `docs/CHECKPOINT.md`

_These links start working once the repo is pushed._

## Integration points

- **game-factory**: `pipeline.nodes|validate|plan|run` capabilities (branch `feat/game-pipeline-capabilities`).
- **audio-build-subsys**: `audio_bank` and `tts_speech` stages.
- **Gateway**: service `game-pipeline` (dialect `gp`).
- **Lines**: an adapter maps `events.jsonl` to FLX events: epoch-float times become ISO-8601, `CACHED` becomes `cached`, `BUILT` becomes `succeeded`, `SKIPPED_BUDGET` becomes `skipped`.

## Checkpoint and handoff

`docs/CHECKPOINT.md`, plus `docs/LEARNINGS.md`. Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

Cloning requires access to the private repository.

## Model reuse before spending

Before paid Meshy or Tripo work, check the local vault and confirm spending authority. Configured Factory Meshy and Pipeline Tripo submissions pause on possible reuse or unavailable checks. Inspect digest prefixes with `bgf vault search PREFIX`. Recover existing jobs or reuse compatible licensed assets first. Use `BGF_VAULT_REVIEWED=1` only for a reviewed, authorized submission. Never persist it or retry automatically.

Use `bgf vault studio` for Studio exports. Run `bgf vault archive` to preserve local copies and `bgf vault verify` to check integrity. The [vault dashboard](http://127.0.0.1:8423/) shows archive coverage and the last sync. See the [vault guide](https://github.com/bilGameForge/game-universe/blob/main/docs/VAULT.md) for scheduled retrieval.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
