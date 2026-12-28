# ai-audio-pipeline

> Lyria-powered game audio: stems, loop crossfades, sync verification and non-destructive Godot wiring via CLI and MCP.

| | |
|---|---|
| GitHub | [bilGameForge/ai-audio-pipeline](https://github.com/bilGameForge/ai-audio-pipeline) |
| Local sibling | `ai-audio-pipeline` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `ai-audio-pipeline` |
| Role | audio |
| Status | active (as of 2026-12-26) |
| Visibility | public |
| Owner persona | machinist (see [05](../05-agents-and-sessions.md#personas)) |
| Checkpoint | `docs/CHECKPOINT.md`. |

## Purpose

Automated game audio generation with Google Lyria (`lyria-4`, `lyria-3.5`, `lyria-3-clip-preview`): batch music and stems, FFmpeg loop crossfades, frame-locked stem verification (`verify-sync`) and non-destructive Godot 4 wiring (`.import` sidecars with `uid://` preserved, `Music` bus layout, `AudioManager` autoload).

This is the repo the user calls "ai-audio-subsys". All nine capabilities live once in a dispatcher and are exposed as Python, the `ai-audio` CLI and the `lyria-mcp` stdio server. An offline `--fake` mode covers every command.

## Status

- Python 3.11+, branch `main`, public, docs site on [GitHub Pages](https://bilgameforge.github.io/ai-audio-pipeline/).
- `generate-music`, `stream-realtime`, and `export-stems` support `lyria-4` via the `v1beta` Interactions API (with `models/lyria-realtime-exp` retained as a legacy alias). Each stem/realtime request returns a complete audio response that is normalized to 48 kHz 16-bit stereo PCM.
- On macOS, FFmpeg discovery prefers `PATH` and falls back to `/opt/homebrew/bin` and `/usr/local/bin` for desktop apps launched outside a shell.

## CLI and entry points

- `ai-audio <command> ... [--fake]` with nine commands; `lyria-mcp` for MCP clients.
- Bare result JSON; errors `{"error":{code,message,details}}` with UPPER_CASE codes; exit codes 0 to 10.

## Key docs

See the README features list, `docs/architecture.md` and `docs/running.md`.

- [`README.md`](https://github.com/bilGameForge/ai-audio-pipeline/blob/HEAD/README.md)
- [`AGENTS.md`](https://github.com/bilGameForge/ai-audio-pipeline/blob/HEAD/AGENTS.md)
- [`docs/architecture.md`](https://github.com/bilGameForge/ai-audio-pipeline/blob/HEAD/docs/architecture.md)
- [`docs/running.md`](https://github.com/bilGameForge/ai-audio-pipeline/blob/HEAD/docs/running.md)

## Integration points

- **Gateway**: service `ai-audio` (dialect `aa`): exit 0 maps to `succeeded`, anything else to `failed`.
- **Godot games**: the wiring output targets any Godot 4 project ([shinobi-rx](shinobi-rx.md) is the natural consumer).
- **Secrets**: needs a Gemini API key; see [secrets](../06-secrets.md).

## Checkpoint and handoff

`docs/CHECKPOINT.md`. Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

Strict trust boundaries: FFmpeg runs without a shell, with a protocol whitelist and explicit demuxers.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
