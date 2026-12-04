"""B machine cheat sheet. Run: python -I tools/machinecheat.py <out.png>"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cheatlib import *

p = new(1960, "B machine cheat sheet", "Lectures 1–2: the clauses, kinds of sets, valid states, writing operations")

# 1. clauses
section(p, 135, 1, "The clauses, in order   (orange = what goes between items)")
cl = [("SETS", "new types", ";", "COLOUR = {red, green};  STUDENT"),
      ("CONSTANTS", "fixed values", ",", "maxSize, TechLead"),
      ("PROPERTIES", "rules about the constants", "&", "maxSize : NAT1 & maxSize <= 50"),
      ("VARIABLES", "the state", ",", "spend, budget"),
      ("INVARIANT", "types + rules the state must ALWAYS meet", "&", "spend : NAT & spend <= budget"),
      ("INITIALISATION", "starting values", "||", "spend := 0 || budget := 1000"),
      ("OPERATIONS", "what you can do", ";", "pay(amount) = … ;  reset = …")]
for j, (name, what, sep, ex) in enumerate(cl):
    y0 = 165 + j * 62
    p.box((30, y0, 1250, y0 + 54), "white" if j % 2 else "#FAFAFD", LINE, 2, 12)
    code(p, 50, y0 + 27, name, PUR, 21); p.t((260, y0 + 27), what, R(17), INK, "lm")
    p.chip(700, y0 + 27, sep, M(20), ORG, ORGS, ORG, h=34, pad=12)
    code(p, 760, y0 + 27, ex, MUT, 16)

# 2. kinds of sets
section(p, 670, 2, "Kinds of sets")
kinds = [("Built-in", BLU, ["INTEGER   NAT   NAT1"], "ready-made number sets"),
         ("Enumerated", GRN, ["ANSWER = {yes, no}"], "you list every value; they are all DIFFERENT"),
         ("Deferred", ORG, ["SETS Members"], "just a name; contents decided later. Constants in it CAN be equal unless you add  /="),
         ("Derived", PUR, ["Board = 1..8 * 1..8"], "built from other sets in CONSTANTS / PROPERTIES")]
for i, (nm, col, ex, txt) in enumerate(kinds):
    x0 = 30 + i * 307
    card(p, x0, 700, x0 + 296, 900, nm, col, ty=730)
    code(p, x0 + 148, 775, ex[0], INK, 17, "mm")
    p.wrap(x0 + 148, 815, txt, R(16), 266, INK, center=True)

# 3. valid states
section(p, 950, 3, "Valid states   (why the invariant matters)")
card(p, 30, 980, 1250, 1330, fill="#FAFAFD")
cx, cy = 260, 1155
p.d.ellipse((cx - 200, cy - 160, cx + 200, cy + 160), fill=REDS, outline=RED, width=3)
p.d.ellipse((cx - 140, cy - 110, cx + 140, cy + 110), fill=GRNS, outline=GRN, width=3)
p.d.ellipse((cx - 55, cy - 40, cx + 55, cy + 40), fill=BLUS, outline=BLU, width=3)
p.t((cx, cy - 135), "invalid", B(16), RED); p.t((cx, cy + 135), "breaks the invariant", B(14), RED)
p.t((cx, cy - 75), "valid", B(16), GRN); p.t((cx, cy), "initial", B(16), BLU)
p.arrow((cx + 45, cy + 30), (cx + 110, cy + 60), GRN, 3, 12)
p.arrow((cx - 30, cy + 45), (cx - 168, cy + 45), RED, 3, 12, dash=True)
p.t((cx + 45, cy + 72), "good op", B(14), GRN); p.t((cx - 172, cy + 12), "bad op", B(14), RED)
tx = 520
p.t((tx, 1020), "Always valid if:", B(20), INK, "lm")
p.mixed(tx, 1060, [("1  ", B(19), PUR), ("INITIALISATION", M(18), INK), ("  lands in a valid state, and", R(18), INK)])
p.mixed(tx, 1095, [("2  ", B(19), PUR), ("every operation keeps it valid", R(18), INK), ("  (green → green)", R(17), MUT)])
p.t((tx, 1150), "Example: a stack with a maximum size", B(18), INK, "lm")
code(p, tx, 1185, "INVARIANT  0 <= size & size <= maxSize", PUR, 17)
p.mixed(tx, 1222, [("push", M(17), INK), ("  only when not full   ", R(17), INK), ("pop", M(17), INK), ("  only when not empty", R(17), INK)])
p.t((tx, 1257), "Those 'only when' conditions become the operations' PRE.", R(17), INK, "lm")
p.t((tx, 1300), "Every variable needs a TYPE in the INVARIANT:  x : NAT,  S <: PEOPLE,  r : A <-> B", R(16), MUT, "lm")

# 4. operations
section(p, 1380, 4, "Writing an operation")
editor(p, 30, 1410, 640, 1615, [
    [("out ", VAL), ("<-- ", KW), ("name", "#E6E6F0"), ("(in) =", "#E6E6F0")],
    [("  PRE  ", KW), ("in : TYPE & condition", "#E6E6F0")],
    [("  THEN ", KW), ("state := …  ||  out := …", "#E6E6F0")],
    [("  END", KW)],
    [("", "#E6E6F0")],
    [("No inputs?  drop the brackets:  ", CMT), ("total <-- count = …", VAL)],
    [("No outputs? drop  ", CMT), ("out <--", VAL)]], size=17, lh=27)
labs = [("outputs", "before <--; give each a value with :=", VAL), ("PRE", "when it may be called (inputs typed here)", PUR),
        ("THEN", "what changes; anything not assigned stays the same", GRN)]
for j, (a, b, col) in enumerate(labs):
    y = 1440 + j * 58
    p.t((665, y), a, B(19), PUR if col != GRN else GRN, "lm"); p.t((665, y + 25), b, R(16), INK, "lm")
bb = [("x, y := y, 0", "several at once"), ("S1 || S2", "in parallel: both read the OLD values"),
      ("IF c THEN … ELSIF … ELSE … END", "first true branch runs"), ("SKIP", "do nothing"), ("BEGIN … END", "a block (no PRE)")]
p.box((30, 1630, 1250, 1810), "#FAFAFD", LINE, 2, 14)
p.t((50, 1655), "Building blocks", B(19), PUR, "lm")
for j, (a, b) in enumerate(bb):
    col = j % 2; row = j // 2
    x = 50 + col * 610; y = 1695 + row * 38
    code(p, x, y, a, INK, 17); p.t((x + p.w(a, M(17)) + 16, y), b, R(16), MUT, "lm")
p.box((660, 1758, 1235, 1800), REDS, RED, 2, 10)
p.mixed(675, 1779, [("PRE fails", B(16), RED), (": can't be called.   ", R(16), INK), ("IF", B(16), GRN), (": runs and reports an error.", R(16), INK)])

footer(p, 1830, [("SETS ; ", M(18), PUR), ("CONSTANTS , ", M(18), PUR), ("PROPERTIES & ", M(18), PUR), ("VARIABLES , ", M(18), PUR),
                 ("INVARIANT & ", M(18), PUR), ("INITIALISATION || ", M(18), PUR), ("OPERATIONS ;", M(18), PUR)],
       [("Start valid + every operation stays valid  =  always valid", R(18), INK)])
print(p.save(sys.argv[1]))
