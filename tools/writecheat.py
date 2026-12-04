"""Writing a machine from scratch: memory aids, recipe and a worked example.
Run: python -I tools/writecheat.py <out.png>
Picture tiles (magician (t6, mnemonic), beads, chain, runners, train, clipboard) were made once in Google Flow
and live in tools/write-tiles/; every word, symbol and number is drawn here in code."""
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from cheatlib import *

T = lambda n: load_tile(os.path.join(HERE, "write-tiles", f"t{n}.png"))
_CAT, BEADS, CHAIN, RUNNERS, TRAIN, CLIP, MAGIC = (T(i) for i in range(7))
W_ = "#E6E6F0"

p = new(3195, "Writing a machine from scratch", "Memory tricks for clause order, separators and symbols, then a recipe, a full worked machine and the usual mistakes")

# 1. clause order
section(p, 135, 1, "Clause order:  Magic Spells Can Produce Very Interesting Illusions On Everyone")
card(p, 30, 165, 1250, 488, fill="#FAFAFD")
paste_tile(p, MAGIC, 145, 322, h=228)   # magician: Magic Spells Can Produce …
words = ["Magic", "Spells", "Can", "Produce", "Very", "Interesting", "Illusions", "On", "Everyone"]
fs = 28   # shrink until the sentence fits the card
while sum(p.w(w[0], B(fs + 2)) + p.w(w[1:], R(fs)) + 12 for w in words) > 950: fs -= 1
x = 275
for w in words:
    p.t((x, 215), w[0], B(fs + 2), PUR, "lm"); x += p.w(w[0], B(fs + 2))
    p.t((x, 215), w[1:], R(fs), INK, "lm"); x += p.w(w[1:], R(fs)) + 12
clauses = [("MACHINE", INK), ("SETS", BLU), ("CONSTANTS", BLU), ("PROPERTIES", BLU), ("VARIABLES", GRN),
           ("INVARIANT", GRN), ("INITIALISATION", GRN), ("OPERATIONS", GRN), ("END", INK)]
x = 275; spans = {}
for nm, col in clauses:
    wch = p.w(nm, M(15)) + 18
    p.box((x, 252, x + wch, 288), "white", col, 2, 8)
    p.t((x + 9, 270), nm[0], M(17), PUR, "lm"); p.t((x + 9 + p.w(nm[0], M(17)), 270), nm[1:], M(15), col, "lm")
    spans[nm] = (x, x + wch); x += wch + 7
def brace(a, b, y, text, col):
    x0, x1 = spans[a][0], spans[b][1]
    p.d.line((x0, y, x0, y + 8, x1, y + 8, x1, y), fill=col, width=2)
    p.t(((x0 + x1) / 2, y + 26), text, B(15), col)
brace("SETS", "PROPERTIES", 296, "the FIXED world: never changes", BLU)
brace("VARIABLES", "OPERATIONS", 296, "the STATE: changes as you run it", GRN)
p.t((275, 370), "Name it, then rule it", B(19), PUR, "lm")
p.mixed(275, 402, [("CONSTANTS", M(16), BLU), ("  are named, then  ", R(16), INK), ("PROPERTIES", M(16), BLU), ("  say what they are.   ", R(16), INK),
                   ("VARIABLES", M(16), GRN), ("  are named, then  ", R(16), INK), ("INVARIANT", M(16), GRN), ("  rules them.", R(16), INK)])
p.mixed(275, 434, [("Rules before the start: ", R(16), INK), ("INV", M(16), GRN), ("ariant comes before ", R(16), INK), ("INI", M(16), GRN),
                   ("tialisation, then the moves (", R(16), INK), ("OPERATIONS", M(16), GRN), (").", R(16), INK)])
p.t((275, 462), "Skip a clause you don't need, but keep the order of the rest.", R(16), MUT, "lm")

# 2. separators
section(p, 530, 2, "Separators: what goes BETWEEN the items")
card(p, 30, 560, 1250, 905, fill="#FAFAFD")
seps = [(BEADS, ",", "beads on a string", "a list of NAMES", ["CONSTANTS", "VARIABLES"], "count, members"),
        (CHAIN, "&", "links of a chain", "RULES: every link must hold", ["PROPERTIES", "INVARIANT", "PRE"], "x : NAT & x <= 10"),
        (RUNNERS, "||", "runners starting together", "all at ONCE, old values", ["INITIALISATION", "THEN (updates)"], "x := 0 || S := {}"),
        (TRAIN, ";", "separate carriages", "whole separate THINGS", ["SETS", "OPERATIONS"], "join(m) = … ; leave(m) = …")]
for i, (tile, sym, pic, what, where, ex) in enumerate(seps):
    cx = 180 + i * 307
    tw, th = tile.size
    if tw / th > 2.2: paste_tile(p, tile, cx, 625, w=230)
    else: paste_tile(p, tile, cx, 625, h=95)
    p.box((cx - 34, 688, cx + 34, 738), "white", PUR, 3, 12); code(p, cx, 713, sym, PUR, 30, "mm")
    p.t((cx, 760), pic, R(15), MUT)
    p.t((cx, 786), what, B(16), INK)
    p.t((cx, 814), "  ".join(where), M(14), PUR)
    code(p, cx, 842, ex, INK, 14, "mm")
