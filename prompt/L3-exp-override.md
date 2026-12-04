## Lecture 3 · Relations

### Changing a relation: override <+

**Key idea:** R <+ S: for every left value that appears in S, throw away its old pairs in R and use S's. Everything else in R stays. Assign it back with := to change a variable.

*Picture:* Pinning a new photo over an old one: the spots you cover change, everything else stays put. That is R <+ S.

**Symbols / words:** `<+`, `:=`

**Slides:** L3-16, L3-17

- On a cork board, pinning a new photo **on top of** an old one replaces just that spot. Override `<+` does the same to a relation: it updates **some** people and leaves the rest alone. `[Simple/Lecture]` _(source: L3-16)_
  - *Figure:* A hand pins a new photo over one spot on a cork board. Beside it, the board R as pairs: Bob |-> red is replaced by Bob |-> green, while Alice, Carl and Ellen keep their pairs. — Only the covered spot changes: Bob's pin is replaced, everyone else stays.
- In `R <+ S`: for values in `dom(S)`, their pairs in R are **replaced** by S's pairs. All other values **keep** their pairs from R. `[Simple/Lecture/Exam]` _(source: L3-16)_
  - *Figure:* R = {Ann |-> red, Ann |-> blue, Bob |-> green, Cat |-> red}, S = {Ann |-> yellow, Dan |-> blue}. R <+ S = {Ann |-> yellow, Bob |-> green, Cat |-> red, Dan |-> blue}: both of Ann's old pairs go, Bob and Cat stay, Dan is added. — For each value in dom(S), all its pairs in R are dropped and S's are used: R <+ S = (dom(S) <<| R) \/ S.
- If `favourites = {Alice|->black, Alice|->green, Bob|->red, Carl|->blue, Ellen|->green}`, then `favourites <+ {Bob|->green, Dina|->red}` = `{Alice|->black, Alice|->green, Bob|->green, Carl|->blue, Dina|->red, Ellen|->green}`. Only Bob changed, and Dina was added. `[Simple/Lecture/Exam]` _(source: L3-17)_
  - *Figure:* Cork board: five before cards, two sticky notes for Bob and Dina, six after cards with Bob changed to green and Dina added. — Override replaces Bob's pairs and adds Dina; everyone else is untouched.
- `<+` just **computes** a new value. To actually change the variable you assign it: `favourites := favourites <+ {…}`. `[Simple/Lecture/Exam]` _(source: L3-17)_
  - *Figure:* Top: the expression favourites <+ {Bob |-> green} works out a new relation but favourites still has Bob |-> red. Bottom: favourites := favourites <+ {Bob |-> green} stores it, so favourites now has Bob |-> green. — <+ on its own changes nothing; := stores the result in the variable.
- Note that Bob's old **red** disappeared entirely; override replaces **all** of Bob's pairs, it doesn't add to them. To add without removing, use union `\/`. `[Exam]` _(source: L3-16)_
  - *Figure:* favourites = {Alice |-> black, Bob |-> red}. With <+ {Bob |-> green}, Bob likes green only. With \/ {Bob |-> green}, Bob keeps red and gains green. — Override replaces all of Bob's pairs; union adds a pair and removes nothing.
- **Check yourself `[Simple/Lecture/Exam]`:** f = {1|->a, 3|->d, 4|->e}, g = {1|->b, 2|->c, 4|->d}. What is f <+ g?
  - **Answer:** `{1|->b, 2|->c, 3|->d, 4|->d}`. g wins for 1, 2 and 4; 3 is only in f, so it keeps d. _(source: L4-13)_
