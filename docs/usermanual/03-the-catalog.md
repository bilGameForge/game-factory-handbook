# 3. The catalog

[Back to the root README](../../README.md) · [Manual index](README.md)

[`catalog/repos.json`](../../catalog/repos.json) is the single list of repos. Each entry has an `id`, GitHub URL (or `null`), a `local` path relative to `HANDBOOK_SRC_ROOT`, `role`, `status`, `visibility`, `summary`, `docs`, `handbook_page`, `expects_backlink`, and optionally `published` and `verified`. The shape is validated on every run. Adding an entry: [how-to](../how-to.md#add-a-repo).
