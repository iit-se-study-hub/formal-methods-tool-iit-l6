## Lecture 3 · Relations

### Changing a relation: override <+ (exam points)

**Key idea:** R <+ S: for every left value that appears in S, throw away its old pairs in R and use S's. Everything else in R stays. Assign it back with := to change a variable.

**Symbols / words:** `<+`, `:=`

**Slides:** L3-16, L3-17

- In `R <+ S`: for values in `dom(S)`, their pairs in R are **replaced** by S's pairs. All other values **keep** their pairs from R. _(source: L3-16)_
- If `favourites = {Alice|->black, Alice|->green, Bob|->red, Carl|->blue, Ellen|->green}`, then `favourites <+ {Bob|->green, Dina|->red}` = `{Alice|->black, Alice|->green, Bob|->green, Carl|->blue, Dina|->red, Ellen|->green}`. Only Bob changed, and Dina was added. _(source: L3-17)_
- `<+` just **computes** a new value. To actually change the variable you assign it: `favourites := favourites <+ {…}`. _(source: L3-17)_
- Note that Bob's old **red** disappeared entirely; override replaces **all** of Bob's pairs, it doesn't add to them. To add without removing, use union `\/`. _(source: L3-16)_
- **Check yourself:** f = {1|->a, 3|->d, 4|->e}, g = {1|->b, 2|->c, 4|->d}. What is f <+ g?
  - **Answer:** `{1|->b, 2|->c, 3|->d, 4|->d}`. g wins for 1, 2 and 4; 3 is only in f, so it keeps d. _(source: L4-13)_
