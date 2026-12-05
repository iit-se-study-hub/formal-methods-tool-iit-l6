"""Worked examples (equivalence vs partial order) for section 4 of the equivalence cheat sheet. Run: python -I tools/eqexamples.py <outdir>"""
import sys, math
import os; sys.path.insert(0, os.path.expanduser(r"~/.claude/skills/explainer-diagrams/scripts"))
from diagram_lib import *

out = sys.argv[1]
NR = 22  # node radius


def node(p, xy, s, fill="white", col=INK):
    x, y = xy
    p.d.ellipse((x - NR, y - NR, x + NR, y + NR), fill=fill, outline=col, width=3)
    p.t((x, y + 1), s, M(22), col)


def edge(p, a, b, col=INK, dash=False, off=0, w=3):
    (x1, y1), (x2, y2) = a, b
    ang = math.atan2(y2 - y1, x2 - x1)
    nx, ny = -math.sin(ang) * off, math.cos(ang) * off
    s = (x1 + NR * math.cos(ang) + nx, y1 + NR * math.sin(ang) + ny)
    e = (x2 - (NR + 3) * math.cos(ang) + nx, y2 - (NR + 3) * math.sin(ang) + ny)
    p.arrow(s, e, col, w, 13, dash)


def loop(p, xy, col=INK, dash=False):
    x, y = xy
    box = (x - 15, y - NR - 30, x + 15, y - NR + 4)
    if dash:
        for a0 in range(150, 390, 30):
            p.d.arc(box, a0, a0 + 15, fill=col, width=3)
    else:
        p.d.arc(box, 150, 390, fill=col, width=3)
    # arrow head at right end, pointing down into node
    hx, hy = x + 13, y - NR - 4
    p.d.polygon([(hx + 1, hy + 9), (hx - 6, hy - 3), (hx + 8, hy - 3)], fill=col)


def graph(p, cx, cy, edges=(), loops=(), bad_edges=(), missing=(), bad_loops=(), miss_loops=(), nodes="123", hl=()):
    pos = {"1": (cx - 70, cy + 40), "2": (cx, cy - 40), "3": (cx + 70, cy + 40)}
    E = set(edges) | set(bad_edges) | set(missing)
    def draw(a, b, col, dash):
        off = 7 if (b, a) in E else 0
        edge(p, pos[a], pos[b], col, dash, off)
    for a, b in edges: draw(a, b, INK, False)
    for a, b in bad_edges: draw(a, b, RED, False)
    for a, b in missing: draw(a, b, RED, True)
    for n in loops: loop(p, pos[n])
    for n in bad_loops: loop(p, pos[n], RED)
    for n in miss_loops: loop(p, pos[n], RED, True)
    for n in nodes:
        node(p, pos[n], n, REDS if n in hl else "white", RED if n in hl else INK)


def pairs_txt(ps):
    return "{" + ", ".join(f"({a},{b})" for a, b in ps) + "}"


p = Pic(1280, 736)
p.title("Two worked examples on A = {1, 2, 3}", "Run each test on the list of pairs, then name the result.")

def panel(x0, bg, name, R_txt, rows, result, sub):
    x1 = x0 + 610; cx = (x0 + x1) / 2
    p.panel((x0, 96, x1, 652), bg)
    p.t((cx, 126), name, B(25), PUR)
    p.t((cx, 162), R_txt, M(19))
    y = 380
    for i, (test, check) in enumerate(rows):
        yy = y + i * 62
        p.box((x0 + 18, yy, x1 - 18, yy + 54), "white", None, 0, 12)
        p.t((x0 + 36, yy + 27), test, B(19), INK, "lm")
        p.t((x0 + 190, yy + 27), check, R(17), INK, "lm")
        p.mark(x1 - 44, yy + 27, True, 28)
    yr = y + 3 * 62 + 8
    p.box((x0 + 18, yr, x1 - 18, yr + 54), GRNS, GRN, 3, 12)
    p.mixed(cx, yr + 27, [(result, B(21), GRN), (sub, R(19), INK)], center=True)
    return cx

# equivalence
cx = panel(20, PANELS[2], "Equivalence?", "R = {(1,1),(2,2),(3,3),(1,2),(2,1)}",
           [("Reflexive", "(1,1), (2,2), (3,3) all there"),
            ("Symmetric", "(1,2) comes back as (2,1)"),
            ("Transitive", "1→2→1 needs (1,1),  2→1→2 needs (2,2)")],
           "Equivalence ✓", "   groups {1,2} and {3}")
gx, gy = cx, 280
p.d.rounded_rectangle((gx - 200, gy - 88, gx + 30, gy + 62), 36, fill=PURS)
p.d.rounded_rectangle((gx + 70, gy - 88, gx + 190, gy + 62), 36, fill=PURS)
P1, P2, P3 = (gx - 140, gy + 8), (gx - 30, gy + 8), (gx + 130, gy + 8)
edge(p, P1, P2, off=8); edge(p, P2, P1, off=8)
for q in (P1, P2, P3): loop(p, q)
for s, q in (("1", P1), ("2", P2), ("3", P3)): node(p, q, s)
p.t((gx - 85, gy + 46), "group {1, 2}", B(16), PUR)
p.t((gx + 130, gy + 46), "group {3}", B(16), PUR)

# partial order
ox = panel(650, PANELS[3], "Partial order?", "R = {(1,1),(2,2),(3,3),(1,2)}",
           [("Reflexive", "(1,1), (2,2), (3,3) all there"),
            ("Anti-symmetric", "(1,2) there, (2,1) not there"),
            ("Transitive", "no two-step chain: nothing to break")],
           "Partial order ✓", "   1 comes before 2")
oy = 280
Q1, Q2, Q3 = (ox - 140, oy + 8), (ox - 10, oy + 8), (ox + 130, oy + 8)
edge(p, Q1, Q2)
for q in (Q1, Q2, Q3): loop(p, q)
for s, q in (("1", Q1), ("2", Q2), ("3", Q3)): node(p, q, s)
p.t(((Q1[0] + Q2[0]) / 2, oy + 46), "1 before 2", B(16), PUR)
p.t((Q3[0], oy + 46), "3: not compared", R(16), MUT)

p.footer([("Same set, ", R(20), INK), ("one pair different: ", B(20), PUR), ("adding (2,1) turns the order into groups.", R(20), INK)])
print(p.save(sys.argv[1] + "/examples.png"))
