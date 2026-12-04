"""Structuring cheat sheet (Lecture 8). Run: python -I tools/structcheat.py <out.png>
Picture tiles (door, key, lock, vault, baby, rings, ledger, eye) were made once in Google Flow (gflow, nano21)
and live in tools/struct-tiles/; every word, symbol and arrow is drawn here in code."""
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from cheatlib import *

T = lambda n: load_tile(os.path.join(HERE, "struct-tiles", f"t{n}.png"))
DOOR, KEY, LOCK, VAULT, BABY, RINGS, BOOK, EYE = (T(i) for i in range(8))

p = new(3010, "Structuring cheat sheet", "Lecture 8: one spec from several machines: INCLUDES, PROMOTES, EXTENDS, SEES, USES")

# 1. two kinds of link
section(p, 135, 1, "Two kinds of link      (always read it as  M2 … M1)")
card(p, 30, 165, 635, 405, "M2 takes CONTROL of M1", PUR, fill=PURS, edge=None, ty=200)
code(p, 332, 240, "INCLUDES    PROMOTES    EXTENDS", PUR, 19, "mm")
bullets(p, 55, 280, ["M2 changes M1's state, but only by CALLING M1's own operations.",
                     "M2's invariant may talk about M1's variables.",
                     "A machine can be included by AT MOST ONE machine."], 545, col=PUR, gap=8)
card(p, 645, 165, 1250, 405, "M2 only READS M1", BLU, fill=BLUS, edge=None, ty=200)
code(p, 900, 240, "SEES    USES", BLU, 19, "mm")
paste_tile(p, EYE, 1165, 238, w=110)
bullets(p, 670, 280, ["Reads M1's sets, constants and variables.",
                      "May call only M1's ENQUIRY operations (ones that change nothing).",
                      "Many machines may SEE or USE the same M1."], 545, col=BLU, gap=8)

# 2. which operations M2 shows
section(p, 470, 2, "Which of M1's operations become M2's operations")
card(p, 30, 500, 1250, 852, fill="#FAFAFD")
cols = [("M2 INCLUDES M1", set(), "none: M2 uses them inside its own ops"),
        ("M2 INCLUDES M1\nPROMOTES Op1, Op2", {1, 2}, "only the ones you list"),
        ("M2 EXTENDS M1", {1, 2, 3, 4}, "all of them (EXTENDS = include + promote all)")]
for i, (hdr, vis, note) in enumerate(cols):
    cx = 235 + i * 405
    for k, ln in enumerate(hdr.split("\n")):
        code(p, cx, 535 + k * 26, ln, PUR, 19, "mm")
    # M2's menu (interface)
    p.box((cx - 185, 585, cx + 185, 640), "white", PUR, 2, 12)
    p.t((cx - 172, 598), "M2's menu", B(14), PUR, "lm")
    shown = [f"Op{n}" for n in sorted(vis)]
    if shown:
        x = cx - 172 + 82
        for s in shown:
            wch = p.w(s, M(15)) + 18
            p.chip(x + wch / 2, 618, s, M(15), GRN, GRNS, GRN, h=28, pad=9); x += wch + 6
    else:
        p.t((cx + 30, 618), "none of M1's", R(15), MUT)
    # M1 inside
    p.box((cx - 185, 690, cx + 185, 775), GREYS, LINE, 2, 12)
    p.t((cx - 172, 704), "M1", B(15), INK, "lm")
    for n in range(1, 5):
        x = cx - 132 + (n - 1) * 88
        up = n in vis
        p.chip(x, 745, f"Op{n}", M(16), GRN if up else MUT, GRNS if up else "white", GRN if up else LINE, h=32, pad=10)
        if up: p.arrow((x, 727), (x, 645 if False else 642), GRN, 2, 9)
    p.t((cx, 798), note, R(16), INK)
p.t((640, 828), "A promoted operation is now M2's, so it must keep M2's INVARIANT true as well.", R(16), MUT)

# 3. access table
section(p, 890, 3, "What M2 may do with M1")
card(p, 30, 920, 1250, 1248, fill="#FAFAFD")
xs = [55, 230, 455, 655, 885, 1080]
hd = ["Clause", "Change M1's state", "Call M1's ops", "M1's vars in M2's INVARIANT", "M1's ops on M2's menu", "How many M2s"]
p.box((40, 933, 1240, 975), PURS, None, 0, 8)
for x, h in zip(xs, hd): p.t((x, 954), h, B(15), PUR, "lm")
Y, N = True, False
rows = [("INCLUDES", PUR, (Y, "via its ops"), (Y, "all"), (Y, ""), (N, "none"), "only 1"),
        ("PROMOTES", PUR, (Y, "via its ops"), (Y, "all"), (Y, ""), (Y, "the listed ones"), "(with INCLUDES)"),
        ("EXTENDS", PUR, (Y, "via its ops"), (Y, "all"), (Y, ""), (Y, "all"), "only 1"),
        ("USES", BLU, (N, ""), (Y, "enquiry only"), (Y, ""), (N, "none"), "many"),
        ("SEES", BLU, (N, ""), (Y, "enquiry only"), (N, "the only difference"), (N, "none"), "many")]
