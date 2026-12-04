## Tutorial machines explained

### Relations (yours) (AtelierB Workspace/W3/Relations.mch)

Your own Week 3 practice machine: a relation between two enumerated sets. _(source: L3-03)_

```b
SETS
    BOYS= {Alex, Bob, Charles, David, Ethan, France};
    GIRLS= {Andrea, Susan, Lauren, Taylor, Janeeta, Shelshia}
```

The **source** and **target** sets. _(source: N3-01)_

```b
VARIABLES
    relationship
INVARIANT
    relationship: BOYS <-> GIRLS
```

The variable is typed as a relation, so any set of BOYS|->GIRLS pairs is allowed. _(source: L3-03)_

```b
INITIALISATION
    relationship:= {Alex|->Susan,Alex |-> Janeeta, Bob |-> Lauren, Charles |-> Shelshia, Ethan |-> Shelshia}
```

Here `dom = {Alex, Bob, Charles, Ethan}` and `ran = {Susan, Janeeta, Lauren, Shelshia}`. It is **not a function** (Alex has two), and its inverse isn't either (Shelshia has two). _(source: L3-05, L4-03)_
