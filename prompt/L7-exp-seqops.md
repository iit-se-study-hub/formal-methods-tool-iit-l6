## Lecture 7 · Sequences

### front, tail, insert, and a stack machine

**Key idea:** front(s) drops the last item, tail(s) drops the first. x -> s adds at the front, s <- y adds at the back. Stack: push = stack <- num, pop = front(stack) || res := last(stack).

*Picture:* A stack of plates: you only add or remove at the top. Using the end of a sequence as the top gives a stack.

**Symbols / words:** `front`, `tail`, `->`, `<-`

**Slides:** L7-09, L7-10, L7-11, L7-12, L7-13, L7-14, L7-15, L7-16

- `front(s)` is s **without its last** element; `tail(s)` is s **without its first**. `front([2,3,5,7,11]) = [2,3,5,7]`, `tail([2,3,5,7,11]) = [3,5,7,11]`. Both are undefined for `[]`. `[Simple/Lecture/Exam]` _(source: L7-09)_
  - *Figure:* s = [2, 3, 5, 7, 11]. front(s) crosses out the last cell, giving [2, 3, 5, 7]; tail(s) crosses out the first, giving [3, 5, 7, 11]. Both are undefined for []. — front drops the last element, tail drops the first; both shorten s by one and need s /= [].
- Memory trick: **tail** sounds like "the rest after the head", so the head (first) is gone. **front** is "everything at the front", so the last one is gone. `[Simple/Lecture]` _(source: L7-09)_
  - *Figure:* A train whose engine is the head (2) followed by carriages 3, 5, 7, 11. tail(s) uncouples the engine, leaving [3, 5, 7, 11]; front(s) uncouples the last carriage, leaving [2, 3, 5, 7]. — tail is everything after the head; front is everything except the last carriage.
- Defining them yourself: `front(s) = (dom(s) - {card(s)}) <| s` (restrict to all positions except the last). `tail(s) = (dom(s) <| succ) ; s` (shift positions down by one). `[Lecture/Exam]` _(source: L7-10, L7-11)_
  - *Figure:* Left: s = [2, 3, 5, 7, 11] as pairs; dom(s) - {5} = {1, 2, 3, 4}, so <| keeps the first four pairs, giving [2, 3, 5, 7]. Right: succ maps each position i to i+1, then s looks it up: 1→2→3, 2→3→5, 3→4→7, 4→5→11, and 5→6 has no value, giving [3, 5, 7, 11]. — front restricts s to every position except the last; tail shifts every position down by one with succ, then reads s.
- Insert at the front: `x -> [z1,…,zn] = [x,z1,…,zn]`. Append at the back: `[z1,…,zn] <- y = [z1,…,zn,y]`. Then `s = front(s) <- last(s)` and `s = first(s) -> tail(s)`. `[Simple/Lecture/Exam]` _(source: L7-12)_
  - *Figure:* Top row: block x slides onto the front of z1, z2, z3 (x -> s). Bottom row: block y joins the back of z1, z2, z3 (s <- y). — x -> s puts x at the front; s <- y adds y at the back.
- **Stack machine**: `stack : seq(NAT)`, `stack := []`. The back is the top. `push(num) = PRE num : NAT THEN stack := stack <- num END`. `res <-- pop = PRE stack /= [] THEN stack := front(stack) || res := last(stack) END`. `[Simple/Lecture/Exam]` _(source: L7-14, L7-16)_
  - *Figure:* Three stacks: start with 3 and 5, push(9) puts 9 on top, pop leaves 3 and 5 and sets 9 aside as res = 9. — push adds to the back (the top); pop returns last(stack) and keeps front(stack).
- `isEmpty` returns `Yes` or `No` from `SETS ANSWER = {Yes, No}` with `IF stack = [] THEN res := Yes ELSE res := No END`. `[Lecture/Exam]` _(source: L7-15)_
  - *Figure:* The isEmpty operation code with SETS ANSWER = {Yes, No} and IF stack = [] THEN res := Yes ELSE res := No END. An empty stack gives res := Yes; the stack [4, 7, 9] gives res := No. — isEmpty compares the whole stack with [] and answers with a value from the small set ANSWER.
- Why `||` in pop? Both parts read the **old** stack. `last(stack)` is the item being removed, not the new last one. `[Exam]` _(source: L7-16)_
  - *Figure:* A stack of plates; the top is the back of the sequence. Old stack [4, 7, 9] with 9 on top. Right, in parallel: front(old) = [4, 7] and last(old) = 9, so res = 9. Wrong, one after the other: stack becomes [4, 7] first, then last gives 7. — With ||, last(stack) reads the old stack and returns 9, the plate taken off; done in sequence it would wrongly return 7.
- **Check yourself `[Simple/Lecture/Exam]`:** What is 0 -> ([1,2] <- 3)?
  - **Answer:** `[0,1,2,3]`. Append 3 at the back, then put 0 at the front. _(source: L7-12)_
