## Lecture 7 · Sequences

### Concatenate, split, insert, remove, filter (exam points)

**Key idea:** s ^ t joins sequences. s /|\ n keeps the first n; s \|/ n drops the first n. Insert or delete in the middle by splitting and joining. Union \/ does NOT join sequences.

**Symbols / words:** `^`, `/|\`, `\|/`, `rev`

**Slides:** L7-17, L7-18, L7-19, L7-20, L7-21, L7-22, L7-23, L7-24

- Concatenation `^` glues two sequences: `[1,3,5] ^ [2,4,5] = [1,3,5,2,4,5]`. The inserts are special cases: `x -> s = [x] ^ s`, `s <- z = s ^ [z]`. _(source: L7-18)_
- Why not `\/`? At set level `[1,3,5]` is `{1|->1, 2|->3, 3|->5}` and `[2,4,5]` is `{1|->2, 2|->4, 3|->5}`. Their union has both `1|->1` and `1|->2`, so it is **not a function** and therefore not a sequence. _(source: L7-19)_
- Split at position n: `s /|\ n` keeps the **first n** (prefix); `s \|/ n` **drops** the first n. With `c = [red, orange, yellow, green, blue, purple]`: `c /|\ 2 = [red, orange]`, `c \|/ 2 = [yellow, green, blue, purple]`. Always `(s /|\ n) ^ (s \|/ n) = s`. _(source: L7-20)_
- DIY: `s /|\ n = (1..n) <| s`. (The slide leaves `\|/` as a tutorial exercise.) _(source: L7-21)_
- Insert 3 into the middle of `[1,2,4,5]`: `((s/|\2) <- 3) ^ (s\|/2) = [1,2,3] ^ [4,5] = [1,2,3,4,5]`. Remove the 4th of `[1,2,3,4,5]`: `(s/|\3) ^ (s\|/4) = [1,2,3,5]`. _(source: L7-22)_
- Filtering by value: find the positions you want, make them into a sequence `select`, then compose `select ; seq`. For `[1,2,3,4,3,2,1,4,2,1,3]` the odd values are at positions `[1,3,5,7,10,11]`, giving `[1,3,3,1,1,3]`. _(source: L7-23, L7-24)_
- **Check yourself:** s = [a,b,c,d,e]. What are s /|\ 3 and s \|/ 3?
  - **Answer:** `[a,b,c]` and `[d,e]`. _(source: L7-20)_
