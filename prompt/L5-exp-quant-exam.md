## Lecture 5 · Logic

### Predicate logic and quantifiers (exam points)

**Key idea:** !(x).(x:S => P) means for ALL x in S, P holds. #(x).(x:S & P) means there EXISTS an x in S with P. Use => with !, & with #. Order of quantifiers matters.

**Symbols / words:** `!  ∀`, `#  ∃`, `=>`, `&`

**Slides:** L5-07, L5-08, L5-11, L5-12, L5-13, L5-15, L5-16

- Predicate logic replaces true/false variables with real statements about data: comparisons `s < t` and membership `s : A`. Example: `x : A & y : B & x+y : A /\ B`. _(source: L5-07)_
- ASCII: existential ∃ is `#`, universal ∀ is `!`. Templates to memorise: `#(xx).(xx:SS & PP)` means "some xx in SS satisfies PP"; `!(xx).(xx:SS => PP)` means "every xx in SS satisfies PP". _(source: L5-11, L5-12)_
- Exam rule of thumb: **! goes with =>**, **# goes with &**. Writing `!(x).(x:S & P)` wrongly claims *everything in the universe* is in S. _(source: L5-12)_
- Examples: "xx is a square" is `#(yy).(yy:NAT & xx = yy*yy)`. "ff is total" is `!(xx).(xx:AA => #(yy).(yy:BB & (xx,yy):ff))`. "ff is injective" is `!(xx,yy).(xx:AA & yy:AA => (xx/=yy => ff(xx)/=ff(yy)))`. _(source: L5-12, L5-13, L5-16)_
- **Order matters.** Take AA = {4,9,10}, BB = {2,3,5}. "For each x there's a y dividing it" `!x.#y` is **true**: you can pick a different y each time (4 by 2, 9 by 3, 10 by 2). "One y divides every x" `#y.!x` is **false**: 2 misses 9, 3 misses 4, 5 misses 4. _(source: L5-15)_
- **Slide check:** Slide check: slide 15 uses AA = {4,6,10} and says `#y.!x` is false, but **2 divides 4, 6 and 10**, so it is actually true. That's why the point above uses {4,9,10}. The slide's English also says "a yy:**AA**" where it means "a yy:**BB**". _(source: L5-15)_
- **Slide check:** Slide check: slide 8's `isOdd(nn) == (nn : NAT & nn mod 2 = 0)` actually tests for **even**. _(source: L5-08)_
- **Check yourself:** Is `!(x).(x:NAT1 => #(y).(y:NAT1 & x<y & y<2*x))` true?
  - **Answer:** **False.** For x = 1 we'd need 1 < y < 2, and no whole number fits. (It holds for every x ≥ 2, e.g. y = x+1.) _(source: T7-01)_
