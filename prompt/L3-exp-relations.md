## Lecture 3 · Relations

### Relations: sets of pairs

**Key idea:** A relation between X and Y is just a set of pairs x |-> y. Its type is X <-> Y. dom = the left values actually used, ran = the right values actually used.

*Picture:* People on one side, colours on the other. A relation is the set of links between them, and someone can have several links or none.

**Symbols / words:** `<->`, `|->`, `dom`, `ran`, `source`, `target`

**Slides:** L3-02, L3-03, L3-04, L3-05, L3-06, L3-07, N3-01

- A relation links things from one set to things in another, like "who likes which colour". A person can like several colours, one, or none. It is just a **list of links**. `[Simple/Lecture]` _(source: L3-02)_
  - *Figure:* People Alice, Bob, Carl, Diane linked to Colours Black, Green, Blue, Red. Alice likes two colours, Bob one, Carl none, Diane one; Red is liked by nobody. — Each person can have any number of links (two, one or none), and so can each colour.
- Each link is a maplet (an ordered pair) written `Alice |-> Green`. A relation is a **set of such pairs**. Its type is written `People <-> Colours`. `[Simple/Lecture/Exam]` _(source: L3-03)_
  - *Figure:* The maplet Alice |-> Green with Alice from People on the left and Green from Colours on the right. The whole relation Favourites is a set of such pairs, of type People <-> Colours. — |-> builds one ordered pair; a relation is a set of them, with type People <-> Colours.
- Three ways to say the same thing: a set of pairs (x,y) with x ∈ X, y ∈ Y; a subset of `X*Y`; an element of `POW(X*Y)`. `[Lecture/Exam]` _(source: L3-03)_
  - *Figure:* The relation R = {1 |-> a, 2 |-> b, 3 |-> b} three ways: as a list of pairs, as three ticked cells of the 3 × 2 grid X*Y, and as one of the 64 elements of POW(X*Y). — R : X <-> Y, R <: X*Y and R : POW(X*Y) all say the same thing.
- ProB also accepts `(Alice, green)` for a pair, but **Atelier B does not**. Use `|->` to be safe. `[Simple/Lecture/Exam]` _(source: L3-03)_
  - *Figure:* Table: (Alice, green) is accepted by ProB but rejected by Atelier B; Alice |-> green is accepted by both. — Use |-> in every machine: it works in both ProB and Atelier B.
- Four sets go with every relation. The **source** (People) and **target** (Colours) are the whole types. The domain `dom` and range `ran` are only the values that **actually appear** in pairs. `[Simple/Lecture/Exam]` _(source: L3-05, L3-07)_
  - *Figure:* Source People contains dom(Favourites) = {Alice, Bob, Diane}, with Carl outside it. Target Colours contains ran(Favourites) = {Black, Green, Blue}, with Red outside it. — Source and target are the whole types; dom and ran are only the values that actually appear in pairs.
- For `Favourites = {Alice|->Black, Alice|->Green, Bob|->Green, Diane|->Blue}`: `dom(Favourites) = {Alice, Bob, Diane}` (Carl likes nothing), `ran(Favourites) = {Black, Green, Blue}`. `[Simple/Lecture/Exam]` _(source: L3-05)_
  - *Figure:* Arrow diagram from People to Colours with dom {Alice, Bob, Diane} and ran {Black, Green, Blue} bracketed; Carl, White and Red greyed out. — dom and ran are only the values that actually appear in pairs.
- **Slide check:** Slide check: slide 5 prints `dom(Favourites) = {Alice, Bob, Ellen}`. Ellen isn't in the relation; it should be Diane. `[Simple/Lecture/Exam]` _(source: L3-05)_
- A relation can be **within one set**, e.g. `parent : Person <-> Person`. The inverse flips every pair: from `speaks : COUNTRY <-> LANGUAGE` we get `spoken_in : LANGUAGE <-> COUNTRY`. `[Lecture/Exam]` _(source: L3-02, L3-06)_
  - *Figure:* Left, speaks: France to French, Canada to English and French, Spain to Spanish. Right, spoken_in: the same four arrows reversed. — The inverse flips every pair: spoken_in = speaks~.
- **Check yourself `[Simple/Lecture/Exam]`:** R = {1|->a, 1|->b, 3|->a} with source {1,2,3}. What are dom(R) and ran(R)?
  - **Answer:** `dom(R) = {1,3}` (2 is never used) and `ran(R) = {a,b}`. _(source: L3-05)_
