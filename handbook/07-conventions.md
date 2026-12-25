# 07 Conventions

Short rules that make every repo in the ecosystem feel the same to an agent or a human. New repos follow them from the first commit.

## Coordination

**Everything stays coordinated.** This binds humans and AI agents alike. Repos, [skills](https://github.com/bilGameForge/game-skills) and this handbook describe one system.

| When you change | Also update, in the same working session |
|---|---|
| a command, flag, format, paid behaviour or workflow | the skills that describe it, in [game-skills](02-repos/game-skills.md) |
| a repo's purpose, entry points, status or integrations | its page under [02-repos](02-repos/README.md) and `catalog/repos.json` |
| a factory skill in `game-factory/skills/` | the imported copy (`scripts/import-game-factory.py` in game-skills) |

New game skills go in game-skills. Factory skills tied to game-factory capabilities are the exception until phase 4 of the game-skills plan. If you cannot make the other change yourself, write "game-skills update needed" or "Handbook update needed" in your pull request or checkpoint.

## Envelope and exit codes

Every capability and every new CLI returns the same envelope:

```json
{ "ok": true, "data": {}, "error": null, "next": ["suggested follow-up command"] }
```

On failure, `ok` is false and `error` is `{ "code": "BAD_INPUT", "message": "...", "details": {} }`. Codes are stable strings (`BAD_INPUT`, `NOT_FOUND`, `EXISTS`, `CONFLICT`, `TASK_FAILED`, ...). `next` tells the caller what to do next, which is how agents chain steps without guessing.

| Exit code | Meaning |
|---|---|
| 0 | ok |
| 1 | failed |
| 2 | usage or `BAD_INPUT` |
| 3 | `NOT_FOUND` |
| 4 | `CONFLICT` or already exists |

Every command takes `--json`. Without it, output is for humans. Without a terminal, commands are non-interactive; destructive overwrites need `--yes`.

**Legacy dialects.** `audio-build-subsys` prints bare payloads and uses exit codes 0 to 7 and 130; `ai-audio-pipeline` prints bare results with an `{"error":{...}}` shape and exit codes 0 to 10. The [gateway](02-repos/game-factory-gateway.md) normalises them; the repos themselves are not changed to match.

The handbook's own `sync-check` follows the same rules: exit 0 ok, 1 problems, 2 usage, and `--json` prints the envelope.

## Zero dependencies

Node tooling is plain ESM with **no runtime npm dependencies**, Node 20 or newer (`node:` built-ins only). Validation uses a small zero-dependency JSON-Schema subset validator. Python repos use `uv` and keep dependencies minimal. A zero-dependency tool installs anywhere, has nothing to audit, and an agent can read all of it.

Tests use `node --test`; `npm test` runs them and `npm run verify` is the one gate (lint-style checks plus tests, plus smoke tests where relevant).

## `SPEC/` layout

Detailed plans live in an uppercase `SPEC/` folder:

```
SPEC/README.md          index and reading order
SPEC/00-vision.md       purpose, users (agents, humans, IDEs, CI), non-goals
SPEC/01-architecture.md components, Mermaid diagrams, data flow
SPEC/NN-<domain>.md     domain documents
SPEC/NN-interfaces.md   CLI / HTTP / MCP surfaces, envelopes
SPEC/NN-integration.md  per existing system: what changes there, as proposals
SPEC/NN-test-plan.md    test cases with IDs
SPEC/NN-roadmap.md      small, verifiable phases with exit criteria
SPEC/NN-decisions.md    ADR-style decisions with alternatives
SPEC/NN-risks.md        risks
```

Integration pages **propose** changes to other repos; they never edit them.

## Repo files

Every repo has `README.md`, `LICENSE` (Apache-2.0, copyright 2026 Bill Sommers unless it already says otherwise), `AGENTS.md` (short agent instructions), `CHANGELOG.md`, `.gitignore`, minimal `docs/`, a single entry binary `bin/<cli>`, and, per [maintenance](09-maintenance.md), a backlink to this handbook in the README and a handbook update clause in `AGENTS.md`.

## Hygiene

| Rule | Why |
|---|---|
| **Temp and build output goes on a data disk, never `/tmp`.** `/tmp` is a RAM-backed filesystem; stray build targets and virtualenvs once filled it. Use a data-disk directory (set `TMPDIR`, `CARGO_TARGET_DIR` and friends there). | machine stability |
| **No build-host names, addresses or home-directory paths in published files.** Use repo-relative paths, `../sibling` examples, or GitHub URLs. | privacy and portability |
| **Commit and push only when asked.** Agents leave work uncommitted and say what to run; pushes and releases need fresh approval. | the owner stays in control |
| **Never edit another repo from your session.** Read freely; propose changes. | clear ownership |
| **Never weaken a gate** to get green. Fix the cause. | evidence means something |
| **Do not commit secrets.** See [secrets](06-secrets.md). | safety |
| **Append-only logs, one writer per file** (`.tracker/events`, `.flx/events`, `.flx/records`). | no write races, easy merges |
| **Mermaid for diagrams in Markdown**, text first, no build step. | renders on GitHub |
| **Heavy builds run on the Linux build host**, not the laptop, when one is available; say when you fall back. | speed, reproducibility |

## Naming

- Repos: lowercase, hyphenated, `game-factory-<role>` for companion repos. Catalog ids equal the repo name, lowercased.
- CURIEs: `prefix:local` with a registered prefix.
- Test case ids are stable and cited in docs: `RS-01` (runner sprites), `AM-01` (art mode), `CAT-01`, `SYN-01` and so on.
- Commit messages: `type(scope): summary` (`feat(art): ...`, `docs: ...`, `chore: ...`).

## Docs style

Plain, concrete, evidence-based: say what exists and how it was checked (test counts, commit ids), mark what is a plan, and date status statements. Prefer tables and short lists over paragraphs. Use `<!-- refresh-after: <repo> -->` where a section must be revisited when another repo changes.