p.box((55, 865, 1225, 895), REDS, None, 0, 8)
p.mixed(70, 880, [("No separator after the LAST item.   ", B(16), RED), ("The last operation has no  ;  before  END.   ", R(16), INK),
                  ("Say it:  ", R(16), MUT), ("names , rules & start || things ;", M(16), PUR)])

# 3. symbols by shape
section(p, 955, 3, "Symbols: read the shape")
card(p, 30, 985, 1250, 1420, fill="#FAFAFD")
syms = [(":", "is in", "one thing inside a set"),
        ("<:", "is a subset of", "<: is ⊆ lying on its side"),
        ("/:   /=", "not in,  not equal", "a slash crosses it out"),
        (":=", "becomes", "the colon DOES it;  =  only asks"),
        ("|->", "goes to (a pair)", "a |-> b: from a, to b"),
        ("<--", "outputs", "results flow out to the left"),
        ("\\/   /\\", "union,  intersection", "\\/ is a cup: holds all"),
        ("<->", "relation", "arrows both ways: any pairing"),
        ("-->", "total function", "a long solid arrow: EVERY item goes"),
        ("+->", "partial function", "+ : maybe not every item"),
        (">->", "injective", "the > tail: no two share a target"),
        ("-->>", "surjective", "double head: every target is hit"),
        (">->>", "bijective", "tail AND double head: both"),
        ("+->  >+>", "partial, partial injective", "a + anywhere = partial")]
for j, (s_, rd, hook) in enumerate(syms):
    col, row = j // 7, j % 7
    x = 55 + col * 610; y = 1018 + row * 57
    code(p, x, y + 4, s_, PUR, 20)
    p.t((x + 130, y - 6), rd, B(16), INK, "lm"); p.t((x + 130, y + 16), hook, R(15), MUT, "lm")
p.d.line((640, 1000, 640, 1405), fill=LINE, width=2)

# 4. English to B
section(p, 1470, 4, "Turning the requirements into B")
card(p, 30, 1500, 1250, 1935, fill="#FAFAFD")
p.box((40, 1513, 1240, 1549), PURS, None, 0, 8)
p.t((60, 1531), "The requirement says…", B(16), PUR, "lm"); p.t((560, 1531), "You write", B(16), PUR, "lm")
eng = [("a kind of thing: people, books, rooms", "SETS PERSON", "SETS"),
       ("it is open or closed", "SETS STATUS = {open, closed}", "SETS"),
       ("a fixed limit of 50", "max : NAT1 & max = 50", "PROPERTIES"),
       ("a count, an amount", "total : NAT", "INVARIANT"),
       ("the members (a group that changes)", "members <: PERSON", "INVARIANT"),
       ("each student has exactly one tutor", "tutor : STUDENT --> TUTOR", "INVARIANT"),
       ("some students have a locker; no two share one", "locker : STUDENT >+> LOCKER", "INVARIANT"),
       ("never more than the limit", "card(members) <= max", "INVARIANT"),
       ("only when it isn't full", "card(members) < max", "PRE"),
       ("tell me yes or no", "ans <-- isFull = IF … THEN ans := yes ELSE ans := no END", "OPERATIONS")]
for j, (a, b, where) in enumerate(eng):
    y = 1575 + j * 36
    if j % 2: p.box((40, y - 17, 1240, y + 17), "white", None, 0, 6)
    p.t((60, y), a, R(16), INK, "lm"); code(p, 560, y, b, INK, 15)
    p.t((1225, y), where, B(13), BLU if where == "SETS" else GRN if where in ("INVARIANT", "PRE") else PUR, "rm")

# 5. recipe + worked example
section(p, 1995, 5, "The recipe, and a whole machine written with it")
lines = [
    ([("MACHINE ", KW), ("Library", W_)], 1),
    ([("SETS ", KW), ("BOOK; MEMBER; ANSWER = {yes, no}", W_)], 1),
    ([("CONSTANTS ", KW), ("maxLoans", W_)], 2),
    ([("PROPERTIES ", KW), ("maxLoans : NAT1 & maxLoans = 3", W_)], 2),
    ([("VARIABLES ", KW), ("members, loans", W_)], 3),
    ([("INVARIANT ", KW), ("members <: MEMBER &", W_)], 4),
    ([("          loans : BOOK +-> members", W_)], 4),
    ([("INITIALISATION ", KW), ("members := {} || loans := {}", W_)], 5),
    ([("OPERATIONS", KW)], 6),
    ([("  join(mm) =", VAL)], 0),
    ([("    PRE ", KW), ("mm : MEMBER & mm /: members", W_)], 0),
    ([("    THEN ", KW), ("members := members \\/ {mm} ", W_), ("END", KW), (";", "#FFD166")], 0),
    ([("  borrow(bb, mm) =", VAL)], 0),
    ([("    PRE ", KW), ("bb : BOOK & bb /: dom(loans) &", W_)], 0),
    ([("        mm : members &", W_)], 0),
    ([("        card(loans |> {mm}) < maxLoans", W_)], 0),
    ([("    THEN ", KW), ("loans(bb) := mm ", W_), ("END", KW), (";", "#FFD166")], 0),
    ([("  ans <-- isOut(bb) =", VAL)], 0),
    ([("    PRE ", KW), ("bb : BOOK ", W_), ("THEN", KW)], 0),
    ([("      IF ", KW), ("bb : dom(loans) ", W_), ("THEN ", KW), ("ans := yes", W_)], 0),
    ([("      ELSE ", KW), ("ans := no ", W_), ("END", KW)], 0),
    ([("    END", KW), ("              /* no ; : last op */", CMT)], 7),
    ([("END", KW)], 7)]
