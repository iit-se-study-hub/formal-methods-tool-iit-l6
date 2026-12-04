## Lecture 3 · Relations

### Relational algebra: identity, composition, inverse (exam points)

**Key idea:** R;S follows R then S: x|->z is in it if some y has x|->y in R and y|->z in S. R~ flips every arrow. id(A) is x|->x for all x.

**Symbols / words:** `;`, `~`, `id`, `parent ; parent`

**Slides:** L3-18, L3-19, L3-20, L3-21, L3-22, L3-23, L3-24

- If `R : A<->B` and `S : B<->C` then `R;S : A<->C`. It contains `x|->z` exactly when there is **at least one** y with `x|->y` in R and `y|->z` in S. _(source: L3-20)_
- On the slide's picture, follow arrows Letter → number → Colour. `e → 5 → purple`, so `e|->purple : R;Q`. Also `c → 3 → green`. _(source: L3-21)_
- **Slide check:** Slide check: the slide text says c|->purple via 5, but the drawing has c → 3 and e → 5. Going by the picture, it is **e|->purple** (and c|->green). _(source: L3-21)_
- Inverse `R~` contains y|->x for every x|->y in R. In a diagram, every arrow is **reversed**. _(source: L3-22)_
- Identity `id(A)` = all pairs `x|->x`. Applying it gives the set back: `id(A)[B] = B` for any `B <: A`. E.g. `id({1,2,3,4,5}) = {1|->1, 2|->2, …, 5|->5}`. _(source: L3-19)_
- Family trees. If `parent` maps each person to their parent, then `grandparent = parent ; parent`. And `sibling = parent ; parent~` (a|->b when a and b share a parent c). That is like an **inner join** in SQL. _(source: L3-23)_
- Since relations are sets, set operators work on them. Lawsuit rule "no attorney represents both sides": `(plaintiffs ; attorney) /\ (defendants ; attorney) = {}`. _(source: L3-24)_
- **Check yourself:** R = {a|->1, b|->2}, S = {1|->x, 1|->y, 3|->z}. What is R;S?
  - **Answer:** `{a|->x, a|->y}`. b goes to 2, but S has nothing leaving 2. _(source: L3-20)_
