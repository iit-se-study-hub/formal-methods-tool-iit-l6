"""Equivalence relations cheat sheet (drawn in code). Run: python -I tools/eqcheat.py <out.png>"""
import sys, os, math
sys.path.insert(0, os.path.expanduser(r"~/.claude/skills/explainer-diagrams/scripts"))
from diagram_lib import *

out = sys.argv[1]
p = Pic(1280, 1790)
p.t((640, 40), "Equivalence relations cheat sheet", B(34))
p.t((640, 80), "R : A <-> A  (a relation from a set to itself).   Equivalence = reflexive + symmetric + transitive.", R(20), MUT)

NR = 20  # node radius

def section(y, n, text):
    p.box((30, y - 20, 74, y + 20), PUR, None, 0, 12); p.t((52, y), str(n), B(22), "white")
    p.t((88, y), text, B(25), INK, "lm")

def dashed_circle(cx, cy, r, col, w=3):
    for k in range(0, 360, 30):
        p.d.arc((cx - r, cy - r, cx + r, cy + r), k, k + 18, fill=col, width=w)

def node(cx, cy, s, fill="white", edge=INK):
    p.d.ellipse((cx - NR, cy - NR, cx + NR, cy + NR), fill=fill, outline=edge, width=3)
    p.t((cx, cy), s, B(19), INK)

def loop(cx, cy, ang, col=INK, dash=False):
    a = math.radians(ang); lx, ly = cx + math.cos(a) * 30, cy + math.sin(a) * 30
    if dash: dashed_circle(lx, ly, 15, col)
    else: p.d.ellipse((lx - 15, ly - 15, lx + 15, ly + 15), outline=col, width=3)

def edge(P, a, b, col=INK, both=False, dash=False, off=0):
    (x1, y1), (x2, y2) = P[a], P[b]; L = math.hypot(x2 - x1, y2 - y1); ux, uy = (x2 - x1) / L, (y2 - y1) / L
    ox, oy = -uy * off, ux * off
    s, e = (x1 + ux * (NR + 3) + ox, y1 + uy * (NR + 3) + oy), (x2 - ux * (NR + 3) + ox, y2 - uy * (NR + 3) + oy)
    p.arrow(s, e, col, 3, 12, dash=dash)
    if both: p.arrow(e, s, col, 3, 12, dash=dash)

LOOPANG = {"1": -90, "2": 135, "3": 45, "a": -90, "b": 135, "c": 45}
def graph(gx, gy, names, loops=(), edges=(), sc=1.0, bad_loops=(), node_fill=None):
    P = {names[0]: (gx, gy - 52 * sc), names[1]: (gx - 62 * sc, gy + 42 * sc), names[2]: (gx + 62 * sc, gy + 42 * sc)}
    for e in edges: edge(P, *e)
    for n in loops: loop(*P[n], LOOPANG[n])
    for n in bad_loops: loop(*P[n], LOOPANG[n], RED, True)
    for n in names: node(*P[n], n, *(node_fill or {}).get(n, ("white", INK)))
    return P

# ---------------- part 2: grid check ----------------
section(712, 2, "Check it with a grid   (Q39:  R = {(1,1),(2,2),(3,3),(1,2),(2,1),(1,3),(3,1)})")
p.box((30, 742, 1250, 1135), PANELS[3], None, 0, 18)
gx0, gy0, cs = 130, 820, 82
filled = {(1, 1), (2, 2), (3, 3), (1, 2), (2, 1), (1, 3), (3, 1)}
needed = {(2, 3), (3, 2)}
p.t((gx0 + 1.5 * cs, gy0 - 52), "y  (to)", B(17), MUT)
p.t((gx0 - 58, gy0 + 1.5 * cs), "x", B(17), MUT)
for k in range(3):
    p.t((gx0 + k * cs + cs / 2, gy0 - 20), str(k + 1), B(20), INK)
    p.t((gx0 - 22, gy0 + k * cs + cs / 2), str(k + 1), B(20), INK)
