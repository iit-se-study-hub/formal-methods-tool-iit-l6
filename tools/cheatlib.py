"""Shared helpers for the cheat-sheet posters (tools/*cheat.py). Drawn in code with the explainer-diagrams library."""
import sys, os
sys.path.insert(0, os.path.expanduser(r"~/.claude/skills/explainer-diagrams/scripts"))
from diagram_lib import *  # noqa: F401,F403

def new(h, title, sub):
    p = Pic(1280, h)
    p.t((640, 40), title, B(34)); p.t((640, 80), sub, R(20), MUT)
    return p

def section(p, y, n, text):
    p.box((30, y - 20, 74, y + 20), PUR, None, 0, 12); p.t((52, y), str(n), B(22), "white")
    p.t((88, y), text, B(25), INK, "lm")

def card(p, x0, y0, x1, y1, title=None, col=PUR, fill="#FAFAFD", edge=LINE, ty=None):
    p.box((x0, y0, x1, y1), fill, edge, 2, 16)
    if title: p.t(((x0 + x1) / 2, ty or y0 + 30), title, B(22), col)

def code(p, x, y, s, col=INK, size=19, a="lm"):
    p.t((x, y), s, M(size), col, a)

def bullets(p, x, y, items, maxw, col=ORG, f=None, gap=12):
    f = f or R(17)
    for t_ in items:
        p.t((x, y + 1), "•", B(20), col, "lm")
        y = p.wrap(x + 20, y, t_, f, maxw, INK) + gap
    return y

def watch(p, x0, y0, x1, y1, items, cols=1, title="Watch out"):
    p.box((x0, y0, x1, y1), PANELS[1], None, 0, 18)
    p.t((x0 + 20, y0 + 32), title, B(21), ORG, "lm")
    per = -(-len(items) // cols); w = (x1 - x0 - 40) / cols
    for c in range(cols):
        bullets(p, x0 + 20 + c * w, y0 + 72, items[c * per:(c + 1) * per], w - 40)

def footer(p, y0, l1, l2=None):
    p.box((20, y0, 1260, y0 + (95 if l2 else 60)), "#F1EFFB", None, 0, 16)
    p.mixed(640, y0 + (30 if l2 else 30), l1, center=True)
    if l2: p.mixed(640, y0 + 66, l2, center=True)

def editor(p, x0, y0, x1, y1, lines, size=17, lh=27):
    """Dark code box. lines: list of str or list of (text, colour) parts."""
    p.box((x0, y0, x1, y1), "#1E1E2E", None, 0, 14)
    y = y0 + 26
    for ln in lines:
        parts = ln if isinstance(ln, list) else [(ln, "#E6E6F0")]
        p.mixed(x0 + 20, y, [(s, M(size), c) for s, c in parts]); y += lh
    return y

KW, VAL, CMT = "#C3A6FF", "#9CDCFE", "#8A8AA0"
