## Tutorial machines explained

### PaperRound (Tutorials and Exercises/Week 3 - PaperRound_complete.mch)

The module's running example: a paper round that records which house numbers get a paper. _(source: PR-01)_

```b
SETS
    Answers = {YES, NO}
```

A ready-made yes/no set for enquiry operations. _(source: L2-05)_

```b
VARIABLES
    houseNumbers
INVARIANT
    houseNumbers <: NAT1
INITIALISATION
    houseNumbers := {}
```

The whole state is **one set of house numbers**. Every house number is ≥ 1 (NAT1), and it starts with nobody. _(source: PR-02)_

```b
addNewHouse( newHouse ) =
PRE
    newHouse : NAT1  &  newHouse /: houseNumbers
THEN
    houseNumbers := houseNumbers \/ { newHouse }
END;
```

Precondition: a proper house number that isn't on the round yet. Body: add it with union. The test table checks inputs 1, 5, 10 (success) and 0, −1 (precondition failed). _(source: PR-02, TT-01)_

```b
numbHouses <-- howManyHouses =
BEGIN
    numbHouses := card( houseNumbers )
END;
```

Output only, no input and no PRE. `card` counts the houses. (The PDF handout writes `ans :=` here, which wouldn't type-check; the .mch file has it right.) _(source: PR-01)_

```b
answer <-- getsPapers( houseNumber ) =
PRE
    houseNumber : NAT1 & houseNumber : houseNumbers
THEN
    answer := 1
END;
```

Tutorial 2, Exercise 1.6. Because `houseNumber : houseNumbers` is in the PRE, this can only be called for houses that **do** get papers, so it always returns 1. Tutorial 3's `haspaper` improves this with an IF returning YES/NO. _(source: T2-03)_

```b
cancelPapers( houseNumber ) =
PRE
    houseNumber : NAT1  &  houseNumber : houseNumbers
THEN
    houseNumbers := houseNumbers - { houseNumber }
END
```

Exercise 1.7, the mirror image of addNewHouse: the house must be on the round, and it is removed with set difference. _(source: T2-03, L1-24)_
