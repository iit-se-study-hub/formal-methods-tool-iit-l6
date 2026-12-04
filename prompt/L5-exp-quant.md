## Lecture 5 · Logic

### Predicate logic and quantifiers

**Key idea:** !(x).(x:S => P) means for ALL x in S, P holds. #(x).(x:S & P) means there EXISTS an x in S with P. Use => with !, & with #. Order of quantifiers matters.

*Picture:* 'Every desk has a pencil' is a for-all (∀) statement. 'There is a key' is a there-exists (∃) statement.

**Symbols / words:** `!  ∀`, `#  ∃`, `=>`, `&`

**Slides:** L5-07, L5-08, L5-11, L5-12, L5-13, L5-15, L5-16

- "**Every** student has a pencil" and "**There is** a student with a key" are the two kinds of quantifier. **For all** (∀) and **there exists** (∃). `[Simple/Lecture]` _(source: L5-11)_
  - *Figure:* Left, for all: five students, each holding a pencil, with a tick under each. Right, there exists: five students, only the middle one holds a key. — for all (!) needs every student to have a pencil; there exists (#) needs just one with a key.
- Predicate logic replaces true/false variables with real statements about data: comparisons `s < t` and membership `s : A`. Example: `x : A & y : B & x+y : A /\ B`. `[Simple/Lecture/Exam]` _(source: L5-07)_
  - *Figure:* Propositional P & Q versus predicate tests s < t and s : A. Example x : A & y : B & x+y : A /\ B with A = {1,2,3,4}, B = {2,3,4,5}: x = 1, y = 2 gives T; x = 3, y = 4 gives F because 7 is not in A /\ B. — Each part is now a real test on the data. With A /\ B = {2,3,4}: x = 1, y = 2 makes it true; x = 3, y = 4 fails because 7 isn't in A /\ B.
- ASCII: existential ∃ is `#`, universal ∀ is `!`. Templates to memorise: `#(xx).(xx:SS & PP)` means "some xx in SS satisfies PP"; `!(xx).(xx:SS => PP)` means "every xx in SS satisfies PP". `[Simple/Lecture/Exam]` _(source: L5-11, L5-12)_
  - *Figure:* Two cards. # (exists): #(xx).(xx:SS & PP), some xx in SS satisfies PP, one green dot in the set is enough. ! (for all): !(xx).(xx:SS => PP), every xx in SS satisfies PP, every dot must be green. — # needs one green dot (one xx in SS where PP holds); ! needs every dot green.
- Exam rule of thumb: **! goes with =>**, **# goes with &**. Writing `!(x).(x:S & P)` wrongly claims *everything in the universe* is in S. `[Exam]` _(source: L5-12)_
  - *Figure:* Four cards: !(x).(x:S => P) correct, things outside S are skipped; !(x).(x:S & P) wrong, claims the whole universe is in S; #(x).(x:S & P) correct, finds a real member of S; #(x).(x:S => P) wrong, true just by picking anything outside S. — Swap the pairs and the meaning breaks: ! with & claims everything is in S, # with => is true for free.
- Examples: "xx is a square" is `#(yy).(yy:NAT & xx = yy*yy)`. "ff is total" is `!(xx).(xx:AA => #(yy).(yy:BB & (xx,yy):ff))`. "ff is injective" is `!(xx,yy).(xx:AA & yy:AA => (xx/=yy => ff(xx)/=ff(yy)))`. `[Lecture/Exam]` _(source: L5-12, L5-13, L5-16)_
  - *Figure:* Three worked examples with a plain reading and a true and false case each: xx is a square (xx = 9 works with yy = 3, xx = 8 has no yy); ff is total (every input has an arrow); ff is injective (1→a, 2→b passes, 1→a, 2→a fails). — Read from the outside in: the quantifier, then the type test, then the property, and try a quick yes and no case.
- **Order matters.** Take AA = {4,9,10}, BB = {2,3,5}. "For each x there's a y dividing it" `!x.#y` is **true**: you can pick a different y each time (4 by 2, 9 by 3, 10 by 2). "One y divides every x" `#y.!x` is **false**: 2 misses 9, 3 misses 4, 5 misses 4. `[Simple/Lecture/Exam]` _(source: L5-15)_
  - *Figure:* Left: 4, 9, 10 each with its own divisor 2, 3, 2. Right: a grid of y = 2, 3, 5 against 4, 9, 10 where no row is all ticks. — !x.#y is true (a different y each time); #y.!x is false (no single y works).
- **Slide check:** Slide check: slide 15 uses AA = {4,6,10} and says `#y.!x` is false, but **2 divides 4, 6 and 10**, so it is actually true. That's why the point above uses {4,9,10}. The slide's English also says "a yy:**AA**" where it means "a yy:**BB**". `[Simple/Lecture/Exam]` _(source: L5-15)_
- **Slide check:** Slide check: slide 8's `isOdd(nn) == (nn : NAT & nn mod 2 = 0)` actually tests for **even**. `[Lecture/Exam]` _(source: L5-08)_
- **Check yourself `[Simple/Lecture/Exam]`:** Is `!(x).(x:NAT1 => #(y).(y:NAT1 & x<y & y<2*x))` true?
  - **Answer:** **False.** For x = 1 we'd need 1 < y < 2, and no whole number fits. (It holds for every x ≥ 2, e.g. y = x+1.) _(source: T7-01)_
