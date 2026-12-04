"""Relations cheat sheet. Run: python -I tools/relcheat.py <out.png>"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cheatlib import *

p = new(2025, "Relations cheat sheet", "Lecture 3 (+ L4 functions in action): pairs, dom/ran, filtering, override, inverse, composition")

# 1. relation = set of pairs
section(p, 135, 1, "A relation is a set of pairs   (x |-> y)")
card(p, 30, 165, 1250, 480, fill=PANELS[0], edge=None)
bip(p, 165, 455, 235, ["Crocodile", "Lion", "Bat", "Moth"], ["Teeth", "Scales", "Wings"],
    [("Crocodile", "Teeth"), ("Crocodile", "Scales"), ("Lion", "Teeth"), ("Bat", "Wings"), ("Moth", "Wings")],
    gap=56, lw=130, rw=100, ltitle="ANIMAL", rtitle="FEATURE", f=B(17))
x = 620
code(p, x, 205, "features : ANIMAL <-> FEATURE", PUR, 19)
code(p, x, 245, "features = {Crocodile |-> Teeth, Crocodile |-> Scales,", INK, 16)
code(p, x, 271, "            Lion |-> Teeth, Bat |-> Wings, Moth |-> Wings}", INK, 16)
code(p, x, 320, "dom(features) = {Crocodile, Lion, Bat, Moth}", BLU, 17)
p.t((x, 347), "dom = the left values that actually appear (inputs)", R(16), MUT, "lm")
code(p, x, 390, "ran(features) = {Teeth, Scales, Wings}", GRN, 17)
p.t((x, 417), "ran = the right values that actually appear (outputs)", R(16), MUT, "lm")
p.t((x, 455), "ANIMAL and FEATURE are the whole types; dom and ran can be smaller.", R(16), MUT, "lm")

# 2. filtering
section(p, 530, 2, "Filtering pairs   (the set sits on the side it tests)")
card(p, 30, 560, 1250, 935, fill="#FAFAFD")
cards = [("Domain restriction", "{Crocodile} <| features", "keep pairs whose LEFT is in the set", ["Crocodile |-> Teeth", "Crocodile |-> Scales"], GRN, BLU),
         ("Domain subtraction", "{Crocodile, Bat} <<| features", "REMOVE pairs whose LEFT is in the set", ["Lion |-> Teeth", "Moth |-> Wings"], GRN, BLU),
         ("Range restriction", "features |> {Wings}", "keep pairs whose RIGHT is in the set", ["Bat |-> Wings", "Moth |-> Wings"], GRN, ORG),
         ("Range subtraction", "features |>> {Teeth, Wings}", "REMOVE pairs whose RIGHT is in the set", ["Crocodile |-> Scales"], GRN, ORG),
         ("Image", "features[{Lion, Moth}]", "the RIGHT values reached: a set, not pairs", ["{Teeth, Wings}"], PUR, PUR)]
for i, (nm, expr, rule, res, rc, col) in enumerate(cards):
    x0 = 45 + i * 241; cx = x0 + 115
    p.box((x0, 580, x0 + 230, 870), "white", col, 2, 14)
    p.t((cx, 605), nm, B(17), col)
    p.wrap(cx, 642, expr, M(15), 210, INK, center=True)
    p.wrap(cx, 700, rule, R(15), 205, INK, center=True)
    p.box((x0 + 12, 760, x0 + 218, 760 + 28 * len(res) + 18), GRNS if rc == GRN else PURS, rc, 2, 10)
    for k, r_ in enumerate(res): code(p, cx, 783 + 28 * k, r_, INK, 15, "mm")
p.mixed(55, 905, [("<|  <<|", M(18), BLU), ("  set on the LEFT: tests the input.   ", R(17), INK), ("|>  |>>", M(18), ORG),
                  ("  set on the RIGHT: tests the output.   ", R(17), INK), ("One bar keeps, two bars remove.", B(17), INK)])

# 3. changing & combining
section(p, 985, 3, "Changing and combining relations")
def mini(x0, y0, title, col, lines, note):
    p.box((x0, y0, x0 + 600, y0 + 220), "white", col, 2, 14)
    p.t((x0 + 20, y0 + 28), title, B(20), col, "lm")
    for k, (s, c) in enumerate(lines): code(p, x0 + 20, y0 + 68 + k * 30, s, c, 16)
    p.wrap(x0 + 20, y0 + 70 + len(lines) * 30, note, R(16), 560, MUT)
mini(30, 1015, "Override  R <+ S", PUR,
     [("f = {Alice |-> black, Bob |-> red, Carl |-> blue}", INK),
      ("f <+ {Bob |-> green, Dina |-> red}", INK),
      ("  = {Alice |-> black, Bob |-> green,", GRN), ("     Carl |-> blue, Dina |-> red}", GRN)],
     "Keys on the right replace ALL their old pairs; new keys are added; the rest stay.")
mini(650, 1015, "Inverse  R~", PUR,
     [("features~ = {Teeth |-> Crocodile, Scales |-> Crocodile,", INK),
      ("             Teeth |-> Lion, Wings |-> Bat, Wings |-> Moth}", INK)],
     "Every pair flipped: every arrow reversed. The inverse of a function is often NOT a function.")
mini(30, 1250, "Composition  R ; S", PUR,
     [("R : A <-> B    S : B <-> C    R ; S : A <-> C", INK),
      ("x |-> z  when  x |-> y in R  and  y |-> z in S", INK),
      ("e → 5 → purple   gives   e |-> purple", GRN)],
     "R first, then S: a trip with a change of train at y.")
mini(650, 1250, "Identity  id(A)", PUR,
     [("id({1,2,3}) = {1 |-> 1, 2 |-> 2, 3 |-> 3}", INK),
      ("id(A)[B] = B     (for B <: A)", INK)],
     "Every element paired with itself: the diagonal of a grid.")

# 4. update lines
section(p, 1505, 4, "Update lines inside operations   (var := var OP thing, with its PRE)")
p.box((30, 1535, 1250, 1740), "#FAFAFD", LINE, 2, 14)
hd = ["The operation…", "a set  s <: THING", "a function  f : A +-> B"]
xs = [50, 330, 780]
p.box((40, 1547, 1240, 1581), PURS, None, 0, 8)
for x, h in zip(xs, hd): p.t((x, 1564), h, B(17), PUR, "lm")
rows = [("adds something new", "s := s \\/ {x}   PRE x /: s", "f := f \\/ {x |-> y}   PRE x /: dom(f)"),
        ("removes something", "s := s - {x}   PRE x : s", "f := {x} <<| f   PRE x : dom(f)"),
        ("changes an existing value", "(not used)", "f := f <+ {x |-> y}   PRE x : dom(f)")]
for j, (a, b, c) in enumerate(rows):
    y = 1608 + j * 38
    p.t((xs[0], y), a, R(17), INK, "lm"); code(p, xs[1], y, b, INK if b[0] != "(" else MUT, 16); code(p, xs[2], y, c, INK, 16)
p.t((50, 1722), "<+ only computes a new value: to change the variable, assign it with :=", R(16), MUT, "lm")

watch(p, 30, 1755, 1250, 1915, [
    "<| and <<| return PAIRS.  R[A] returns VALUES (a set).",
    "Image uses square brackets and a set:  f[{x}],  not  f({x}).",
    "<+ replaces ALL of a key's pairs. To add without removing, use  \\/.",
    "R ; S means R first, then S.  The middle type must match.",
], cols=2)

footer(p, 1930, [("dom", M(18), BLU), (" inputs   ", R(17), INK), ("ran", M(18), GRN), (" outputs   ", R(17), INK),
                 ("<| <<|", M(18), BLU), (" filter left   ", R(17), INK), ("|> |>>", M(18), ORG), (" filter right   ", R(17), INK),
                 ("R[A]", M(18), PUR), (" values   ", R(17), INK), ("<+", M(18), PUR), (" replace   ", R(17), INK),
                 ("~", M(18), PUR), (" flip   ", R(17), INK), (";", M(18), PUR), (" chain", R(17), INK)])
print(p.save(sys.argv[1]))
