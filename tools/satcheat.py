"""SAT & DPLL cheat sheet (drawn in code). Run: python -I tools/satcheat.py <out.png>
Uses its own example formulas, not Q41's, so the drill answer stays hidden."""
import sys, os
sys.path.insert(0, os.path.expanduser(r"~/.claude/skills/explainer-diagrams/scripts"))
from diagram_lib import *

out = sys.argv[1]
p = Pic(1280, 1720)
p.t((640, 40), "SAT & DPLL cheat sheet", B(34))
p.t((640, 80), "Is there ANY way to set the letters so the whole formula is true?", R(20), MUT)
F = M(20)

def section(y, n, text):
    p.box((30, y - 20, 74, y + 20), PUR, None, 0, 12); p.t((52, y), str(n), B(22), "white")
    p.t((88, y), text, B(25), INK, "lm")

def clause(x, y, lits, dead=(), ok=False, h=40, f=F):
    """One clause as a box '( a or b )'. dead = indexes of false literals (struck red); ok = clause satisfied (green, struck)."""
    parts = []
    for i, l in enumerate(lits):
        if i: parts.append((" or ", f, MUT, None))
        parts.append((l, f, INK, i))
    w = sum(p.w(s, ff) for s, ff, _, _ in parts) + 28
    p.box((x, y - h / 2, x + w, y + h / 2), GRNS if ok else "white", GRN if ok else INK, 2, 10)
    cx = x + 14
    for s, ff, col, idx in parts:
        tw = p.w(s, ff)
        p.t((cx, y), s, ff, MUT if (ok or idx in dead) else col, "lm")
        if idx is not None and idx in dead: p.d.line((cx - 2, y, cx + tw + 2, y), fill=RED, width=3)
        cx += tw
    if ok: p.d.line((x + 8, y, x + w - 8, y), fill=GRN, width=3)
    return x + w

def row(x, y, clauses, gap=34):
    for k, c in enumerate(clauses):
        if k: p.t((x + gap / 2, y), "&", B(20), PUR); x += gap
        x = clause(x, y, *c) if isinstance(c, tuple) else clause(x, y, c)
    return x

# ---------------- 1. reading CNF ----------------
section(135, 1, "Reading CNF   (a big AND of small ORs)")
p.box((30, 165, 1250, 405), PANELS[0], None, 0, 18)
row(60, 225, [["P", "not Q"], ["Q"], ["not P", "R", "S"]])
labels = [("Each box is a clause: literals joined by  or", PUR), ("A literal is a letter or  not letter,  like  P  or  not Q", ORG),
          ("A clause with only one literal, like  (Q), is a unit", BLU), ("not X  is true when X = false", MUT)]
for j, (txt, col) in enumerate(labels): p.t((60, 280 + j * 32), txt, R(18), col, "lm")
rules = [("Formula is true", "when EVERY clause is true"), ("A clause is true", "when AT LEAST ONE literal in it is true"),
         ("Empty clause", "(all literals crossed out) = false: this path fails"), ("No clauses left", "= everything is true: satisfiable")]
for j, (a, b) in enumerate(rules):
    y = 205 + j * 48
    p.mixed(745, y, [(a, B(18), INK), ("  " + b, R(18), INK)])

# ---------------- 2. the DPLL loop ----------------
section(455, 2, "The DPLL loop   (repeat until you stop)")
steps = [("1", "Unit clause?", "A clause with one literal forces it.", "(Q)  →  Q = true      (not R)  →  R = false", BLU),
         ("2", "Pure literal?", "A letter that appears only one way in the clauses left.", "S only as  S  →  S = true", GRN),
         ("3", "Neither? Split.", "Guess a value for one letter and carry on.", "Empty clause? Go back and try the other value.", ORG)]
for j, (n, head, txt, ex, col) in enumerate(steps):
    y0 = 490 + j * 150
    p.box((30, y0, 640, y0 + 132), "white", col, 2, 16)
    p.badge(68, y0 + 38, n, r=20, fill=col, outline="white", f=B(22))
    p.t((100, y0 + 38), head, B(22), col, "lm")
    p.t((100, y0 + 74), txt, R(18), INK, "lm")
    p.t((100, y0 + 106), ex, M(16), MUT, "lm")
    if j < 2: p.arrow((335, y0 + 132), (335, y0 + 148), LINE, 3, 10)