for r in range(1, 4):
    for c in range(1, 4):
        x, y = gx0 + (c - 1) * cs, gy0 + (r - 1) * cs
        fill = PURS if r == c else ("white" if (r, c) in filled else "#F4F4F8")
        edge_ = RED if (r, c) in needed else LINE
        p.box((x + 3, y + 3, x + cs - 3, y + cs - 3), fill, edge_, 3 if (r, c) in needed else 2, 10)
        if (r, c) in filled: p.t((x + cs / 2, y + cs / 2), "✓", SY(28), PUR if r == c else INK)
        elif (r, c) in needed: p.t((x + cs / 2, y + cs / 2), "?", B(28), RED)
p.t((gx0 + 1.5 * cs, gy0 + 3 * cs + 30), "row x, column y: ✓ means (x,y) is in R", R(16), MUT)

tx = 470
rows = [("Reflexive", "the diagonal (purple) is all ✓:  (1,1), (2,2), (3,3)", "✓", GRN),
        ("Symmetric", "the grid is a mirror image across the diagonal:  (1,2)↔(2,1),  (1,3)↔(3,1)", "✓", GRN),
        ("Transitive", "(2,1) and (1,3) are ✓, so (2,3) must be ✓ too.  It's empty", "✗", RED)]
for j, (nm, txt, mk, col) in enumerate(rows):
    y = 800 + j * 82
    p.t((tx, y), mk, SY(26), col, "lm")
    p.t((tx + 36, y - 14), nm, B(20), INK, "lm")
    p.wrap(tx + 36, y + 14, txt, R(17), 720, INK)
p.box((tx, 1045, 1230, 1105), REDS, RED, 2, 12)
p.mixed(tx + 18, 1075, [("Result: ", B(19), RED), ("reflexive and symmetric, but not transitive, so ", R(18), INK),
                        ("not an equivalence", B(18), RED)])

# ---------------- part 3: groups ----------------
section(1185, 3, "Pass all three  →  the set splits into groups  (equivalence classes)")
p.box((30, 1215, 850, 1635), "#FAFAFD", LINE, 2, 18)
# example A
ax = 240
p.t((ax, 1245), "Example 1", B(17), MUT)
p.t((ax, 1272), "R = {(1,1),(2,2),(3,3),(1,2),(2,1)}", M(16), INK)
p.box((ax - 160, 1365, ax + 15, 1490), GRNS, GRN, 2, 40)
p.box((ax + 40, 1365, ax + 135, 1490), ORGS, ORG, 2, 40)
PA = {"1": (ax - 112, 1440), "2": (ax - 33, 1440), "3": (ax + 88, 1440)}
edge(PA, "1", "2", INK, True)
for n in "123": loop(*PA[n], -90)
for n in "123": node(*PA[n], n)
p.mixed(ax, 1530, [("groups:  ", R(18), INK), ("{1, 2}", M(19), GRN), ("  and  ", R(18), INK), ("{3}", M(19), ORG)], center=True)
p.wrap(ax, 1575, "1 and 2 relate to each other; 3 only to itself", R(16), 330, MUT, center=True)
# example B (Q37)
bx = 640
p.t((bx, 1245), "Example 2  (Q37)", B(17), MUT)
p.t((bx, 1272), "R = all 9 pairs on {a, b, c}", M(16), INK)
p.box((bx - 140, 1312, bx + 140, 1512), GRNS, GRN, 2, 46)
graph(bx, 1430, ["a", "b", "c"], loops="abc", edges=[("a", "b", INK, True), ("a", "c", INK, True), ("b", "c", INK, True)], sc=0.85)
p.mixed(bx, 1530, [("one group:  ", R(18), INK), ("{a, b, c}", M(19), GRN)], center=True)
p.wrap(bx, 1575, "everyone relates to everyone", R(16), 330, MUT, center=True)

# traps
p.box((870, 1215, 1250, 1635), PANELS[1], None, 0, 18)
p.t((890, 1245), "Watch out", B(21), ORG, "lm")
traps = ["Reflexive needs the loop on EVERY element, even one with no other arrows.",
         "Transitive includes going there and back: (1,2) and (2,1) need (1,1).",
         "Check every 2-step path, not just the obvious one.",
         "Symmetric is not the opposite of anti-symmetric: loops are fine in both."]
