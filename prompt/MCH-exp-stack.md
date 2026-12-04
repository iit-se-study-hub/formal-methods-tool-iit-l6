## Tutorial machines explained

### Stack (Lecture 7) (Lecture 7, slides 14–16)

The lecture's sequence example: a stack of natural numbers, with the back of the sequence as the top. _(source: L7-14)_

```b
MACHINE Stack
SETS
    ANSWER = { Yes, No }
VARIABLES
    stack
INVARIANT
    stack : seq( NAT )
INITIALISATION
    stack := []
```

The state is one sequence, starting empty. _(source: L7-14)_

```b
res <-- isEmpty =
    IF stack = []
    THEN res := Yes
    ELSE res := No
    END;
```

Compare with the empty sequence `[]`. _(source: L7-15)_

```b
push(num) =
    PRE num : NAT
    THEN stack := stack <- num
    END;
```

Append at the back, which is the top. _(source: L7-16)_

```b
res <-- pop =
    PRE stack /= []
    THEN stack := front(stack) ||
         res := last(stack)
    END
```

Only when non-empty. Both sides of `||` read the **old** stack, so res gets the item being removed. _(source: L7-16)_