p.box((660, 490, 1250, 1032), PANELS[2], None, 0, 18)
p.t((685, 520), "After EVERY value you set: simplify", B(21), GRN, "lm")
p.mixed(685, 562, [("Set  ", R(18), INK), ("Q = true", M(19), BLU), ("  (it was a unit):", R(18), INK)])
p.t((685, 605), "before", B(16), MUT, "lm")
row(685, 640, [["P", "not Q"], ["Q"], ["not P", "R", "S"]], gap=30)
p.t((685, 690), "after", B(16), MUT, "lm")
row(685, 725, [(["P", "not Q"], {1}), (["Q"], (), True), ["not P", "R", "S"]], gap=30)
p.t((685, 768), "now", B(16), MUT, "lm")
row(685, 803, [["P"], ["not P", "R", "S"]], gap=30)
leg = [((GRNS, GRN), "a clause that is now TRUE: delete the whole clause"),
       ((None, RED), "a literal that is now FALSE: delete just that literal")]
for j, ((fill, col), txt) in enumerate(leg):
    y = 860 + j * 42
    if fill: p.box((685, y - 14, 720, y + 14), fill, col, 2, 6); p.d.line((690, y, 715, y), fill=col, width=3)
    else: p.d.line((688, y, 717, y), fill=col, width=4)
    p.t((735, y), txt, R(17), INK, "lm")
p.t((685, 950), "Then go back to step 1 with the smaller formula.", B(18), INK, "lm")
p.t((685, 990), "Here  (P)  is a new unit, so P = true next.", R(17), MUT, "lm")

# ---------------- 3. split and backtrack ----------------
section(1080, 3, "Split and backtrack   (example:  (A or B) & (not B or C) & (not A or not C) & (not A or C))")
p.box((30, 1110, 850, 1590), "#FAFAFD", LINE, 2, 18)
p.t((80, 1150), "No unit, no pure letter  →  guess A", B(19), ORG, "lm")
root = (440, 1205)
p.chip(*root, "split on A", B(18), ORG, ORGS, ORG, h=40)
L_, R_ = (230, 1300), (650, 1300)
p.arrow((root[0] - 40, root[1] + 20), (L_[0] + 30, L_[1] - 24), RED, 3, 12)
p.arrow((root[0] + 40, root[1] + 20), (R_[0] - 30, R_[1] - 24), GRN, 3, 12)
p.chip(*L_, "A = true", M(19), RED, REDS, RED, h=40)
p.chip(*R_, "A = false", M(19), GRN, GRNS, GRN, h=40)
lt = ["(not A or not C)  →  needs  C = false", "(not A or C)  →  needs  C = true", "C can't be both: empty clause"]
for j, s in enumerate(lt): p.t((L_[0], 1355 + j * 34), s, M(15) if j < 2 else B(17), INK if j < 2 else RED)
p.t((L_[0], 1470), "✗ dead end: go back up", B(18), RED)
rt = ["(A or B)  →  unit  B  →  B = true", "(not B or C)  →  unit  C  →  C = true", "no clauses left"]
for j, s in enumerate(rt): p.t((R_[0], 1355 + j * 34), s, M(15) if j < 2 else B(17), INK if j < 2 else GRN)
p.t((R_[0], 1470), "✓ satisfiable", B(18), GRN)
p.box((80, 1515, 800, 1565), GRNS, GRN, 2, 12)
p.mixed(440, 1540, [("Answer: ", B(18), GRN), ("A = false, B = true, C = true", M(18), INK)], center=True)

p.box((870, 1110, 1250, 1590), PANELS[1], None, 0, 18)
p.t((890, 1145), "Watch out", B(21), ORG, "lm")
traps = ["Re-check for units after EVERY step: setting one letter often makes new units.",
         "Pure means 'only one way among the clauses still left', not in the original.",
         "A unit  not X  means X = false.",
         "Letters you never had to set are free: say 'any value'.",
         "Finish by putting your values into the ORIGINAL formula: every clause must be true."]
y = 1185
for t_ in traps:
    p.t((890, y + 1), "•", B(20), ORG, "lm")
    y = p.wrap(910, y, t_, R(17), 320, INK) + 12

# footer
y0 = 1610
p.box((20, y0, 1260, 1705), "#F1EFFB", None, 0, 16)
p.mixed(640, y0 + 30, [("Unit", B(20), BLU), ("  →  ", R(20), MUT), ("Pure", B(20), GRN), ("  →  ", R(20), MUT),
                       ("Split", B(20), ORG), ("   (simplify after every value)", R(19), INK)], center=True)
p.mixed(640, y0 + 66, [("Empty clause", B(18), RED), (" = this path fails     ", R(18), INK),
                       ("No clauses left", B(18), GRN), (" = satisfiable", R(18), INK)], center=True)
print(p.save(out))
