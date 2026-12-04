## Tutorial machines explained

### Favourites (yours) (AtelierB Workspace/W4Lec/Favourites.mch)

Your answer to the Week 4 lecture activity. It is mostly right, but there is one bug worth knowing about for the test. _(source: A4-01)_

```b
VARIABLES
    favColor
INVARIANT
    favColor: PEOPLE <-> COLOR
INITIALISATION
favColor := {Alex|->Red, Charles|->Blue, France |-> White}
```

A relation, because a person may have several favourite colours or none. _(source: L3-05)_

```b
addFavorites(person, color)=
PRE person: PEOPLE & color : COLOR & person |-> color /:favColor
THEN
    favColor:= favColor \/ {person |-> color}
END;
```

Adding a pair uses union. The precondition stops adding a pair that's already there. _(source: L1-24)_

```b
removeFavorites(person, color)=
PRE person: PEOPLE & color: COLOR & person |-> color:favColor
THEN
    favColor:= favColor - {person |-> color}
END;
```

Removing one pair uses set difference. Relations are sets, so set operators work. _(source: L3-24)_

```b
removeAllFavorites(person)=
PRE person: PEOPLE & person : dom(favColor)
THEN
    favColor := {person} <<| favColor
END;
```

Domain anti-restriction drops **every** pair whose left side is the person. _(source: L3-14)_

```b
output <-- getFavorite(person)=
PRE person: PEOPLE & person : dom(favColor)
THEN
    output:= favColor({person})
END
```

**Bug:** `favColor({person})` uses round brackets (function application) with a set argument. You want the **relational image** with square brackets: `output := favColor[{person}]`, which gives the set of that person's colours. _(source: L3-11)_