for j, (nm, col, *cells, who) in enumerate(rows):
    y = 1000 + j * 44
    if j % 2: p.box((40, y - 21, 1240, y + 21), "white", None, 0, 6)
    code(p, xs[0], y, nm, col, 19)
    for k, (ok, txt) in enumerate(cells):
        x = xs[k + 1]
        p.mark(x + 10, y, ok, 22)
        if txt: p.t((x + 32, y), txt, R(15), INK if ok else MUT, "lm")
    p.t((xs[5], y), who, R(16), INK, "lm")
p.box((55, 1213 - 18, 1225, 1213 + 18), BLUS, None, 0, 8)
p.mixed(70, 1213, [("SEES vs USES:  ", B(16), BLU), ("only USES may put M1's variables in M2's INVARIANT. ", R(16), INK),
                   ("SEES may read them in INITIALISATION and operations only.", R(16), INK)])

# 4. calling an included operation
section(p, 1290, 4, "Calling an included operation")
editor(p, 30, 1320, 635, 1580, [
    [("opendoor(dd1) =                ", "#E6E6F0"), ("/* Locks */", CMT)],
    [("  PRE ", KW), ("dd1 : DOOR & lock_status(dd1) = unlocked", "#E6E6F0")],
    [("  THEN ", KW), ("opening(dd1)   ", VAL), ("/* Doors op */", CMT)],
    [("  END", KW)],
    [("", "#E6E6F0")],
    [("opening(dd0) = ", "#E6E6F0"), ("PRE ", KW), ("dd0 : DOOR ", "#E6E6F0"), ("THEN", KW)],
    [("  door_position(dd0) := open ", "#E6E6F0"), ("END", KW)],
    [("M1_var := M2_var + 10    ", "#FF8A80"), ("/* ILLEGAL in M2 */", "#FF8A80")]], size=16, lh=29)
p.t((660, 1340), "Call, don't assign", B(19), PUR, "lm")
bullets(p, 660, 1375, ["The actual value replaces the formal one:  dd1  goes in for  dd0.",
                       "The caller must make the called PRE true:  dd1 : DOOR.",
                       "M2 may never write  M1_var := …  itself. Change M1 only through M1's operations.",
                       "A promoted op that could break M2's invariant? Don't promote it. Wrap it in an M2 op whose IF checks the invariant first."],
        550, col=PUR, gap=6)

# 5. Safes example
section(p, 1630, 5, "Example 1: the bank Safes   (4 machines, INCLUDES + PROMOTES)")
card(p, 30, 1660, 1250, 2185, fill="#FAFAFD")

def node(xl, cy, tile, name, var, ops, promoted=()):
    """Picture on the left, then a box sized to its text. Returns the box (x0, y0, x1, y1)."""
    tw, th = tile.size
    if th / tw > 78 / 76: paste_tile(p, tile, xl + 38, cy, h=78)
    else: paste_tile(p, tile, xl + 38, cy, w=76)
    f = M(13)
    opw = sum(p.w(o, f) for o in ops) + 12 * (len(ops) - 1)
    bw = max(p.w(var, f), opw, p.w(name, M(20))) + 26
    x0 = xl + 88; box = (x0, cy - 46, x0 + bw, cy + 52)
    p.box(box, "white", LINE, 2, 12)
    code(p, x0 + 13, cy - 25, name, PUR, 20)
    code(p, x0 + 13, cy + 3, var, INK, 13)
    x = x0 + 13
    for o in ops:
        p.t((x, cy + 31), o, f, GRN if o in promoted else MUT, "lm"); x += p.w(o, f) + 12
    return box

def link(a, b, label, col=PUR, side="r", dy=0):
    """Arrow from the bottom of box a down to the top of box b, labelled beside its middle."""
    bx = (b[0] + b[2]) / 2
    sx = min(max(bx, a[0] + 30), a[2] - 30)
    s_, e_ = (sx, a[3]), (bx, b[1] - 2)
    p.arrow(s_, e_, col, 3, 12)
    mx, my = (s_[0] + e_[0]) / 2, (s_[1] + e_[1]) / 2
    p.t((mx + (12 if side == "r" else -12), my + dy), label, B(13), col, "lm" if side == "r" else "rm")

sf = node(190, 1745, VAULT, "Safes", "unlocks : KEY >->> DOOR", ["insert", "extract", "unlock", "quicklock"])
ky = node(40, 1945, KEY, "Keys", "keys_in <: KEY", ["insertkey", "removekey"])
lk = node(370, 1945, LOCK, "Locks", "lock_status : DOOR --> STATUS", ["opendoor", "unlockdoor", "lockdoor"], promoted=("opendoor", "lockdoor"))
dr = node(370, 2110, DOOR, "Doors", "door_position : DOOR --> POSITION", ["opening", "closedoor"], promoted=("closedoor",))
link(sf, ky, "INCLUDES", side="l"); link(sf, lk, "INCLUDES"); link(lk, dr, "INCLUDES")
p.t((55, 2165), "green = promoted up to Safes' menu", R(15), GRN, "lm")

