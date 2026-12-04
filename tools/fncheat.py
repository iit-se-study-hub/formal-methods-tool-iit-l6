import sys, os
sys.path.insert(0, os.path.expanduser(r"~/.claude/skills/explainer-diagrams/scripts"))
from diagram_lib import *

out = sys.argv[1]
p = Pic(1280, 2890)
p.t((640, 40), "Functions cheat sheet", B(34))
p.t((640, 80), "Is it a function?  Total or partial?  Injective, surjective, bijective?  Which B arrow?", R(20), MUT)

RED_N, ORG_N, GRN_N = (REDS, RED), (ORGS, ORG), (GRNS, GRN)

def section(y, n, text):
    p.box((30, y - 20, 74, y + 20), PUR, None, 0, 12); p.t((52, y), str(n), B(22), "white")
    p.t((88, y), text, B(25), INK, "lm")

def col_head(cx, y, name, sym, test, col, maxw):
    p.t((cx, y), name, B(23), col)
    if sym: p.chip(cx, y + 36, sym, M(21), col, "white", col, h=34, pad=12)
    return p.wrap(cx, y + 76, test, R(17), maxw, INK, center=True)

def mapping(cx, y0, left, right, edges, half=82, lw=58, rw=58, lcol=None, rcol=None, label=None):
    if label: p.t((cx, y0 - 60), label, B(16), MUT)
    bip(p, cx - half, cx + half, y0, left, right, edges, gap=50, lw=lw, rw=rw, lcol=lcol, rcol=rcol, f=B(17))

# ---------------- part 1 ----------------
section(135, 1, "Is it a function?  Is it total?   (look at the arrows going OUT of each input)")
cols1 = [
    ("Not a function", "<->", "An input has 2 arrows out.", RED,
     (["1", "2"], ["a", "b", "c"], [("1", "a", RED), ("1", "b", RED), ("2", "c")], {"1": RED_N}, None),
     (["ann", "bob"], ["ph1", "ph2", "ph3"], [("ann", "ph1", RED), ("ann", "ph2", RED), ("bob", "ph3")], {"ann": RED_N}, None),
     "person ↦ phone number", "ann has 2 phones"),
    ("Partial function", "+->", "Each input has at most 1 arrow out. Some have none.", ORG,
     (["1", "2", "3"], ["a", "b"], [("1", "a"), ("2", "b")], {"3": ORG_N}, None),
     (["car1", "car2", "car4"], ["ann", "bob"], [("car1", "ann"), ("car2", "bob")], {"car4": ORG_N}, None),
     "car ↦ owner", "car4 is unsold: no owner"),
    ("Total function", "-->", "Every input has exactly 1 arrow out.", GRN,
     (["1", "2", "3"], ["a", "b"], [("1", "a", GRN), ("2", "b", GRN), ("3", "b", GRN)], {k: GRN_N for k in "123"}, None),
     (["ann", "bob", "cat"], ["1 Jan", "5 Mar"], [("ann", "1 Jan", GRN), ("bob", "1 Jan", GRN), ("cat", "5 Mar", GRN)],
      {k: GRN_N for k in ["ann", "bob", "cat"]}, None),
     "person ↦ birthday", "everyone has one"),
]
for i, (name, sym, test, col, ex1, ex2, ex2name, ex2note) in enumerate(cols1):
    x0 = 30 + i * 413; cx = x0 + 200
    p.box((x0, 170, x0 + 400, 800), "#FAFAFD", LINE, 2, 18)
    col_head(cx, 200, name, sym, test, col, 360)
    L, Rr, E, lc, rc = ex1
    mapping(cx, 390, L, Rr, E, lcol=lc, rcol=rc, label="Example 1")
    L, Rr, E, lc, rc = ex2
    mapping(cx, 615, L, Rr, E, half=95, lw=70, rw=72, lcol=lc, rcol=rc, label="Example 2:  " + ex2name)
    p.t((cx, 772), ex2note, R(17), col)

