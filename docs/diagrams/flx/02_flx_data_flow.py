"""FLX data flow across repos: writers -> .flx events/records -> lines projection -> consumers."""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from _common import THEME, box  # noqa: E402

from diagrams_as_code import Diagram  # noqa: E402

OUTPUT_STEM = "02_flx_data_flow"


def diagram() -> Diagram:
    d = Diagram("FLX data flow across repos", theme=THEME, layout="manual")
    with d:
        with d.group("Writers", padding=30, header_height=44):
            trk = box(d, "trk", "gantt-swarm-tracker\n.tracker/ events", 0, 0, "dashboard")
            gp = box(d, "gp", "game-pipeline\nbuild/events.jsonl", 0, 1, "workflow")
            ab = box(d, "ab", "audio-build-subsys\nbuild report", 0, 2, "broker")
            gw = box(d, "gw", "game-factory-gateway\ncapability calls", 0, 3, "gateway")
            fm = box(d, "fm", "game-factory-foreman\npersonas, LEARNINGS", 0, 4, "manager")
        with d.group(".flx/ in a game repo (append-only)", padding=30, header_height=44):
            ev = box(d, "ev", ".flx/events/<writer>.jsonl\nflx.event", 1, 0.5, "queue", w=240)
            rec = box(d, "rec", ".flx/records/<writer>.jsonl\nflx.record", 1, 3.5, "queue", w=240)
            gm = box(d, "gmj", ".flx/game.json\nflx.game", 1, 2, "document", w=240)
        with d.group("game-factory-lines", padding=30, header_height=44):
            proj = box(d, "proj", "flx project\nflx.state projection", 2, 1.5, "cluster", dx=40)
            vc = box(d, "vc", "vocab packs + schemas\nflx gf gp ab aa fm gw gm", 2, 3, "policy", dx=40)
        with d.group("Consumers", padding=30, header_height=44):
            vis = box(d, "vis", "visualizer\nlive lines per game", 3, 0.5, "analytics", dx=80)
            reg = box(d, "reg", "foreman register\nreports, trends", 3, 2.5, "manager", dx=80)
            ogv = box(d, "ogv", "ontology-graph-visualizer\nScene IR export", 3, 4, "model", dx=80)
        for s, lab in ((trk, "adapter"), (gp, "adapter"), (ab, "adapter")):
            s >> d.edge(lab) >> ev
        gw >> d.edge("FLX events", style="dashed") >> ev
        fm >> d.edge("FLX records", style="dashed") >> rec
        ev >> d.edge("fold") >> proj
        vc >> d.edge("validate", style="dashed") >> proj
        gm >> d.edge("coverage") >> reg
        proj >> d.edge("state") >> vis
        rec >> d.edge("read") >> reg
        vc >> d.edge("export", style="dashed") >> ogv
        d.caption("**Figure 2:** FLX data flow. Writers append events or records; lines folds events into a derived "
                  "projection for the visualizer; the foreman register reads records and the game model.")
    return d
