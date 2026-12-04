## Lecture 7 · Sequences

### Concatenate, split, insert, remove, filter

**Key idea:** s ^ t joins sequences. s /|\ n keeps the first n; s \|/ n drops the first n. Insert or delete in the middle by splitting and joining. Union \/ does NOT join sequences.

*Picture:* Sequences as a train: uncouple after a carriage (`/|\` and `\|/`), slot a new carriage into the gap, and couple the parts back together (`^`).

**Symbols / words:** `^`, `/|\`, `\|/`, `rev`

**Slides:** L7-17, L7-18, L7-19, L7-20, L7-21, L7-22, L7-23, L7-24

- Concatenation `^` glues two sequences: `[1,3,5] ^ [2,4,5] = [1,3,5,2,4,5]`. The inserts are special cases: `x -> s = [x] ^ s`, `s <- z = s ^ [z]`. `[Simple/Lecture/Exam]` _(source: L7-18)_
  - *Figure:* [1, 3, 5] ^ [2, 4, 5] = [1, 3, 5, 2, 4, 5], with the second sequence's positions carrying on as 4, 5, 6. Insert at the front: x -> s = [x] ^ s, e.g. 0 -> [1, 2] = [0, 1, 2]. Append at the back: s <- z = s ^ [z], e.g. [1, 2] <- 3 = [1, 2, 3]. — ^ joins end to end; x -> s and s <- z are just ^ with a one-element sequence.
- Why not `\/`? At set level `[1,3,5]` is `{1|->1, 2|->3, 3|->5}` and `[2,4,5]` is `{1|->2, 2|->4, 3|->5}`. Their union has both `1|->1` and `1|->2`, so it is **not a function** and therefore not a sequence. `[Simple/Lecture/Exam]` _(source: L7-19)_
  - *Figure:* [1, 3, 5] and [2, 4, 5] as sets of pairs. Their union contains both 1 |-> 1 and 1 |-> 2, and both 2 |-> 3 and 2 |-> 4, so position 1 has two values and it is not a function. Concatenation instead shifts the second sequence to positions 4 to 6. — Union gives position 1 two values, so it isn't a sequence; ^ renumbers the second part instead.
- Split at position n: `s /|\ n` keeps the **first n** (prefix); `s \|/ n` **drops** the first n. With `c = [red, orange, yellow, green, blue, purple]`: `c /|\ 2 = [red, orange]`, `c \|/ 2 = [yellow, green, blue, purple]`. Always `(s /|\ n) ^ (s \|/ n) = s`. `[Simple/Lecture/Exam]` _(source: L7-20)_
  - *Figure:* A rainbow toy train split after the second carriage, and blocks 2, 3, 5, 7, 11 with first, last, front and tail marked. — /|\ keeps the first n, \|/ drops them; front drops the last, tail drops the first.
- Memory trick: `/|\` points **up**, "take up to n". `\|/` points **down**, "drop down past n". `[Simple/Lecture]` _(source: L7-20)_
  - *Figure:* s = [a, b, c, d, e], n = 2. s /|\ 2, with an up arrow, takes up to 2: [a, b]. s \|/ 2, with a down arrow, drops past 2: [c, d, e]. Together (s /|\ n) ^ (s \|/ n) = s. — /|\ (up) keeps the first n; \|/ (down) throws them away and keeps the rest.
- DIY: `s /|\ n = (1..n) <| s`. (The slide leaves `\|/` as a tutorial exercise.) `[Lecture/Exam]` _(source: L7-21)_
  - *Figure:* s = [a, b, c, d, e] as pairs 1 |-> a to 5 |-> e with n = 3. Domain restriction with 1..3 keeps the first three pairs (ticked) and drops 4 |-> d and 5 |-> e, giving [a, b, c]. — (1..n) <| s keeps only the pairs at positions 1 to n, which is exactly s /|\ n.
- Insert 3 into the middle of `[1,2,4,5]`: `((s/|\2) <- 3) ^ (s\|/2) = [1,2,3] ^ [4,5] = [1,2,3,4,5]`. Remove the 4th of `[1,2,3,4,5]`: `(s/|\3) ^ (s\|/4) = [1,2,3,5]`. `[Simple/Lecture/Exam]` _(source: L7-22)_
  - *Figure:* Insert: s = [1, 2, 4, 5]; s /|\ 2 = [1, 2], append 3 to get [1, 2, 3], then ^ s \|/ 2 = [4, 5] gives [1, 2, 3, 4, 5]. Remove: s = [1, 2, 3, 4, 5]; s /|\ 3 = [1, 2, 3] ^ s \|/ 4 = [5] gives [1, 2, 3, 5]. — Cut s into two pieces, change the gap, and glue the pieces back with ^.
- Filtering by value: find the positions you want, make them into a sequence `select`, then compose `select ; seq`. For `[1,2,3,4,3,2,1,4,2,1,3]` the odd values are at positions `[1,3,5,7,10,11]`, giving `[1,3,3,1,1,3]`. `[Lecture/Exam]` _(source: L7-23, L7-24)_
  - *Figure:* seq = [1, 2, 3, 4, 3, 2, 1, 4, 2, 1, 3] with the odd values highlighted. Their positions form select = [1, 3, 5, 7, 10, 11]. Composing select ; seq looks each position up: 1→1, 3→3, 5→3, 7→1, 10→1, 11→3, giving [1, 3, 3, 1, 1, 3]. — Collect the positions you want into select, then select ; seq turns each position back into its value.
- **Check yourself `[Simple/Lecture/Exam]`:** s = [a,b,c,d,e]. What are s /|\ 3 and s \|/ 3?
  - **Answer:** `[a,b,c]` and `[d,e]`. _(source: L7-20)_