# ---------------- part 2 ----------------
section(850, 2, "Injective?  Surjective?   (look at the arrows coming IN to each output)")
cols2 = [
    ("Injective", ">->", "No output is hit twice. Spare outputs are OK.", PUR,
     (["1", "2"], ["a", "b", "c"], [("1", "a"), ("2", "b")], None, {"c": (GREYS, LINE)}),
     (["amy", "ben"], ["#01", "#02", "#03"], [("amy", "#01"), ("ben", "#02")], None, {"#03": (GREYS, LINE)}),
     "student ↦ ID", "no two students share an ID"),
    ("Surjective", "-->>", "Every output is hit. Sharing is OK.", BLU,
     (["1", "2", "3"], ["a", "b"], [("1", "a"), ("2", "a"), ("3", "b")], None, None),
     (["amy", "ben", "cat"], ["G1", "G2"], [("amy", "G1"), ("ben", "G1"), ("cat", "G2")], None, None),
     "student ↦ group", "every group has someone"),
    ("Bijective", ">->>", "Total + injective + surjective: a perfect 1-to-1 pairing.", GRN,
     (["1", "2", "3"], ["a", "b", "c"], [("1", "a", GRN), ("2", "b", GRN), ("3", "c", GRN)], None, None),
     (["A1", "A2", "A3"], ["t1", "t2", "t3"], [("A1", "t1", GRN), ("A2", "t2", GRN), ("A3", "t3", GRN)], None, None),
     "seat ↦ ticket", "sold-out show"),
    ("Neither", "-->", "An output is hit twice AND another is missed.", RED,
     (["1", "2", "3"], ["a", "b", "c"], [("1", "a", RED), ("2", "a", RED), ("3", "b")], None, {"a": RED_N, "c": ORG_N}),
     (["ann", "bob", "cat"], ["1 Jan", "5 Mar", "9 Jul"], [("ann", "1 Jan", RED), ("bob", "1 Jan", RED), ("cat", "5 Mar")],
      None, {"1 Jan": RED_N, "9 Jul": ORG_N}),
     "person ↦ birthday", "shared day + unused day"),
]
for i, (name, sym, test, col, ex1, ex2, ex2name, ex2note) in enumerate(cols2):
    x0 = 30 + i * 307; cx = x0 + 148
    p.box((x0, 885, x0 + 296, 1515), "#FAFAFD", LINE, 2, 18)
    col_head(cx, 915, name, sym, test, col, 266)
    L, Rr, E, lc, rc = ex1
    mapping(cx, 1105, L, Rr, E, half=70, lw=50, rw=52, lcol=lc, rcol=rc, label="Example 1")
    L, Rr, E, lc, rc = ex2
    mapping(cx, 1335, L, Rr, E, half=72, lw=52, rw=62, lcol=lc, rcol=rc, label="Example 2:  " + ex2name)
    p.t((cx, 1482), ex2note, R(16), col)
# legend for part 2 colours
p.mixed(40, 1540, [("■ ", SY(18), RED), ("red output = hit twice (not injective)     ", R(17), INK),
                   ("■ ", SY(18), ORG), ("orange = never hit (not surjective)     ", R(17), INK),
                   ("■ ", SY(18), LINE), ("grey = spare output, still injective", R(17), INK)])

# ---------------- part 3 ----------------
section(1597, 3, "The B arrows")
rows = [("<->", "relation", "–", "–", "–"), ("+->", "partial function", "✗", "–", "–"), ("-->", "total function", "✓", "–", "–"),
        (">+->", "partial injection", "✗", "✓", "–"), (">->", "total injection", "✓", "✓", "–"),
        ("+->>", "partial surjection", "✗", "–", "✓"), ("-->>", "total surjection", "✓", "–", "✓"),
        (">+->>", "partial bijection", "✗", "✓", "✓"), (">->>", "bijection", "✓", "✓", "✓")]
cx_ = [110, 300, 520, 650, 790]; tx0, tx1 = 30, 860; ty = 1632; rh = 36
p.box((tx0, ty, tx1, ty + 40), PURS, None, 0, 10)
for x, h in zip(cx_, ["Arrow", "Name", "Total?", "Injective?", "Surjective?"]):
    p.t((x, ty + 20), h, B(18), PUR)
for j, r in enumerate(rows):
    y = ty + 40 + j * rh + rh / 2
    if j % 2: p.box((tx0, y - rh / 2, tx1, y + rh / 2), "#F7F7FA", None, 0, 0)
    p.t((cx_[0], y), r[0], M(21), INK); p.t((cx_[1], y), r[1], R(18), INK)
    for k in range(3):
        v = r[2 + k]; p.t((cx_[2 + k], y), v, SY(21) if v != "–" else R(18), GRN if v == "✓" else RED if v == "✗" else LINE)
p.t((445, ty + 40 + 9 * rh + 20), "–  = not required (may or may not hold)", R(16), MUT)

bx0 = 885
p.box((bx0, 1632, 1250, 1982), PANELS[0], None, 0, 18)
p.t((bx0 + 20, 1660), "Read the arrow", B(21), PUR, "lm")
lines = [((">", M(22), PUR), ("  at the start  →  injective", R(18), INK)),
         ((">>", M(22), PUR), ("  at the end  →  surjective", R(18), INK)),
         (("+", M(22), PUR), ("  in the middle  →  partial", R(18), INK)),
         (("no +", M(22), PUR), ("  →  total", R(18), INK)),
         ((">", M(22), PUR), (" and ", R(18), INK), (">>", M(22), PUR), (", no +  →  bijection", R(18), INK))]
