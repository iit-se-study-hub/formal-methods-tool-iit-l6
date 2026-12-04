## Lecture 3 · Relations

### Relations: sets of pairs (exam points)

**Key idea:** A relation between X and Y is just a set of pairs x |-> y. Its type is X <-> Y. dom = the left values actually used, ran = the right values actually used.

**Symbols / words:** `<->`, `|->`, `dom`, `ran`, `source`, `target`

**Slides:** L3-02, L3-03, L3-04, L3-05, L3-06, L3-07, N3-01

- Each link is a maplet (an ordered pair) written `Alice |-> Green`. A relation is a **set of such pairs**. Its type is written `People <-> Colours`. _(source: L3-03)_
- Three ways to say the same thing: a set of pairs (x,y) with x ∈ X, y ∈ Y; a subset of `X*Y`; an element of `POW(X*Y)`. _(source: L3-03)_
- ProB also accepts `(Alice, green)` for a pair, but **Atelier B does not**. Use `|->` to be safe. _(source: L3-03)_
- Four sets go with every relation. The **source** (People) and **target** (Colours) are the whole types. The domain `dom` and range `ran` are only the values that **actually appear** in pairs. _(source: L3-05, L3-07)_
- For `Favourites = {Alice|->Black, Alice|->Green, Bob|->Green, Diane|->Blue}`: `dom(Favourites) = {Alice, Bob, Diane}` (Carl likes nothing), `ran(Favourites) = {Black, Green, Blue}`. _(source: L3-05)_
- **Slide check:** Slide check: slide 5 prints `dom(Favourites) = {Alice, Bob, Ellen}`. Ellen isn't in the relation; it should be Diane. _(source: L3-05)_
- A relation can be **within one set**, e.g. `parent : Person <-> Person`. The inverse flips every pair: from `speaks : COUNTRY <-> LANGUAGE` we get `spoken_in : LANGUAGE <-> COUNTRY`. _(source: L3-02, L3-06)_
- **Check yourself:** R = {1|->a, 1|->b, 3|->a} with source {1,2,3}. What are dom(R) and ran(R)?
  - **Answer:** `dom(R) = {1,3}` (2 is never used) and `ran(R) = {a,b}`. _(source: L3-05)_
