## Lecture 7 · Sequences

### Sequences: ordered lists

**Key idea:** A sequence is an ordered list [a,b,c] that allows duplicates. It is really a function from positions 1..n to values. s(i) gets item i; first and last get the ends.

*Picture:* A train: carriages have positions 1, 2, 3… and two carriages may look the same. Sets can't do either.

**Symbols / words:** `[ ]`, `seq`, `seq1`, `iseq`, `first`, `last`, `s(i)`

**Slides:** L7-02, L7-03, L7-04, L7-05, L7-06, L7-07, L7-08

- Sets ignore order and duplicates: `{0,1,2,5,23,99} = {1,99,5,2,23,0}`. When **position** or **repeats** matter (a queue, a playlist, a train), use a sequence. `[Simple/Lecture]` _(source: L7-02)_
  - *Figure:* Left: two sets with the same numbers in different orders are equal, and {1, 1, 2} = {1, 2}. Right: a train a, b, c is not equal to c, b, a, and [red, red] keeps its repeat with length 2. — A set only knows who is in it. A sequence also knows where each item sits and how many times it appears.
- Written with square brackets: `[red, green, red, red] : seq(Colours)`. The empty sequence is `[]`. Special subsets: `seq1(S)` non-empty, `iseq(S)` no repeats (injective). `[Simple/Lecture/Exam]` _(source: L7-03)_
  - *Figure:* [red, green, red, red] drawn as coloured cells at positions 1 to 4, of type seq(Colours), next to the empty sequence []. A table checks [], [red, green, red, red] and [red, green] against seq, seq1 (non-empty) and iseq (no repeats). — [] is in seq and iseq but not seq1; [red, green, red, red] is not in iseq because red repeats.
- A sequence **is a function** `NAT1 +-> S` whose domain is exactly `1..n`. So `seq(S) = {f | f : NAT1 +-> S & dom(f) = 1..card(f)}`. `[a,b,c]` is just `{1|->a, 2|->b, 3|->c}`. `[Lecture/Exam]` _(source: L7-04, L7-05, L7-06)_
  - *Figure:* Left: slots 1 to 3 holding a, b, c. Right: the union of [1,3,5] and [2,4,5] leaves two values in slots 1 and 2. — A sequence is position |-> value; \/ can put two values at one position.
- Access by position, like any function: if `colSequence = [red,green,green,blue,red]` then `colSequence(1) = red`, `colSequence(4) = blue`, `first(colSequence) = red`, `last(colSequence) = red`. `[Simple/Lecture/Exam]` _(source: L7-07)_
  - *Figure:* colSequence = [red, green, green, blue, red] as five coloured cells labelled position 1 to 5, with arrows: colSequence(1) = red, colSequence(4) = blue, first(colSequence) = red, last(colSequence) = red. — s(i) reads position i; first and last are the two ends.
- In general `first(s) = s(1)` and `last(s) = s(card(s))`. None of these are defined for `[]`. `[Lecture/Exam]` _(source: L7-08)_
  - *Figure:* s = [4, 8, 15, 16, 23] with card(s) = 5: first(s) = s(1) = 4 and last(s) = s(5) = 23. Below, for s = [] with card 0, first([]) and last([]) are undefined. — last uses card(s) as the final position. For [] there is no position 1, so first and last are undefined.
- "How do first/last differ from min/max?" **first/last** are about **position**; **min/max** are about **value**. In [3,1,2], first = 3 but min = 1. `[Exam]` _(source: L7-07)_
  - *Figure:* s = [3, 1, 2]. By position: first = 3 (left end), last = 2 (right end). By value, shown as bars: max = 3, min = 1. — first and last look at where an item sits; min and max look at how big it is.
- **Check yourself `[Simple/Lecture/Exam]`:** Is [1,2,1] in iseq(NAT)?
  - **Answer:** No. `iseq` means no value repeats, and 1 appears twice. _(source: L7-03)_
