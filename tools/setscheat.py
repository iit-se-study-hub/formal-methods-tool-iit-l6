"""Sets cheat sheet. Run: python -I tools/setscheat.py <out.png>"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cheatlib import *

p = new(2400, "Sets cheat sheet", "Lecture 1: what a set is, combining sets, comparing sets, building sets, counting")

# 1. what a set is
section(p, 135, 1, "What a set is   (a bag of things)")
card(p, 30, 165, 1250, 455, fill=PANELS[0], edge=None)
rows = [("Order doesn't matter, repeats don't count", "{1,2} = {2,1} = {1,1,2,1,2}"),
        ("These are 3 different things", "2      {2}      {{2}}"),
        ("Membership", "x : A  (in)     x /: A  (not in)"),
        ("The empty set", "{}"),
        ("B rule: one type per set", "{green, 8, {}}   is NOT allowed in B")]
for j, (a, b) in enumerate(rows):
    y = 205 + j * 52
    p.t((55, y), a, B(18), INK, "lm"); code(p, 450, y, b, PUR, 19)
p.t((450, 252 + 22), "a number · a set holding it · a set holding that set", R(15), MUT, "lm")
p.box((860, 185, 1230, 435), "white", LINE, 2, 14)
p.t((880, 212), "Number sets and ranges", B(19), PUR, "lm")
for j, (a, b) in enumerate([("NAT", "0, 1, 2, 3, …"), ("NAT1", "1, 2, 3, …   (no 0)"), ("INTEGER", "…, -1, 0, 1, …"),
                            ("2..7", "{2,3,4,5,6,7}"), ("", "both ends included")]):
    y = 252 + j * 38
    if a: code(p, 880, y, a, INK, 19)
    p.t((990, y), b, M(17) if j < 4 else R(16), INK if j < 4 else MUT, "lm")

# 2. combining
section(p, 505, 2, "Combining two sets      A = {1,2,3,4,5}     B = {1,4,9}")
card(p, 30, 535, 1250, 975, fill="#FAFAFD")
ops = [("A \\/ B", "union  ∪", "everything from either", "union", "{1,2,3,4,5,9}"),
       ("A /\\ B", "intersection  ∩", "only what's in both", "both", "{1,4}"),
       ("A - B", "difference", "A's things not in B", "Aonly", "{2,3,5}"),
       ("B - A", "difference", "B's things not in A", "Bonly", "{9}")]
for i, (sym, name, read, shade, res) in enumerate(ops):
    cx = 180 + i * 305; cy = 680
    ca, cb = venn(p, cx, cy, r=78, sep=92, labels=("A", "B"), shade=shade)
    code(p, ca[0] - 42, cy, "2 3 5", INK, 16, "mm"); code(p, cx, cy, "1 4", INK, 16, "mm"); code(p, cb[0] + 42, cy, "9", INK, 16, "mm")
    code(p, cx, 800, sym, PUR, 24, "mm")
    p.t((cx, 838), name, B(18), INK); p.t((cx, 866), read, R(16), MUT)
    p.box((cx - 105, 890, cx + 105, 930), GRNS, GRN, 2, 10); code(p, cx, 910, res, INK, 19, "mm")
p.mixed(55, 955, [("card(A) = 5", M(17), INK), ("   card(B) = 3", M(17), INK), ("     card counts the DIFFERENT elements", R(16), MUT)])

# 3. comparing
section(p, 1025, 3, "Comparing sets      A = {1,2,3,4,5}     B = {1,4}")
card(p, 30, 1055, 1250, 1345, fill="#FAFAFD")
hdr = ["Symbol", "Name", "True when…", "Examples"]
xs = [60, 190, 420, 820]
p.box((40, 1068, 1240, 1104), PURS, None, 0, 8)
for x, h in zip(xs, hdr): p.t((x, 1086), h, B(18), PUR, "lm")
rows = [("<:", "subset  ⊆", "every element of the left is in the right", [("B <: A", True), ("A <: A", True)]),
        ("<<:", "strict subset  ⊂", "a subset AND not equal", [("B <<: A", True), ("A <<: A", False)]),
        ("/<:", "not a subset", "something on the left is missing on the right", [("A /<: B", True)]),
        ("/<<:", "not a strict subset", "not a subset at all, or the two are equal", [("A /<<: A", True)])]
for j, (sym, nm, when, ex) in enumerate(rows):
    y = 1135 + j * 52
    code(p, xs[0], y, sym, PUR, 22); p.t((xs[1], y), nm, R(18), INK, "lm"); p.t((xs[2], y), when, R(17), INK, "lm")
    x = xs[3]
    for s, ok in ex:
        code(p, x, y, s, INK, 18); x += p.w(s, M(18)) + 8
        p.mark(x + 8, y, ok, 22); x += 50
p.t((60, 1325), "B <<: A because B is inside A and smaller.   A <: A is true, but A <<: A is false (they're equal).", R(16), MUT, "lm")

# 4. building
section(p, 1395, 4, "Building sets")
card(p, 30, 1425, 430, 1700, "Power set  POW(A)", PUR, ty=1455)
code(p, 230, 1495, "A = {1,2,4}", INK, 18, "mm")
subs = ["{}", "{1}", "{2}", "{4}", "{1,2}", "{1,4}", "{2,4}", "{1,2,4}"]
for k, s in enumerate(subs):
    cx = 85 + (k % 4) * 97; cy = 1545 + (k // 4) * 50
    p.chip(cx, cy, s, M(16), INK, "white", PUR, h=36, pad=8)
p.t((230, 1640), "all subsets, including {} and A", R(16), INK)
p.t((230, 1668), "n elements → 2ⁿ subsets  (here 2³ = 8)", R(16), MUT)

card(p, 440, 1425, 840, 1700, "Pairs  A * B", PUR, ty=1455)
code(p, 640, 1495, "A = {red, green}   B = {1,2,3}", INK, 16, "mm")
for r_, a in enumerate(["red", "green"]):
    for c_, b in enumerate("123"):
        cx = 515 + c_ * 125; cy = 1545 + r_ * 50
        p.chip(cx, cy, f"({a},{b})", M(15), INK, "white", BLU, h=36, pad=8)
p.t((640, 1640), "every pair: one from A, one from B", R(16), INK)
p.t((640, 1668), "2 × 3 = 6 pairs", R(16), MUT)

card(p, 850, 1425, 1250, 1700, "Set comprehension", PUR, ty=1455)
code(p, 1050, 1505, "{x | x:NAT & x < 4}", INK, 19, "mm")
p.t((1050, 1550), "\"all x from NAT that pass the test\"", R(16), INK)
p.t((1050, 1590), "=", B(20), MUT)
code(p, 1050, 1630, "{0, 1, 2, 3}", GRN, 21, "mm")
p.t((1050, 1668), "(NAT starts at 0)", R(16), MUT)

# 5. counting
section(p, 1755, 5, "Counting with card")
card(p, 30, 1785, 1250, 2215, fill="#FAFAFD")
code(p, 55, 1815, "RedVegetable     = {tomato, pepper, radish}", INK, 18)
code(p, 55, 1847, "YellowVegetables = {pepper, pumpkin}", INK, 18)
p.t((470, 1831), "← pepper is in both", R(16), MUT, "lm")
for i, (expr, step, res, note1, note2) in enumerate([
        ("card(RedVegetable \/ YellowVegetables)", "{tomato, pepper, radish, pumpkin}", "4",
         "union first, then count the vegetables", "pepper counts once, so 3 + 2 is NOT 5"),
        ("card({RedVegetable, YellowVegetables})", "{ {tomato,pepper,radish}, {pepper,pumpkin} }", "2",
         "a set holding 2 sets", "card counts the 2 sets, not what's inside them")]):
    x0 = 50 + i * 600; cx = x0 + 285
    p.box((x0, 1872, x0 + 570, 2060), "white", LINE, 2, 14)
    code(p, cx, 1902, expr, PUR, 18, "mm")
    code(p, cx, 1942, step, INK, 15, "mm")
    p.box((cx - 50, 1960, cx + 50, 1996), GRNS, GRN, 2, 10); code(p, cx, 1978, res, INK, 22, "mm")
    p.t((cx, 2016), note1, R(16), INK); p.t((cx, 2040), note2, R(16), MUT)

# POW vs card(POW)
p.box((50, 2075, 1230, 2200), "white", LINE, 2, 14)
code(p, 75, 2103, "POW(YellowVegetables)", PUR, 19)
p.t((330, 2103), "= the subsets themselves (a set of sets)", R(16), MUT, "lm")
p.box((75, 2125, 640, 2165), GRNS, GRN, 2, 10)
code(p, 357, 2145, "{ {}, {pepper}, {pumpkin}, {pepper,pumpkin} }", INK, 17, "mm")
p.t((357, 2185), "includes {} and the whole set", R(15), MUT)
code(p, 700, 2103, "card(POW(YellowVegetables))", PUR, 19)
p.t((1003, 2103), "= how many", R(16), MUT, "lm")
p.box((700, 2125, 800, 2165), GRNS, GRN, 2, 10); code(p, 750, 2145, "4", INK, 22, "mm")
p.t((820, 2145), "a number:  2 elements → 2² = 4 subsets", R(16), INK, "lm")
p.t((965, 2185), "only card turns the subsets into 4", R(15), MUT)

p.box((30, 2225, 1250, 2300), PANELS[1], None, 0, 18)
p.mixed(50, 2248, [("Watch out:  ", B(18), ORG), ("A - B and B - A are usually different.   ", R(17), INK),
                   ("\\/  is a cup that holds everything;  /\\  is the cup upside down, so only the shared part fits.", R(17), INK)])
p.mixed(50, 2280, [("card counts each element once;  card({A, B}) is 2.   ", R(17), INK), ("POW gives sets, card gives a number.   ", R(17), INK),
                   ("2..7 includes both 2 and 7.", R(17), INK)])

footer(p, 2315, [("x : A", M(19), PUR), (" in   ", R(18), INK), ("\\/", M(19), PUR), (" union   ", R(18), INK),
                 ("/\\", M(19), PUR), (" intersection   ", R(18), INK), ("-", M(19), PUR), (" difference   ", R(18), INK),
                 ("<:", M(19), PUR), (" subset   ", R(18), INK), ("POW", M(19), PUR), (" all subsets   ", R(18), INK),
                 ("*", M(19), PUR), (" all pairs", R(18), INK)])
print(p.save(sys.argv[1]))