y = 1285
for t_ in traps:
    p.t((890, y + 1), "•", B(20), ORG, "lm")
    y = p.wrap(910, y, t_, R(17), 320, INK) + 14

# footer
y0 = 1660
p.box((20, y0, 1260, 1772), "#F1EFFB", None, 0, 16)
p.mixed(640, y0 + 32, [("Equivalence:  ", B(20), PUR), ("id(A) <: R   &   R~ = R   &   (R ; R) <: R", M(20), INK)], center=True)
p.mixed(640, y0 + 74, [("loops everywhere", R(18), INK), ("  ·  ", R(18), MUT), ("every arrow has a way back", R(18), INK),
                       ("  ·  ", R(18), MUT), ("every 2-step path has a shortcut", R(18), INK)], center=True)
# ---------------- part 1 (redrawn): the three tests, one row each ----------------
SHIFT = 130                      # part 1 grew by this much; parts 2-3 move down
old = p
p = Pic(1280, old.H + SHIFT)
p.img.paste(old.img.crop((0, 0, 1280, 105)), (0, 0))
p.img.paste(old.img.crop((0, 680, 1280, old.H)), (0, 680 + SHIFT))

GR = 22  # node radius for part 1

def gnode(xy, s, fill="white", col=INK):
    x, y = xy
    p.d.ellipse((x - GR, y - GR, x + GR, y + GR), fill=fill, outline=col, width=3)
    p.t((x, y + 1), s, M(21), col)

def garrow(a, b, col=INK, dash=False, off=0):
    (x1, y1), (x2, y2) = a, b
    ang = math.atan2(y2 - y1, x2 - x1); nx, ny = -math.sin(ang) * off, math.cos(ang) * off
    s_ = (x1 + GR * math.cos(ang) + nx, y1 + GR * math.sin(ang) + ny)
    e_ = (x2 - (GR + 3) * math.cos(ang) + nx, y2 - (GR + 3) * math.sin(ang) + ny)
    p.arrow(s_, e_, col, 3, 13, dash)

def gloop(xy, col=INK, dash=False):
    x, y = xy; box = (x - 15, y - GR - 30, x + 15, y - GR + 4)
    if dash:
        for a0 in range(150, 390, 30): p.d.arc(box, a0, a0 + 15, fill=col, width=3)
    else: p.d.arc(box, 150, 390, fill=col, width=3)
    hx, hy = x + 13, y - GR - 4
    p.d.polygon([(hx + 1, hy + 9), (hx - 6, hy - 3), (hx + 8, hy - 3)], fill=col)

def tri(cx, cy, edges=(), green=(), missing=(), loops="", miss_loops="", hl=""):
    pos = {"1": (cx - 62, cy + 36), "2": (cx, cy - 36), "3": (cx + 62, cy + 36)}
    E = set(edges) | set(green) | set(missing)
    for group, col, dash in ((edges, INK, False), (green, GRN, False), (missing, RED, True)):
        for a_, b_ in group: garrow(pos[a_], pos[b_], col, dash, 7 if (b_, a_) in E else 0)
    for n in loops: gloop(pos[n])
    for n in miss_loops: gloop(pos[n], RED, True)
    for n in "123": gnode(pos[n], n, REDS if n in hl else "white", RED if n in hl else INK)

def pairs_txt(ps): return "{" + ", ".join(f"({a_},{b_})" for a_, b_ in ps) + "}"

section(135, 1, "The three tests   (draw the pairs as arrows: (x,y) is an arrow x → y)")
p.t((1250, 135), "dashed red = missing arrow", R(17), RED, "rm")

