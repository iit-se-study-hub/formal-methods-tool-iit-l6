## Lecture 3 · Relations

### Relational algebra: identity, composition, inverse

**Key idea:** R;S follows R then S: x|->z is in it if some y has x|->y in R and y|->z in S. R~ flips every arrow. id(A) is x|->x for all x.

*Picture:* Composition is a train journey with a change: take R to the middle station, then Q onwards. R;Q is the direct ticket.

**Symbols / words:** `;`, `~`, `id`, `parent ; parent`

**Slides:** L3-18, L3-19, L3-20, L3-21, L3-22, L3-23, L3-24

- Composition is a journey with a change of train. You go from x to a middle stop y using R, then from y to z using S. `R;S` is the "direct ticket" from x to z. `[Simple/Lecture]` _(source: L3-21)_
  - *Figure:* A traveller changing trains on a platform, beside a diagram: x to y by R, y to z by S, and an arc from x straight to z labelled R;S, the direct ticket. — R;S means R first, then S: the middle stop y is used and then forgotten.
- If `R : A<->B` and `S : B<->C` then `R;S : A<->C`. It contains `x|->z` exactly when there is **at least one** y with `x|->y` in R and `y|->z` in S. `[Simple/Lecture/Exam]` _(source: L3-20)_
  - *Figure:* R links a→1, b→2, c→2; S links 1→x, 2→y, 2→z, 3→w. R;S = {a |-> x, b |-> y, b |-> z, c |-> y, c |-> z}, each via a middle value; w is never reached. — x |-> z is in R;S when at least one middle y has x |-> y in R and y |-> z in S.
- On the slide's picture, follow arrows Letter → number → Colour. `e → 5 → purple`, so `e|->purple : R;Q`. Also `c → 3 → green`. `[Simple/Lecture/Exam]` _(source: L3-21)_
  - *Figure:* Three columns Letter, N, Colour joined by R and Q lines, with the path e to 5 to purple highlighted. — R ; Q: follow R then Q. e reaches purple; d stops at 4.
- **Slide check:** Slide check: the slide text says c|->purple via 5, but the drawing has c → 3 and e → 5. Going by the picture, it is **e|->purple** (and c|->green). `[Simple/Lecture/Exam]` _(source: L3-21)_
- Inverse `R~` contains y|->x for every x|->y in R. In a diagram, every arrow is **reversed**. `[Simple/Lecture/Exam]` _(source: L3-22)_
  - *Figure:* R = {a |-> 1, b |-> 1, c |-> 2} drawn with arrows from letters to numbers, and R~ = {1 |-> a, 1 |-> b, 2 |-> c} with every arrow reversed. — Flip every pair: R : A <-> B gives R~ : B <-> A.
- Identity `id(A)` = all pairs `x|->x`. Applying it gives the set back: `id(A)[B] = B` for any `B <: A`. E.g. `id({1,2,3,4,5}) = {1|->1, 2|->2, …, 5|->5}`. `[Lecture/Exam]` _(source: L3-19)_
  - *Figure:* id({1, 2, 3, 4, 5}) drawn as five arrows from each number to itself. Beside it: id(A)[B] = B for any B <: A, e.g. id(A)[{2, 4}] = {2, 4}, and R ; id = R. — id pairs every element with itself, so applying it changes nothing, like multiplying by 1.
- Family trees. If `parent` maps each person to their parent, then `grandparent = parent ; parent`. And `sibling = parent ; parent~` (a|->b when a and b share a parent c). That is like an **inner join** in SQL. `[Simple/Lecture/Exam]` _(source: L3-23)_
  - *Figure:* Family tree: Amy and Ben under Mum under Gran, with arrows parent, parent and parent~. — Two parent steps up give a grandparent; up then back down gives a sibling.
- Since relations are sets, set operators work on them. Lawsuit rule "no attorney represents both sides": `(plaintiffs ; attorney) /\ (defendants ; attorney) = {}`. `[Lecture/Exam]` _(source: L3-24)_
  - *Figure:* case1 has plaintiff Ann and defendant Bob. If both have attorney Zoe, plaintiffs;attorney and defendants;attorney both contain case1 |-> Zoe, so the intersection is not empty and the rule is broken. If Bob's attorney is Yan, the intersection is {} and the rule holds. — Compose to find which attorney acts in which case, then /\ catches anyone on both sides.
- **Check yourself `[Simple/Lecture/Exam]`:** R = {a|->1, b|->2}, S = {1|->x, 1|->y, 3|->z}. What is R;S?
  - **Answer:** `{a|->x, a|->y}`. b goes to 2, but S has nothing leaving 2. _(source: L3-20)_
