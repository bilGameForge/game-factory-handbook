"""Ecosystem map: every repo in catalog/repos.json, grouped by role, plus the handbook hub.

The repo boxes come from the catalog, so adding a repo there adds it here on the next render.
The relationship arrows are a small curated list; an arrow is drawn only when both ends exist.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from _common import THEME, load_catalog  # noqa: E402

from diagrams_as_code import Diagram  # noqa: E402

OUTPUT_STEM = "01_ecosystem_map"

# (title, roles, grid cell (col,row), preferred order). New catalog repos with a known role
# are appended to their group automatically; the order only tunes where arrows land.
GROUPS = [
    ("Games and assets", ["game", "assets"], (0, 0), ["pallet-runner", "shinobi-rx", "shinobi-rx-assets", "pixel-shinobi-rx"]),
    ("Engine and factory", ["game-tool"], (1, 0), ["game-factory"]),
    ("Pipelines and audio", ["pipeline", "audio"], (2, 0), ["game-pipeline", "audio-build-subsys", "ai-audio-pipeline"]),
    ("The new layer", ["format", "gateway", "foreman", "security"], (1, 1),
     ["game-factory-gateway", "game-factory-lines", "secret-keeper", "game-factory-foreman"]),
    ("Tracking and ontology tools", ["tracking", "ontology"], (2, 1),
     ["ontology-graph-visualizer", "gantt-swarm-tracker", "ontologic", "plane-sync"]),
]
ICON = {
    "game-tool": "cluster", "pipeline": "workflow", "audio": "broker", "assets": "storage",
    "tracking": "dashboard", "ontology": "model", "game": "robot", "format": "queue",
    "gateway": "gateway", "foreman": "manager", "security": "vault",
}
# (from, to, label, style): drawn only when both repos are in the catalog
LINKS = [
    ("game-factory", "shinobi-rx", "scaffold, kits", "solid"),
    ("game-factory", "game-pipeline", "pipeline.*", "solid"),
    ("game-pipeline", "audio-build-subsys", "audio nodes", "solid"),
    ("game-factory-gateway", "game-factory", "capability calls", "dashed"),
    ("game-factory-foreman", "game-factory-lines", "FLX records", "dashed"),
    ("game-factory-gateway", "game-factory-lines", "FLX events", "dashed"),
    ("game-factory-lines", "ontology-graph-visualizer", "Scene IR", "dashed"),
    ("secret-keeper", "game-factory-gateway", "exec injection", "dashed"),
    ("gantt-swarm-tracker", "plane-sync", "tasks", "solid"),
    ("nordic-pattern-generator", "jesse-the-grey", "knit tiles", "solid"),
]
W, H = 210, 72
GAP_X, GAP_Y = 120, 70
PAD, HEAD = 30, 44
COLW = 2 * W + GAP_X + 2 * PAD
COL_GAP = 130
ROW_H = 3 * H + 2 * GAP_Y + HEAD + 2 * PAD


def diagram() -> Diagram:
    repos = load_catalog()["repos"]
    by_id = {r["id"]: r for r in repos}
    d = Diagram("Game Factory ecosystem", theme=THEME, layout="manual")
    shapes = {}
    with d:
        for title, roles, (gc, gr), order in GROUPS:
            ids = [i for i in order if i in by_id] + [r["id"] for r in repos if r["role"] in roles and r["id"] not in order]
            ox = 50 + gc * (COLW + COL_GAP)
            oy = 60 + gr * (ROW_H + 110)
            with d.group(f"{title} ({len(ids)})", padding=PAD, header_height=HEAD):
                for i, rid in enumerate(ids):
                    r = by_id[rid]
                    x = ox + PAD + (i % 2) * (W + GAP_X)
                    y = oy + HEAD + PAD + (i // 2) * (H + GAP_Y)
                    vis = "" if r["visibility"] == "public" else f" ({r['visibility']})"
                    shapes[rid] = d.shape(f"{rid}\n{r['role']} · {r['status']}{vis}", width=W, height=H,
                                          icon=ICON.get(r["role"]), id=rid).at(x, y)
        d.shape("game-factory-handbook\nthis repo: map, catalog, sync-check", width=W + 60, height=H + 10,
                icon="document", id="handbook").at(50 + 40, 60 + ROW_H + 110 + HEAD + PAD)
        for a, b, label, style in LINKS:
            if a in shapes and b in shapes:
                shapes[a] >> d.edge(label, style=style) >> shapes[b]
        d.caption(f"**Figure 1:** all {len(repos)} catalog repos by role, generated from catalog/repos.json. "
                  "Dashed = FLX layer, gateway and secrets. "
                  "The handbook documents every repo and is checked against all of them.")
    return d
