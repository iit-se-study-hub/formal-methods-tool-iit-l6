"""Propositional logic cheat sheet. Run: python -I tools/logiccheat.py <out.png>"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cheatlib import *

p = new(1620, "Propositional logic cheat sheet", "Lecture 5: operators, the truth table, => in plain words, satisfiable / valid, handy laws")

# 1. operators
section(p, 135, 1, "The operators   (maths symbol, what you type in B, how to read it)")
card(p, 30, 165, 1250, 330, fill=PANELS[0], edge=None)
ops = [("¬", "not P", "not", "flips true and false"), ("∧", "P & Q", "and", "both are true"),
       ("∨", "P or Q", "or", "at least one is true"), ("⇒", "P => Q", "implies", "if P then Q"),
       ("⇔", "P <=> Q", "iff", "both the same")]
for i, (m, b, nm, rd) in enumerate(ops):
    cx = 150 + i * 245
    p.t((cx, 205), m, SY(34), PUR); code(p, cx, 252, b, INK, 21, "mm")
    p.t((cx, 284), nm, B(17), INK); p.t((cx, 310), rd, R(16), MUT)

# 2. truth table
section(p, 380, 2, "The truth table   (one row per way to set P and Q)")
card(p, 30, 410, 1250, 700, fill="#FAFAFD")
cols = ["P", "Q", "not P", "P & Q", "P or Q", "P => Q", "P <=> Q"]
rows = [("T", "T", "F", "T", "T", "T", "T"), ("T", "F", "F", "F", "T", "F", "F"),
        ("F", "T", "T", "F", "T", "T", "F"), ("F", "F", "T", "F", "F", "T", "T")]
xs = [110, 210, 360, 530, 700, 900, 1100]
p.box((50, 425, 1230, 470), PURS, None, 0, 10)
for x, c in zip(xs, cols): code(p, x, 448, c, PUR, 20, "mm")
p.d.line((280, 430, 280, 690), fill=LINE, width=2)
for j, r_ in enumerate(rows):
    y = 510 + j * 52
    if j == 1: p.box((800, y - 24, 1000, y + 24), REDS, None, 0, 8)
    for x, v in zip(xs, r_): p.tf(x, y, v, 22, 42)

# 3. => in plain words
section(p, 750, 3, "=> in plain words")
card(p, 30, 780, 640, 1060, fill="white", edge=ORG)
p.t((55, 812), "\"If you drive, you must have a licence.\"", B(19), ORG, "lm")
lines = [("drive + licence", "rule kept", "T"), ("drive, NO licence", "rule BROKEN", "F"),
         ("don't drive + licence", "rule says nothing", "T"), ("don't drive, no licence", "rule says nothing", "T")]
for j, (a, b, v) in enumerate(lines):
    y = 860 + j * 46
    p.t((60, y), a, R(18), INK, "lm"); p.t((330, y), b, R(17), MUT if v == "T" else RED, "lm"); p.tf(590, y, v, 20, 40)
p.t((55, 1043), "P => Q is false ONLY when P is true and Q is false.", B(17), INK, "lm")
card(p, 660, 780, 1250, 1060, fill="white", edge=PUR)
p.t((685, 812), "Useful rewrites", B(19), PUR, "lm")
laws = [("P => Q", "not P or Q"), ("P <=> Q", "(P => Q) & (Q => P)"), ("not (P & Q)", "not P or not Q"),
        ("not (P or Q)", "not P & not Q"), ("not not P", "P")]
for j, (a, b) in enumerate(laws):
    y = 860 + j * 40
    code(p, 690, y, a, INK, 18); p.t((880, y), "=", B(18), MUT); code(p, 910, y, b, PUR, 18)
p.t((685, 1043), "Rows 3 and 4 are De Morgan's laws.", R(16), MUT, "lm")

# 4. satisfiable / valid
section(p, 1110, 4, "Satisfiable, valid, unsatisfiable   (look down the formula's column)")
kinds = [("Satisfiable", "SOME row is T", "P & Q", ["T", "F", "F", "F"], GRN),
         ("Valid (tautology)", "EVERY row is T", "P or not P", ["T", "T", "T", "T"], PUR),
         ("Unsatisfiable", "NO row is T", "P & not P", ["F", "F", "F", "F"], RED)]
for i, (nm, rule, ex, col_, c) in enumerate(kinds):
    x0 = 30 + i * 413; cx = x0 + 200
    p.box((x0, 1140, x0 + 400, 1395), "white", c, 2, 16)
    p.t((cx, 1172), nm, B(21), c); p.t((cx, 1205), rule, R(18), INK)
    code(p, cx, 1245, ex, INK, 20, "mm")
    for k, v in enumerate(col_): p.tf(cx - 105 + k * 70, 1300, v, 20, 42)
    p.t((cx, 1350), "satisfiable too" if c == PUR else ("not valid" if c == GRN else "never true"), R(16), MUT)
p.t((640, 1420), "Valid formulas are also satisfiable. A formula is satisfiable when its negation is not valid.", R(16), MUT)

p.box((30, 1445, 1250, 1525), PANELS[1], None, 0, 18)
p.mixed(50, 1468, [("Watch out:  ", B(18), ORG), ("A & B or C", M(17), INK), ("  is ambiguous: write  ", R(17), INK),
                   ("(A & B) or C", M(17), INK), ("  or  ", R(17), INK), ("A & (B or C)", M(17), INK), (".", R(17), INK)])
p.mixed(50, 1500, [("Evaluate inside-out: brackets first, then the outer operator.   ", R(17), INK),
                   ("n letters → 2ⁿ rows.", R(17), INK)])

footer(p, 1545, [("&", M(19), PUR), (" both   ", R(18), INK), ("or", M(19), PUR), (" at least one   ", R(18), INK),
                 ("=>", M(19), PUR), (" false only for T => F   ", R(18), INK), ("<=>", M(19), PUR), (" same value   ", R(18), INK),
                 ("not", M(19), PUR), (" flip", R(18), INK)])
print(p.save(sys.argv[1]))
