"""Predicate logic & quantifiers cheat sheet. Run: python -I tools/quantcheat.py <out.png>"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cheatlib import *

p = new(1720, "Quantifiers cheat sheet", "Lecture 5: for all  !,  there exists  #,  which connective goes with which, order, negation")

# 1. templates
section(p, 135, 1, "The two templates to memorise")
for i, (nm, sym, tmpl, read, ex, exres, col) in enumerate([
        ("For all", "∀", "!(xx).(xx : SS => PP)", "every xx in SS satisfies PP",
         "!(x).(x : {2,4,6} => x mod 2 = 0)", "true: 2, 4 and 6 are all even", PUR),
        ("There exists", "∃", "#(xx).(xx : SS & PP)", "at least one xx in SS satisfies PP",
         "#(x).(x : {1,2,3} & x > 2)", "true: x = 3 works", BLU)]):
    x0 = 30 + i * 620; cx = x0 + 300
    p.box((x0, 165, x0 + 600, 430), "white", col, 2, 16)
    p.mixed(cx, 200, [(nm + "   ", B(23), col), (sym, SY(28), col)], center=True)
    p.box((x0 + 30, 228, x0 + 570, 280), PURS if col == PUR else BLUS, None, 0, 12)
    code(p, cx, 254, tmpl, INK, 22, "mm")
    p.t((cx, 305), read, R(18), INK)
    p.t((x0 + 30, 350), "Example", B(16), MUT, "lm"); code(p, x0 + 30, 378, ex, INK, 17)
    p.t((x0 + 30, 408), exres, R(16), GRN, "lm")

# 2. rule of thumb
section(p, 480, 2, "!  goes with  =>      #  goes with  &")
card(p, 30, 510, 1250, 760, fill="#FAFAFD")
pairs = [("!(x).(x : S => P)", True, "only checks the x that are in S"),
         ("!(x).(x : S & P)", False, "claims EVERYTHING in the universe is in S"),
         ("#(x).(x : S & P)", True, "finds one x that is in S and has P"),
         ("#(x).(x : S => P)", False, "true as soon as anything is outside S: says nothing")]
for j, (s, ok, why) in enumerate(pairs):
    col = j % 2; row = j // 2
    x = 55 + row * 610; y = 560 + col * 70
    p.mark(x + 12, y, ok, 26); code(p, x + 40, y, s, INK, 19)
    p.t((x + 40, y + 28), why, R(16), GRN if ok else RED, "lm")
p.t((55, 730), "Read  =>  as \"if it's in S, then…\"  and  &  as \"it's in S, and…\".", R(17), MUT, "lm")

# 3. patterns
section(p, 810, 3, "Writing properties   (patterns from the lecture)")
card(p, 30, 840, 1250, 1060, fill="white", edge=LINE)
pats = [("xx is a square", "#(yy).(yy : NAT & xx = yy * yy)"),
        ("ff : AA <-> BB is total", "!(xx).(xx : AA => #(yy).(yy : BB & (xx,yy) : ff))"),
        ("ff is injective", "!(xx,yy).(xx : AA & yy : AA => (xx /= yy => ff(xx) /= ff(yy)))")]
for j, (a, b) in enumerate(pats):
    y = 885 + j * 60
    p.t((55, y), a, B(18), INK, "lm"); code(p, 340, y, b, PUR, 17)
p.t((55, 1040), "Nested: the outer quantifier picks first, the inner one may depend on it.", R(16), MUT, "lm")

# 4. order matters
section(p, 1110, 4, "Order matters      AA = {4, 9, 10}     BB = {2, 3, 5}      \"y divides x\"")
card(p, 30, 1140, 1250, 1440, fill="#FAFAFD")
gx, gy, cs = 110, 1200, 64
for k, y_ in enumerate([2, 3, 5]): p.t((gx + k * cs + cs / 2, gy - 22), f"y={y_}", B(16), MUT)
for r_, x_ in enumerate([4, 9, 10]):
    p.t((gx - 40, gy + r_ * cs + cs / 2), f"x={x_}", B(16), MUT)
    for k, y_ in enumerate([2, 3, 5]):
        ok = x_ % y_ == 0; X = gx + k * cs; Y = gy + r_ * cs
        p.box((X + 3, Y + 3, X + cs - 3, Y + cs - 3), GRNS if ok else "white", GRN if ok else LINE, 2, 8)
        if ok: p.t((X + cs / 2, Y + cs / 2), "✓", SY(24), GRN)
tx = 400
p.mixed(tx, 1195, [("!x.#y", M(22), PUR), ("   every row has a ✓", R(18), INK), ("   → true", B(18), GRN)])
p.t((tx, 1228), "a different y may be picked for each x:  4 by 2,  9 by 3,  10 by 2", R(16), MUT, "lm")
p.mixed(tx, 1290, [("#y.!x", M(22), PUR), ("   needs a column that is ALL ✓: none is", R(18), INK), ("   → false", B(18), RED)])
p.t((tx, 1323), "one y must work for every x:  2 misses 9,  3 misses 4,  5 misses 4", R(16), MUT, "lm")
p.t((tx, 1390), "Swapping ! and # changes the meaning.", B(18), INK, "lm")

# 5. negation
section(p, 1490, 5, "Negating and proving")
card(p, 30, 1520, 1250, 1640, fill=PANELS[0], edge=None)
code(p, 55, 1552, "not !(x).(x : S => P)   =   #(x).(x : S & not P)", PUR, 18)
code(p, 55, 1590, "not #(x).(x : S & P)    =   !(x).(x : S => not P)", PUR, 18)
p.t((760, 1552), "To show a  !  is false: find ONE counterexample.", R(17), INK, "lm")
p.t((760, 1590), "To show a  #  is true: find ONE example.", R(17), INK, "lm")
p.t((55, 1622), "Swap the quantifier, swap => for & (or back), and negate the inside.", R(16), MUT, "lm")

footer(p, 1655, [("!", M(20), PUR), ("  for all,  with  ", R(18), INK), ("=>", M(20), PUR), ("        ", R(18), INK),
                 ("#", M(20), BLU), ("  there exists,  with  ", R(18), INK), ("&", M(20), BLU), ("        order matters", R(18), INK)])
print(p.save(sys.argv[1]))
