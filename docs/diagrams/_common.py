"""Shared helpers for the handbook diagrams (palette-neutral; the theme does the colours)."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
THEME = "cyber_slate"


def load_catalog() -> dict:
    """The catalog is the single source of truth for which repos exist."""
    return json.loads((ROOT / "catalog" / "repos.json").read_text(encoding="utf-8"))


W, H = 210, 72
CX, RY = 340, 112  # column and row pitch


def box(d, sid, label, col, row, icon=None, w=W, h=H, x0=50, y0=70, dx=0, dy=0):
    """Place a shape on a column/row grid (col, row may be fractional)."""
    return d.shape(label, width=w, height=h, icon=icon, id=sid).at(x0 + col * CX + dx, y0 + row * RY + dy)
