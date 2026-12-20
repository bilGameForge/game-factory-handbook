"""Game mechanics ontology tracking: gm pack -> game.json -> coverage -> foreman Designer."""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from _common import THEME, box  # noqa: E402

from diagrams_as_code import Diagram  # noqa: E402

OUTPUT_STEM = "05_game_mechanics_tracking"


def diagram() -> Diagram:
    d = Diagram("Game mechanics ontology tracking", theme=THEME, layout="manual")
    with d:
        with d.group("lines: vocab", padding=30, header_height=44):
            gm = box(d, "gm", "gm vocab pack\nActionType tree, 62 concepts", 0, 0, "model", w=250)
            impl = box(d, "impl", "implementedBy[]\ngf:combat3d#block ...", 0, 1.4, "chip", w=250)
        with d.group("lines: CLI", padding=30, header_height=44):
            cov = box(d, "cov", "flx game coverage\nper-branch gaps", 2, 0, "inspection", w=250, dx=-20)
        with d.group("A game repo", padding=30, header_height=44):
            gj = box(d, "gj", ".flx/game.json\nabilities + status", 1, 0, "document", w=250, dx=-10)
            code = box(d, "code", "game code and tests\nsrc/, game/scripts/", 1, 1.4, "terminal", w=250, dx=-10)
            tel = box(d, "tel", "gameplay telemetry\ngm: events in flx.event", 1, 2.8, "queue", w=250, dx=-10)
        with d.group("game-factory-foreman", padding=30, header_height=44):
            des = box(d, "des", "Designer persona\nowns the mechanics model", 3, 0, "manager", w=250, dx=-30)
            reg = box(d, "reg", "register\ngaps, decisions, learnings", 3, 1.4, "dashboard", w=250, dx=-30)
        gm >> d.edge("typed by") >> gj
        impl >> d.edge("links to") >> code
        code >> d.edge("status", style="dashed") >> gj
        gj >> d.edge("read") >> cov
        cov >> d.edge("report") >> des
        des >> d.edge("decisions") >> reg
        tel >> d.edge("balance", style="dashed") >> reg
        d.caption("**Figure 5:** a game is tracked against the gm ontology. Statuses (idea to tuned) record reality; "
                  "coverage turns them into gaps such as OFFENSE_NO_COUNTER for the Designer to act on.")
    return d
