## Tutorial machines explained

### Student (Tutorials and Exercises/Week 1 - Student.mch)

Your week-1 warm-up: one student with a name and a mark, plus two yes/no questions. _(source: L1-17)_

```b
MACHINE
    Student
```

The machine's name. The file must be called Student.mch. _(source: L1-15)_

```b
SETS NAMES={Alex, Bob, Charles}; MESSAGE={Yes, No}
```

Two **enumerated** sets separated by `;`. MESSAGE is the usual trick for returning Yes/No answers. _(source: L2-05, L2-13)_

```b
CONSTANTS
    passMark
PROPERTIES
    passMark: NAT & passMark=40
```

A constant and its rules: it is a natural number, and it equals 40. _(source: L2-09)_

```b
VARIABLES
    name, mark
INVARIANT
    name:NAMES & mark: NAT & mark <=100
```

The state is one name and one mark. The invariant types both and caps the mark at 100. _(source: L2-12)_

```b
INITIALISATION
    name:=Alex || mark:= 65
```

Start state, with both assignments joined by `||`. _(source: L2-13)_

```b
    result <--isPassed=
    IF mark>=passMark
    THEN
        result:= Yes
    ELSE
        result := No
    END;
```

An output-only operation with no PRE. It always runs and answers Yes or No with an IF. _(source: L2-20, L2-23)_

```b
    result <--canVote(age)=
    PRE age : NAT1
    THEN
        IF age>=18
        THEN
            result:= Yes
        ELSE
            result:= No
        END
    END
```

An input `age` with a precondition that types it, then an IF inside the body. Note this operation ignores the machine's state entirely. _(source: L2-20)_
