# 06 Secrets

How credentials are handled across the ecosystem. Short version: **no secret ever lives in a repo, a prompt, a log or an agent's context.** Tools that need one get it from the environment of their own process, placed there by `skeeper`.

> Checked on 2026-12-20 against [secret-keeper](02-repos/secret-keeper.md) `16771f8` (131 tests passed, 1 skipped; `skeeper --help` and `skeeper backends` were run). The repo is committed locally and will be pushed as a **private** GitHub repo.

## The problem

Before secret-keeper, credentials were handled ad hoc:

| Where | How |
|---|---|
| plane-sync | a `*_CMD` credential hook, then `$PLANE_API_KEY`, then a 0600 file |
| Meshy (3D generation) | a key file |
| bilterm, buildwatch | token files |
| audio-build-subsys, ai-audio-pipeline | `GEMINI_API_KEY` in the shell environment |

Each is reasonable alone, but there was no common place to see which secrets exist, who needs them, or whether any leaked into a file.

## The design

```mermaid
flowchart LR
  subgraph store["Backends (one active per secret)"]
    SD["systemd-creds (default)"]
    GPG["gpg"]
    FILE["file 0600"]
    ENV["env"]
    KR["keyring"]
    CMD["command"]
    CLOUD["6 cloud stubs: GCP, AWS, Azure,<br/>Vault, 1Password, Bitwarden"]
  end
  MAN["project manifest<br/>names only, no values"] --> SK
  store --> SK["skeeper"]
  SK -- "exec injection" --> CHILD["child process<br/>(factory, gw, audio-build, ...)"]
  AGENT["AI agent"] -- "runs: skeeper exec --only name -- cmd" --> SK
  AGENT -. "never sees values" .- CHILD
  SK --> AUD["audit log (names, not values)"]
```

- **Exec injection.** `skeeper exec --only <name> -- <command>` (or `--manifest .`) starts the command and places the needed secrets in the child's environment. The agent sees the command's output, never the key. Output is scanned and redacted where possible.
- **Manifest.** A project declares which secret *names* it needs in a `secrets.manifest.toml`; `skeeper manifest check .` reports what is missing. The manifest holds no values and is safe to commit.
- **Scan.** `skeeper scan .` finds undeclared environment variables and hard-coded secrets, with values masked.
- **Catalog.** `skeeper catalog update <dirs>` builds a central view of which repos use which secrets.
- **Doctor and audit.** `skeeper doctor` checks hygiene (it lists key-looking files in the home directory by path and permissions without opening them); the audit log records each value-releasing action (who, what, when; never the value or command arguments) and fails closed if it cannot be written.
- **Other delivery.** `skeeper cmd <name>` prints a `NAME_CMD` hook line for tools that support one (plane-sync's `PLANE_API_KEY_CMD`); `skeeper file <name> --ttl N` writes a 0600 tmpfs file that deletes itself; `skeeper get` prints only to a non-terminal or with `--reveal` and is not for agent sessions.
- **MCP server.** `skeeper-mcp` exposes `list_secrets`, `secret_status`, `scan_repo`, `doctor` and `run_with_secrets`; no tool returns a value.
- **Backends.** Six local (`systemd-creds` default, `gpg`, `file` which is plaintext at rest and meant for import only, `env` and `command` as read-only references, `keyring` which needs `secret-tool`) and six cloud stubs that report `unavailable`.
- **Foreman records.** With `SKEEPER_FLX=1` each audited action also appends a metadata-only `flx.record` (`fm:Operation`) for the foreman register.
- **Python standard library only**; cryptography is delegated to `systemd-creds` or `gpg`. The repo is **private** because it is a security tool.
- Importing real keys (`skeeper import file|env`) is a manual step for the owner. Agents never do it.

## What each ecosystem repo needs

| Repo | Secret | When |
|---|---|---|
| audio-build-subsys | `GEMINI_API_KEY` | Google providers (lyria, gemini-tts, omni-sfx) |
| ai-audio-pipeline | Gemini API key | real (non-`--fake`) runs |
| game-factory | Meshy API key | `image_to_3d` and Meshy capabilities |
| game-pipeline | Meshy and Tripo keys | `--real` mode only |
| plane-sync | Plane API key | every sync |
| gateway | none of its own; per-service lists | the service descriptor names the secrets and the modes that need them |

The gateway's service descriptors list secret names per mode (for example Meshy only in `real`), so `fake` and `offline` runs never need credentials. The gateway redacts values from anything it logs or emits as FLX events.

## Rules for everyone

1. Never put a key, token or password in a file that is committed, in a prompt, in a checkpoint, or in a log.
2. Prefer `skeeper exec --only <name> -- <command>`; fall back to an environment variable the owner exported.
3. Cost caps are a safety control too: `--max-cost` on every paid call.
4. If a secret leaks, say so immediately; rotation is the owner's job.
5. Docs and examples use placeholders such as `<YOUR_KEY>`, never real-looking values.
6. Build host names, private addresses and local home paths are treated as sensitive too: they do not go into published files (see [conventions](07-conventions.md)).
