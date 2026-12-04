"""Sequences cheat sheet. Run: python -I tools/seqcheat.py <out.png>"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cheatlib import *

p = new(2985, "Sequences cheat sheet", "Lecture 7: ordered lists, reading by position, cutting, joining, inserting, a stack, rev and the rest")

def cells(x, y, vals, keep=None, col=GRN, cw=62, ch=50, idx=True, f=None):
    """Sequence cells; keep = set of indexes kept (others greyed and crossed)."""
    f = f or M(20)
    for i, v in enumerate(vals):
        x0 = x + i * (cw + 6); k = keep is None or i in keep
        p.box((x0, y, x0 + cw, y + ch), (GRNS if col == GRN else PURS) if (keep is not None and k) else ("white" if k else "#F1F1F4"),
              (col if keep is not None and k else (INK if k else LINE)), 2, 9)
        p.t((x0 + cw / 2, y + ch / 2), str(v), f, INK if k else LINE)
        if not k: p.d.line((x0 + 8, y + ch - 8, x0 + cw - 8, y + 8), fill=RED, width=3)
        if idx: p.t((x0 + cw / 2, y + ch + 15), str(i + 1), M(14), MUT)
    return x + len(vals) * (cw + 6)

# 1. what a sequence is
section(p, 135, 1, "A sequence is an ordered list   (repeats and order matter)")
card(p, 30, 165, 1250, 455, fill=PANELS[0], edge=None)
code(p, 55, 205, "{1, 2, 2} = {2, 1}", INK, 19); p.t((330, 205), "a set: order and repeats are lost", R(17), MUT, "lm")
code(p, 55, 245, "[1, 2, 2] /= [2, 1]", PUR, 19); p.t((330, 245), "a sequence keeps both", R(17), MUT, "lm")
code(p, 55, 300, "[a, b, c]  =  {1 |-> a, 2 |-> b, 3 |-> c}", INK, 18)
p.t((55, 330), "a sequence IS a function from positions 1..n to values", R(16), MUT, "lm")
for j, (a, b) in enumerate([("seq(S)", "any (can be [])"), ("seq1(S)", "non-empty"), ("iseq(S)", "no repeats"), ("[]", "the empty sequence")]):
    code(p, 55 + (j % 2) * 300, 375 + (j // 2) * 36, a, PUR, 18); p.t((165 + (j % 2) * 300, 375 + (j // 2) * 36), b, R(16), INK, "lm")
p.box((680, 180, 1230, 445), "white", LINE, 2, 14)
p.t((700, 212), "Reading by position", B(19), PUR, "lm")
code(p, 700, 250, "s = [10, 20, 20, 30]", INK, 18)
cells(700, 272, [10, 20, 20, 30], cw=58, ch=44)
for j, (a, b) in enumerate([("s(2) = 20", "first(s) = 10"), ("card(s) = 4", "last(s) = 30")]):
    code(p, 700, 365 + j * 34, a, INK, 17); code(p, 920, 365 + j * 34, b, INK, 17)
p.t((700, 425), "first = s(1),  last = s(card(s))", R(15), MUT, "lm")

# 2. cutting
section(p, 505, 2, "Cutting a sequence      s = [2, 3, 5, 7, 11]")
card(p, 30, 535, 1250, 905, fill="#FAFAFD")
cuts = [("front(s)", "drops the LAST", {0, 1, 2, 3}, "[2, 3, 5, 7]"), ("tail(s)", "drops the FIRST", {1, 2, 3, 4}, "[3, 5, 7, 11]"),
        ("s /|\\ 2", "TAKES the first 2   (points up: take up to n)", {0, 1}, "[2, 3]"),
        ("s \\|/ 2", "DROPS the first 2   (points down: drop past n)", {2, 3, 4}, "[5, 7, 11]")]
for j, (op, what, keep, res) in enumerate(cuts):
    y = 558 + j * 80
    code(p, 55, y + 22, op, PUR, 21); p.t((55, y + 52), what, R(15), MUT, "lm")
    end = cells(450, y, [2, 3, 5, 7, 11], keep=keep, idx=False)
    p.t((end + 20, y + 25), "=", B(20), MUT); code(p, end + 50, y + 25, res, GRN, 20)
p.t((55, 890), "Always  (s /|\\ n) ^ (s \\|/ n) = s.    front, tail, first and last are undefined for  [].", R(16), MUT, "lm")

# 3. adding / joining
section(p, 955, 3, "Adding and joining")
card(p, 30, 985, 1250, 1215, fill="white", edge=LINE)
adds = [("x -> s", "add at the FRONT", "1 -> [2, 3] = [1, 2, 3]"), ("s <- y", "add at the BACK", "[2, 3] <- 4 = [2, 3, 4]"),
        ("s ^ t", "join two sequences", "[1, 3, 5] ^ [2, 4, 5] = [1, 3, 5, 2, 4, 5]")]
for j, (op, what, ex) in enumerate(adds):
    y = 1030 + j * 52
    code(p, 55, y, op, PUR, 21); p.t((200, y), what, R(17), INK, "lm"); code(p, 480, y, ex, INK, 18)
p.box((55, 1170, 1225, 1205), REDS, None, 0, 8)
p.mixed(70, 1188, [("Join with  ", R(17), INK), ("^", M(18), PUR), (", never with  ", R(17), INK), ("\\/", M(18), RED),
                   (":  union mixes the position pairs, so the result is usually not a sequence.", R(17), INK)])

# 4. insert / remove in the middle
section(p, 1265, 4, "Insert or remove in the middle      s = [a, b, c, d]")
card(p, 30, 1295, 1250, 1505, fill="#FAFAFD")
p.t((55, 1330), "Insert x at position 3", B(19), INK, "lm")
code(p, 55, 1368, "((s /|\\ 2) <- x) ^ (s \\|/ 2)   =   ([a, b] <- x) ^ [c, d]   =   [a, b, x, c, d]", PUR, 18)
p.t((55, 1400), "keep what comes before, add x to its back, then join the rest", R(16), MUT, "lm")
p.t((55, 1440), "Remove the item at position 2", B(19), INK, "lm")
code(p, 55, 1475, "(s /|\\ 1) ^ (s \\|/ 2)   =   [a] ^ [c, d]   =   [a, c, d]", PUR, 18)

# 5. stack
section(p, 1555, 5, "A stack in a sequence   (the BACK is the top)")
editor(p, 30, 1585, 640, 1725, [
    [("stack : seq(NAT)       ", "#E6E6F0"), ("stack := []", VAL)],
    [("push(num) = ", "#E6E6F0"), ("PRE ", KW), ("num : NAT", "#E6E6F0")],
    [("  THEN ", KW), ("stack := stack <- num ", "#E6E6F0"), ("END", KW)],
    [("res <-- pop = ", "#E6E6F0"), ("…", CMT)]], size=17, lh=30)
p.t((665, 1610), "Hints for pop", B(19), PUR, "lm")
bullets(p, 665, 1645, ["PRE: the stack is not empty.", "Remove the top with front; return it with last.",
                       "Do both with  ||  so they read the OLD stack."], 560, col=PUR, gap=6)

# 6. more built-ins
section(p, 1785, 6, "More built-ins")
card(p, 30, 1815, 1250, 2225, fill="#FAFAFD")
hx = [60, 270, 640]
p.box((40, 1828, 1240, 1864), PURS, None, 0, 8)
for x, h in zip(hx, ["Operator", "What it gives", "Example"]): p.t((x, 1846), h, B(18), PUR, "lm")
more = [("rev(s)", "the same items, reversed", "rev([1, 2, 3]) = [3, 2, 1]"),
        ("conc(ss)", "join a sequence of sequences", "conc([[1, 2], [3], [4, 5]]) = [1, 2, 3, 4, 5]"),
        ("size(s)", "how many items (same as card)", "size([a, b, b]) = 3"),
        ("dom(s)", "the positions", "dom([a, b, b]) = 1..3"),
        ("ran(s)", "the values, as a SET (repeats lost)", "ran([a, b, b]) = {a, b}"),
        ("s <+ {i |-> x}", "replace the item at position i", "[a, b, c] <+ {2 |-> x} = [a, x, c]"),
        ("perm(S)", "every ordering of S, each item once", "perm({1, 2}) = {[1, 2], [2, 1]}")]
for j, (op, what, ex) in enumerate(more):
    y = 1895 + j * 46
    code(p, hx[0], y, op, PUR, 19); p.t((hx[1], y), what, R(17), INK, "lm"); code(p, hx[2], y, ex, INK, 17)
p.t((60, 2205), "A sequence IS a function, so dom, ran, <+ and ; from relations all work on it.", R(16), MUT, "lm")

# 7. how they are built
section(p, 2275, 7, "How the operators are built   (from the lecture)")
card(p, 30, 2305, 1250, 2745, fill="#FAFAFD")
built = [("x -> s  =  [x] ^ s          s <- y  =  s ^ [y]", "adding is joining a 1-item sequence"),
         ("s  =  first(s) -> tail(s)  =  front(s) <- last(s)", "take apart, then put back together"),
         ("front(s)  =  (dom(s) - {card(s)}) <| s", "keep every position except the last"),
         ("tail(s)  =  (dom(s) <| succ) ; s", "shift: position i reads s(i+1)"),
         ("s /|\ n  =  (1..n) <| s", "keep positions 1 to n"),
         ("s \|/ n  =  %i.(i : 1..card(s)-n | s(i+n))", "tutorial: position i reads s(i+n)"),
         ("seq(S)  =  {f | f : NAT1 +-> S & dom(f) = 1..card(f)}", "a function whose positions are 1..n")]
for j, (c_, note) in enumerate(built):
    y = 2340 + j * 40
    code(p, 55, y, c_, PUR, 17); p.t((760, y), note, R(16), MUT, "lm")
p.box((55, 2620, 1225, 2725), "white", LINE, 2, 12)
p.t((75, 2645), "Filter by VALUE", B(18), INK, "lm")
code(p, 250, 2645, "s = [5, 8, 7, 6]     keep the odd values", INK, 17)
code(p, 75, 2680, "select = [1, 3]", INK, 17); p.t((265, 2680), "the positions of the odd values, in order", R(16), MUT, "lm")
code(p, 75, 2708, "select ; s  =  [5, 7]", GRN, 18); p.t((330, 2708), "compose: each kept position looks up its value", R(16), MUT, "lm")

p.box((30, 2765, 1250, 2855), PANELS[1], None, 0, 18)
p.mixed(50, 2790, [("Watch out:  ", B(18), ORG), ("first / last", M(17), INK), (" are about POSITION;  ", R(17), INK),
                   ("min / max", M(17), INK), (" are about VALUE.  In [3, 1, 2]: first = 3, min = 1.", R(17), INK)])
p.mixed(50, 2825, [("tail", M(17), INK), (" drops the head (first);  ", R(17), INK), ("front", M(17), INK),
                   (" keeps the front, so it drops the last.   Positions start at 1, not 0.", R(17), INK)])

footer(p, 2870, [("front", M(18), PUR), (" no last   ", R(17), INK), ("tail", M(18), PUR), (" no first   ", R(17), INK),
                 ("/|\\ n", M(18), PUR), (" take n   ", R(17), INK), ("\\|/ n", M(18), PUR), (" drop n   ", R(17), INK),
                 ("->", M(18), PUR), (" front   ", R(17), INK), ("<-", M(18), PUR), (" back   ", R(17), INK), ("^", M(18), PUR), (" join", R(17), INK)],
       [("rev", M(18), PUR), (" reverse   ", R(17), INK), ("conc", M(18), PUR), (" join all   ", R(17), INK),
        ("dom", M(18), PUR), (" positions   ", R(17), INK), ("ran", M(18), PUR), (" values   ", R(17), INK),
        ("<+", M(18), PUR), (" replace   ", R(17), INK), ("select ; s", M(18), PUR), (" filter", R(17), INK)])
print(p.save(sys.argv[1]))
