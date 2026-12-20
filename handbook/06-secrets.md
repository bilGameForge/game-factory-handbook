# 06 Secrets

How credentials are handled across the ecosystem. Short version: **no secret ever lives in a repo, a prompt, a log or an agent's context.** Tools that need one get it from the environment of their own process, placed there by `skeeper`.

<!-- refresh-after: secret-keeper -->
> [secret-keeper](02-repos/secret-keeper.md) was being built when this page was written. The design below comes from the shared brief; confirm commands and backend names against the repo once it exists.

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
    CLOUD["cloud managers (stubs, later)"]
  end
  MAN["project manifest<br/>names only, no values"] --> SK
  store --> SK["skeeper"]
  SK -- "exec injection" --> CHILD["child process<br/>(factory, gw, audio-build, ...)"]
  AGENT["AI agent"] -- "runs: skeeper exec -- cmd" --> SK
  AGENT -. "never sees values" .- CHILD
  SK --> AUD["audit log (names, not values)"]
```

- **Exec injection.** `skeeper` starts the command and places the needed secrets in the child's environment. The agent sees the command's output, never the key. Output is scanned and redacted where possible.
- **Manifest.** A project declares which secret *names* it needs (and in which modes, such as real versus fake). The manifest holds no values and is safe to commit.
- **Scan.** Looks for secrets that leaked into files or history.
- **Catalog.** A list of known secrets and where they are used.
- **Doctor and audit.** Checks the setup is sound and records each use (name, time, caller), never the value.
- **MCP server.** `skeeper-mcp` exposes the same functions to MCP clients, still without returning values.
- **Python standard library only**; the repo is planned **private** because it is a security tool.
- Importing real keys is a manual step for the owner. Agents never do it.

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
2. Prefer `skeeper exec -- <command>`; fall back to an environment variable the owner exported.
3. Cost caps are a safety control too: `--max-cost` on every paid call.
4. If a secret leaks, say so immediately; rotation is the owner's job.
5. Docs and examples use placeholders such as `<YOUR_KEY>`, never real-looking values.
6. Build host names, private addresses and local home paths are treated as sensitive too: they do not go into published files (see [conventions](07-conventions.md)).