ey0 = 2025
editor(p, 30, ey0, 640, ey0 + 40 + len(lines) * 26, [l for l, _ in lines], size=15, lh=26)
for k, (_, n) in enumerate(lines):
    if n: p.badge(612, ey0 + 26 + k * 26, n, r=11, fill="#FFD166", outline="#1E1E2E", f=B(13))
paste_tile(p, CLIP, 1170, 2085, h=110)
steps = [("Nouns → SETS", "just a name = deferred;  listed values = enumerated"),
         ("Fixed numbers → CONSTANTS + PROPERTIES", "give each a type AND a value"),
         ("Things that change → VARIABLES", "one name per piece of state"),
         ("INVARIANT: type EVERY variable", "then add the rules (limits, 'never', 'each')"),
         ("INITIALISATION: a valid start", "every variable gets a value, joined with ||"),
         ("Each action (verb) → an OPERATION", "PRE types the inputs + 'only when';  THEN changes;  outputs with <--"),
         ("Check it", "separators, no ; on the last op, END at the bottom")]
y = 2045
for n, (a, b) in enumerate(steps, 1):
    p.badge(682, y + 12, n, r=14, fill="#FFD166", outline=INK, f=B(16))
    p.t((706, y + 1), a, B(17), INK, "lm")
    y = p.wrap(706, y + 22, b, R(15), 380 if n <= 2 else 520, MUT) + 14
p.t((680, y + 8), "Yellow numbers on the left match the steps.", R(15), MUT, "lm")
y += 50
p.box((670, y, 1250, y + 150), GRNS, None, 0, 14)
p.t((690, y + 26), "Then test it in ProB", B(18), GRN, "lm")
bullets(p, 690, y + 58, ["Type check: fix the first error first, the rest often go away.",
                         "Initialise, then run every operation with good and bad inputs.",
                         "Watch the invariant: it must stay true after every step."], 530, col=GRN, gap=4)

# 6. mistakes
yM = ey0 + 40 + len(lines) * 26 + 60
section(p, yM, 6, "The usual mistakes")
card(p, 30, yM + 30, 1250, yM + 340, fill="#FAFAFD")
mist = [("op1 = … ;  op2 = … ;  END", "no ; after the LAST operation"),
        ("THEN  x = x + 1", "THEN  x := x + 1"),
        ("INVARIANT  x : NAT, y : NAT", "INVARIANT  x : NAT & y : NAT"),
        ("INITIALISATION  x := 0 ; y := 0", "INITIALISATION  x := 0 || y := 0"),
        ("add(n) = PRE n > 0 THEN …", "PRE  n : NAT & n > 0"),
        ("x := 1 || x := 2", "each variable once per ||"),
        ("output set in only one IF branch", "give the output a value in EVERY branch"),
        ("a variable with no type or no start", "type it in INVARIANT, set it in INITIALISATION")]
for j, (bad, good) in enumerate(mist):
    col, row = j % 2, j // 2
    x = 55 + col * 605; y = yM + 68 + row * 70
    p.mark(x + 10, y, False, 20)
    if bad.startswith(("output", "a variable")): p.t((x + 32, y), bad, R(16), RED, "lm")
    else: code(p, x + 32, y, bad, RED, 15)
    p.mark(x + 10, y + 28, True, 20)
    if good.startswith(("THEN", "INV", "INIT", "PRE")): code(p, x + 32, y + 28, good, GRN, 15)
    else: p.t((x + 32, y + 28), good, R(16), GRN, "lm")

footer(p, yM + 360, [("Magic Spells Can Produce Very Interesting Illusions On Everyone", B(18), PUR), ("   = the clause order, M to E", R(15), MUT)],
       [("names ", R(18), INK), (",", M(20), PUR), ("   rules ", R(18), INK), ("&", M(20), PUR), ("   start ", R(18), INK), ("||", M(20), PUR),
        ("   things ", R(18), INK), (";", M(20), PUR), ("   :=  does,  =  asks", R(18), INK)])
print(p.save(sys.argv[1]), yM + 360 + 95)
