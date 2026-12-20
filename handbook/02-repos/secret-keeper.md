# secret-keeper

> Local-first secrets manager (skeeper) with exec injection so agents never see values; cloud backends later. Private repo.

| | |
|---|---|
| GitHub | [bsommers/secret-keeper](https://github.com/bsommers/secret-keeper) (planned, private; not pushed yet) |
| Local sibling | `../security/secret-keeper` (relative to `HANDBOOK_SRC_ROOT`) |
| Catalog id | `secret-keeper` |
| Role | security |
| Status | active (as of 2026-12-20) |
| Visibility | private |
| Owner persona | machinist (see [05](../05-agents-and-sessions.md#personas)) |
| Last verified | `16771f8`, 131 passed, 1 skipped (pytest) (2026-12-20) |
| Checkpoint | None; see `AGENTS.md`. |

## Purpose

A **local secrets manager for one developer's machine**, shared by many projects and AI coding agents, designed so cloud managers can be added later behind the same interface. Commands: `skeeper` (CLI) and `skeeper-mcp` (MCP server for agents). Python 3.11 or newer, **standard library only at runtime**; all cryptography is delegated to `systemd-creds` or `gpg`.

The central idea is **exec injection**: `skeeper exec --only <name> -- <command>` runs the command with secrets in the child's environment (no shell), optionally redacting known values from its output, so agents never see values. Also: per-repo manifests (`secrets.manifest.toml`), a scanner for undeclared variables and hard-coded secrets (values masked), a central catalog of which repos use which secrets, `doctor`, an append-only audit log that never holds values, and a 0600 tmpfs `file` delivery with a TTL.

## Status

- Active. One commit; HEAD `16771f8` ("local secrets manager (skeeper CLI + skeeper-mcp) with SPEC and tests"). **131 passed, 1 skipped** (`uv run pytest`). The GitHub repo will be **private** (a security tool); the owner can change that. Not pushed yet.
- Backends, from `skeeper backends`: six local (`systemd-creds` default, `gpg`, `file` flagged as plaintext at rest, `env` and `command` read-only references, `keyring` which needs `secret-tool`) and six cloud stubs (GCP Secret Manager, AWS Secrets Manager, Azure Key Vault, HashiCorp Vault, 1Password, Bitwarden) that report `unavailable` until implemented.
- Importing real keys is left to the owner: `skeeper import file|env ...` migrates existing key files or variables.

## CLI and entry points

- `skeeper set|register|import|rotate|ls|show|meta|rm|get|cmd|file|exec|profile|scan|manifest|catalog|doctor|backends|audit|version`; every command accepts `--json`.
- `get` prints only when stdout is not a terminal or with `--reveal`, and agent sessions are not meant to use it. `skeeper-mcp` exposes `list_secrets`, `secret_status`, `scan_repo`, `doctor` and `run_with_secrets`; no tool returns a value.

## Key docs

Start with the README, then `SPEC/07-threat-model.md`, `SPEC/04-delivery.md` and `SPEC/05-awareness.md`.

- [`README.md`](https://github.com/bsommers/secret-keeper/blob/HEAD/README.md)
- [`AGENTS.md`](https://github.com/bsommers/secret-keeper/blob/HEAD/AGENTS.md)

_These links start working once the repo is pushed._

## Integration points

- **Foreman (optional)**: with `SKEEPER_FLX=1` (or `[audit] flx = true`) each audited action also appends an `flx.record` (type `fm:Operation`, metadata only, never values) to `flx-records.jsonl`.
- **Gateway**: real-mode calls obtain credentials through exec injection; the gateway also redacts values from output and events.
- **plane-sync**: supports a `PLANE_API_KEY_CMD` hook, which `skeeper cmd <name>` can generate.
- **audio-build-subsys, ai-audio-pipeline, game-factory**: `GEMINI_API_KEY` and the Meshy key are the first candidates to migrate.

## Checkpoint and handoff

None; see `AGENTS.md`. Convention: a new session reads the checkpoint first and verifies its state claims. See [agents and sessions](../05-agents-and-sessions.md#checkpoints-and-handoffs).

## Handbook notes

See [06 Secrets](../06-secrets.md). Because the repo is private, link to it from public pages by name only; the links in the Key docs section work only for the owner.

---
Back to the [repo index](README.md) · [catalog entry](../../catalog/repos.json) · [ecosystem map](../01-ecosystem-map.md)