for j, parts in enumerate(lines):
    p.mixed(bx0 + 22, 1707 + j * 42, list(parts))
p.t((bx0 + 20, 1932), "e.g.  >+->  =  injective + partial", M(17), MUT, "lm")

# ---------------- part 4: worked example from data ----------------
section(2050, 4, "Worked example: classify a relation from its data   (exam style)")
p.box((30, 2090, 1250, 2140), PURS, None, 0, 12)
p.mixed(50, 2115, [("inedible : Fruit ↔ Part  &  ", Mr(19), INK), ("inedible = {Banana ↦ Peel, Cherry ↦ Pit, Avocado ↦ Pulp}", M(19), PUR)])
p.box((30, 2160, 450, 2600), "#FAFAFD", LINE, 2, 18)
p.t((240, 2188), "inedible", B(19), MUT)
fr = ["Apple", "Banana", "Cherry", "Avocado", "Grape"]; pt = ["Peel", "Pit", "Pulp"]
bip(p, 130, 350, 2250, fr, pt, [("Banana", "Peel", GRN), ("Cherry", "Pit", GRN), ("Avocado", "Pulp", GRN)],
    gap=56, lw=108, rw=84, lcol={"Apple": ORG_N, "Grape": ORG_N}, rcol={k: GRN_N for k in pt}, f=B(17), ltitle=None, rtitle=None)
p.t((130, 2520), "Fruit", B(17), MUT); p.t((350, 2520), "Part", B(17), MUT)
p.t((240, 2562), "orange = no arrow out, green = hit", R(16), MUT)

checks = [
    ("Function?", "OUT", "Does any fruit have 2 arrows out?", "No: Banana, Cherry and Avocado each have one.", "Yes", GRN),
    ("Total or partial?", "OUT", "Is every fruit used?  Is dom = Fruit?", "Apple and Grape have no arrow out.", "Partial", ORG),
    ("Injective?", "IN", "Does any part have 2 arrows in?", "Peel, Pit and Pulp are all different.", "Yes", GRN),
    ("Surjective?", "IN", "Is every part used?  Is ran = Part?", "ran = {Peel, Pit, Pulp} = Part.", "Yes", GRN),
]
for j, (q, side, ask, ans, res, col) in enumerate(checks):
    y = 2160 + j * 110; x0 = 470
    p.box((x0, y, 1250, y + 100), "white", LINE, 2, 14)
    p.box((x0 + 14, y + 14, x0 + 160, y + 86), PURS if side == "OUT" else BLUS, None, 0, 12)
    p.t((x0 + 87, y + 36), q, B(18), PUR if side == "OUT" else BLU)
    p.t((x0 + 87, y + 64), "arrows " + side, R(15), MUT)
    p.t((x0 + 180, y + 32), ask, B(18), INK, "lm")
    p.t((x0 + 180, y + 68), ans, R(18), MUT, "lm")
    p.chip(1175, y + 50, res, B(21), col, "white", col, h=44, pad=14)
p.box((470, 2610, 1250, 2672), GRNS, GRN, 2, 14)
p.mixed(860, 2641, [("partial + injective + surjective = ", R(20), INK), ("partial bijection   ", B(21), GRN), (">+->>", M(22), GRN)], center=True)
p.mixed(30, 2640, [("Do the left side first,", R(17), MUT)])
p.t((30, 2662), "then the right side.", R(17), MUT, "lm")
p.box((30, 2690, 1250, 2760), "#FFF8EE", ORG, 2, 14)
p.mixed(640, 2725, [("Same fruits, ", R(19), INK), ("colours", M(19), ORG), (": Apple has 3 arrows out (Green, Red, Yellow) → ", R(19), INK),
                    ("not a function", B(19), RED), (", just a relation  ", R(19), INK), ("<->", M(19), RED)], center=True)

# footer: the four checks
y0 = 2790
p.box((20, y0, 1260, y0 + 83), "#F1EFFB", None, 0, 16)
p.mixed(640, y0 + 26, [("Function: ", B(18), PUR), ("no input with 2 arrows out   ", R(18), INK),
                       ("Total: ", B(18), PUR), ("dom = whole source", R(18), INK)], center=True)
p.mixed(640, y0 + 58, [("Injective: ", B(18), PUR), ("no output with 2 arrows in   ", R(18), INK),
                       ("Surjective: ", B(18), PUR), ("ran = whole target", R(18), INK)], center=True)
print(p.save(out))