rows = [
    ("Reflexive", "id(A) <: R", "Every x has a loop (x,x).", "Fails if any x is missing its loop.", 'no "if": every x',
     dict(loops="123"), [("1","1"),("2","2"),("3","3")], "1, 2, 3 all have a loop",
     dict(loops="12", miss_loops="3", hl="3"), [("1","1"),("2","2")], "(3,3) is missing  (Q38)"),
    ("Symmetric", "R~ = R", "Every arrow (x,y) has its way back (y,x).", "Fails if an arrow has no way back.", '"if" rule',
     dict(edges=[("1","2"),("2","1"),("1","3"),("3","1")]), [("1","2"),("2","1"),("1","3"),("3","1")], "every arrow has its way back",
     dict(edges=[("1","2"),("2","1"),("2","3")], missing=[("3","2")]), [("1","2"),("2","1"),("2","3")], "(3,2) is missing"),
    ("Transitive", "(R ; R) <: R", "Every 2-step path x → y → z has the shortcut x → z.", "Fails if a path has no shortcut.", '"if" rule',
     dict(edges=[("2","1"),("1","3")], green=[("2","3")]), [("2","1"),("1","3"),("2","3")], "shortcut 2 → 3 is there",
     dict(edges=[("2","1"),("1","3")], missing=[("2","3")]), [("2","1"),("1","3")], "no shortcut 2 → 3  (Q39)"),
]
RH, RG, Y0 = 196, 14, 172
for i, (name, formula, look, fail, tag, ok, okp, okc, bad, badp, badc) in enumerate(rows):
    y0 = Y0 + i * (RH + RG); y1 = y0 + RH
    p.box((30, y0, 410, y1), "#FAFAFD", LINE, 2, 16)
    p.t((220, y0 + 30), name, B(25), PUR)
    p.chip(220, y0 + 68, formula, M(20), PUR, "white", PUR, h=34, pad=14)
    yy = p.wrap(220, y0 + 100, look, R(17), 340, INK, center=True)
    yy = p.wrap(220, yy + 2, fail, R(16), 340, RED, center=True)
    for bx, spec, ps, cap, good in ((425, ok, okp, okc, True), (840, bad, badp, badc, False)):
        col, soft = (GRN, GRNS) if good else (RED, REDS)
        p.box((bx, y0, bx + 410, y1), "white", col, 3, 16)
        p.box((bx + 12, y0 + 12, bx + 102, y0 + 42), soft, None, 0, 10)
        p.mixed(bx + 24, y0 + 27, [("✓ " if good else "✗ ", SY(18), col), ("passes" if good else "fails", B(18), col)])
        tri(bx + 132, y0 + 110, **spec)
        tx = bx + 312
        p.t((tx, y0 + 62), "R =", R(16), MUT)
        full = pairs_txt(ps)
        if len(ps) > 3:
            cut = full.index("(1,3)")
            p.t((tx, y0 + 88), full[:cut].rstrip(), M(15), INK); p.t((tx, y0 + 108), full[cut:], M(15), INK)
        else: p.t((tx, y0 + 95), full, M(15), INK)
        p.wrap(tx, y0 + 138, cap, R(17), 180, col, center=True)
# ---------------- part 4: worked examples (equivalence vs partial order) ----------------
import subprocess, tempfile
from PIL import Image
tmp = tempfile.mkdtemp()
subprocess.run([sys.executable, "-I", os.path.join(os.path.dirname(os.path.abspath(__file__)), "eqexamples.py"), tmp], check=True, stdout=subprocess.DEVNULL)
ex = Image.open(os.path.join(tmp, "examples.png")).convert("RGB")
ex = ex.crop((0, 92, ex.width, ex.height))
CUT = 1775                                   # end of part 3, start of the footer
top, foot = p.img.crop((0, 0, 1280, CUT)), p.img.crop((0, CUT, 1280, p.H))
p2 = Pic(1280, CUT + 60 + ex.height + foot.height)
p2.img.paste(top, (0, 0))
p = p2
section(CUT + 32, 4, "Equivalence vs partial order: two worked examples on A = {1, 2, 3}")
p.img.paste(ex, (0, CUT + 60))
p.img.paste(foot, (0, CUT + 60 + ex.height))
print(p.save(out))