x0 = 790
p.t((x0, 1695), "Safes' menu", B(18), PUR, "lm")
p.mixed(x0, 1727, [("own: ", R(16), MUT), ("insert  extract  unlock  quicklock", M(15), INK)])
p.mixed(x0, 1755, [("promoted: ", R(16), MUT), ("opendoor  lockdoor  closedoor", M(15), GRN)])
p.wrap(x0, 1785, "closedoor comes from Doors: Locks promotes it, then Safes promotes it again.", R(15), 440, MUT)
p.t((x0, 1850), "The invariants, in English", B(18), PUR, "lm")
code(p, x0, 1885, "door_position~[{open}] <: lock_status~[{unlocked}]", INK, 13)
p.t((x0, 1910), "Locks: an open door must be unlocked.", R(16), INK, "lm")
code(p, x0, 1950, "lock_status~[{unlocked}] <: unlocks[keys_in]", INK, 13)
p.t((x0, 1975), "Safes: an unlocked door has its key in it.", R(16), INK, "lm")
p.t((x0, 2025), "Calls inside Safes", B(18), PUR, "lm")
code(p, x0, 2058, "insert(kk,dd)  calls  insertkey(kk)", INK, 14)
code(p, x0, 2086, "unlock(dd)     calls  unlockdoor(dd)", INK, 14)
code(p, x0, 2114, "quicklock(dd) = lockdoor(dd) ||", INK, 14)
code(p, x0, 2140, "                removekey(unlocks~(dd))", INK, 14)

# 6. Registrar example
section(p, 2235, 6, "Example 2: the Registrar   (3 machines, EXTENDS + INCLUDES + USES)")
card(p, 30, 2265, 1250, 2700, fill="#FAFAFD")
rg = node(190, 2350, BOOK, "Registrar", "dies(pp)", ["(its own op)"])
mr = node(40, 2550, RINGS, "Marriage", "marriage : male >+> female", ["wedding", "part", "partner"], promoted=("wedding", "part", "partner"))
lf = node(430, 2550, BABY, "Life", "male, female <: PERSON", ["born", "die"], promoted=("born",))
link(rg, mr, "EXTENDS", side="l"); link(rg, lf, "INCLUDES", dy=-22)
p.arrow((mr[2] + 6, 2550), (lf[0] - 84, 2550), BLU, 3, 12, dash=True); p.t(((mr[2] + lf[0] - 78) / 2, 2522), "USES", B(13), BLU)
p.t((55, 2640), "green = on Registrar's menu      dashed = read only", R(15), MUT, "lm")

p.t((x0, 2300), "Registrar's menu", B(18), PUR, "lm")
p.mixed(x0, 2332, [("EXTENDS Marriage: ", R(16), MUT), ("wedding  part  partner", M(15), GRN)])
p.mixed(x0, 2360, [("INCLUDES Life + PROMOTES: ", R(16), MUT), ("born", M(15), GRN), ("   (not die)", R(16), MUT)])
p.mixed(x0, 2388, [("own: ", R(16), MUT), ("dies", M(15), INK)])
p.t((x0, 2440), "Why each link", B(18), PUR, "lm")
p.wrap(x0, 2475, "Marriage USES Life: its invariant needs Life's male and female, but it must not change them.", R(16), 440, INK)
p.wrap(x0, 2540, "Registrar's dies(pp) calls Life's die(pp) || Marriage's part(…), so a death also ends the marriage.", R(16), 440, INK)
code(p, x0, 2620, "male /\\ female = {}", INK, 15); p.t((x0 + 200, 2620), "Life: nobody is both", R(15), MUT, "lm")
code(p, x0, 2650, "male >+> female", INK, 15); p.t((x0 + 200, 2650), "one partner at a time", R(15), MUT, "lm")

# watch out + footer
p.box((30, 2735, 1250, 2845), PANELS[1], None, 0, 18)
p.mixed(50, 2760, [("Watch out:  ", B(18), ORG), ("Never assign to M1's variables from M2: call M1's operation.   ", R(17), INK),
                   ("One machine, one includer.", R(17), INK)])
p.mixed(50, 2792, [("INCLUDES hides M1's ops; EXTENDS shows them all; PROMOTES picks.   ", R(17), INK),
                   ("SEES vs USES = the invariant link.", R(17), INK)])
p.mixed(50, 2824, [("The including machine must make an included op's PRE true before calling it.", R(17), INK)])

footer(p, 2865, [("INCLUDES", M(17), PUR), (" control, ops hidden   ", R(17), INK), ("PROMOTES", M(17), PUR), (" show some   ", R(17), INK),
                 ("EXTENDS", M(17), PUR), (" show all", R(17), INK)],
       [("USES", M(17), BLU), (" read + invariant link   ", R(17), INK), ("SEES", M(17), BLU), (" read only   ", R(17), INK),
        ("M1_var := …", M(17), RED), (" never from M2", R(17), INK)])
print(p.save(sys.argv[1]))
