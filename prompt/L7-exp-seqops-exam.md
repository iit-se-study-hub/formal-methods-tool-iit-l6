## Lecture 7 · Sequences

### front, tail, insert, and a stack machine (exam points)

**Key idea:** front(s) drops the last item, tail(s) drops the first. x -> s adds at the front, s <- y adds at the back. Stack: push = stack <- num, pop = front(stack) || res := last(stack).

**Symbols / words:** `front`, `tail`, `->`, `<-`

**Slides:** L7-09, L7-10, L7-11, L7-12, L7-13, L7-14, L7-15, L7-16

- `front(s)` is s **without its last** element; `tail(s)` is s **without its first**. `front([2,3,5,7,11]) = [2,3,5,7]`, `tail([2,3,5,7,11]) = [3,5,7,11]`. Both are undefined for `[]`. _(source: L7-09)_
- Defining them yourself: `front(s) = (dom(s) - {card(s)}) <| s` (restrict to all positions except the last). `tail(s) = (dom(s) <| succ) ; s` (shift positions down by one). _(source: L7-10, L7-11)_
- Insert at the front: `x -> [z1,…,zn] = [x,z1,…,zn]`. Append at the back: `[z1,…,zn] <- y = [z1,…,zn,y]`. Then `s = front(s) <- last(s)` and `s = first(s) -> tail(s)`. _(source: L7-12)_
- **Stack machine**: `stack : seq(NAT)`, `stack := []`. The back is the top. `push(num) = PRE num : NAT THEN stack := stack <- num END`. `res <-- pop = PRE stack /= [] THEN stack := front(stack) || res := last(stack) END`. _(source: L7-14, L7-16)_
- `isEmpty` returns `Yes` or `No` from `SETS ANSWER = {Yes, No}` with `IF stack = [] THEN res := Yes ELSE res := No END`. _(source: L7-15)_
- Why `||` in pop? Both parts read the **old** stack. `last(stack)` is the item being removed, not the new last one. _(source: L7-16)_
- **Check yourself:** What is 0 -> ([1,2] <- 3)?
  - **Answer:** `[0,1,2,3]`. Append 3 at the back, then put 0 at the front. _(source: L7-12)_
