# 7. Troubleshooting and FAQ

[Back to the root README](../../README.md) · [Manual index](README.md)

| Symptom | Cause and fix |
|---|---|
| `catalog: 16 repos, 0 present locally` | Your siblings are elsewhere. Set `HANDBOOK_SRC_ROOT` or pass `--src-root`. |
| `README has no backlink` | The repo has not adopted [BACKLINK.md](../BACKLINK.md). Use `--report-only` meanwhile. |
| `broken link ... (missing anchor)` | Anchors follow GitHub slugs; check the heading text. |
| `handbook page missing` | Create the page named by `handbook_page`. |
| `render.sh: diagrams-as-code not found` | Set `DIAGRAMS_AS_CODE` to a checkout (needs `uv`). |
| Exit code 2 | A bad flag; run with `--help`. |
