## Lecture 7 · Sequences

### Sequences: ordered lists (exam points)

**Key idea:** A sequence is an ordered list [a,b,c] that allows duplicates. It is really a function from positions 1..n to values. s(i) gets item i; first and last get the ends.

**Symbols / words:** `[ ]`, `seq`, `seq1`, `iseq`, `first`, `last`, `s(i)`

**Slides:** L7-02, L7-03, L7-04, L7-05, L7-06, L7-07, L7-08

- Written with square brackets: `[red, green, red, red] : seq(Colours)`. The empty sequence is `[]`. Special subsets: `seq1(S)` non-empty, `iseq(S)` no repeats (injective). _(source: L7-03)_
- A sequence **is a function** `NAT1 +-> S` whose domain is exactly `1..n`. So `seq(S) = {f | f : NAT1 +-> S & dom(f) = 1..card(f)}`. `[a,b,c]` is just `{1|->a, 2|->b, 3|->c}`. _(source: L7-04, L7-05, L7-06)_
- Access by position, like any function: if `colSequence = [red,green,green,blue,red]` then `colSequence(1) = red`, `colSequence(4) = blue`, `first(colSequence) = red`, `last(colSequence) = red`. _(source: L7-07)_
- In general `first(s) = s(1)` and `last(s) = s(card(s))`. None of these are defined for `[]`. _(source: L7-08)_
- "How do first/last differ from min/max?" **first/last** are about **position**; **min/max** are about **value**. In [3,1,2], first = 3 but min = 1. _(source: L7-07)_
- **Check yourself:** Is [1,2,1] in iseq(NAT)?
  - **Answer:** No. `iseq` means no value repeats, and 1 appears twice. _(source: L7-03)_
