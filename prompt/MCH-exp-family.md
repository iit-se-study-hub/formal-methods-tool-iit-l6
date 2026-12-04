## Tutorial machines explained

### Family (Tutorials and Exercises/Week 5 - Tutorial 5 - Family.mch)

Tutorial 5: functions in B. Each family member has an age and a sex, stored as partial functions whose domain is exactly the family. _(source: T5-01)_

```b
SETS
    PEOPLE = { Grandad, Paul, Jim, Mary, Ian, Jack, Jill, Jane, Bill, Joe } ;
    SEX =  { Male, Female } ;
    REPORT =  { Success, Error_NotAFamilyMember, Error_MalesCantHaveBabies, Error_AlreadyUsedName  } ;
    ANSWER =   { Yes, No}
```

PEOPLE is every possible person (family or not). REPORT holds the messages operations can return. _(source: L2-05)_

```b
VARIABLES
    family, age, sex
INVARIANT
    family  <: PEOPLE     &
    age : PEOPLE +-> NAT   &  dom(age) = family  &
    sex : PEOPLE +-> SEX   &  dom(sex) = family
```

Key idea: `age` is a **partial** function from PEOPLE, but `dom(age) = family` makes it total *on the family*. Every member has exactly one age; outsiders have none. _(source: L4-04, L4-09)_

```b
INITIALISATION
       family := { Grandad, Paul, Mary, Jim, Jane, Jill }  ||
       age    := { Grandad |-> 100, Paul |-> 41, Jim |-> 15, Jane |-> 11, Mary |-> 40, Jill |-> 4 }  ||
       sex    := { Paul |-> Male, Mary |-> Female, Jim |-> Male, Jane |-> Female, Jill |-> Female, Grandad |-> Male }
```

Each function is given as a set of maplets. Check: both have exactly the 6 family members as domain. _(source: L4-03)_

```b
report <-- HadBirthday( person ) =
   PRE person : PEOPLE
   THEN
       IF ( person : family )
       THEN age    := age <+ { person |-> (age(person) + 1) }  ||
            report := Success
       ELSE report := Error_NotAFamilyMember
       END
   END ;
```

The L4 birthday pattern: override one maplet. PRE only types the input; the IF reports an error for non-members instead of blocking. _(source: L4-14, L4-15)_

```b
report <-- PersonDies( person ) =
   PRE person : PEOPLE THEN
     IF person : family THEN
        family := family - {person} ||
        age := {person} <<| age ||
        sex := {person} <<| sex ||
        report := Success
     ELSE report := Error_NotAFamilyMember END
   END ;
```

One possible answer to the TO DO (not in the original file). Remove the person from the family **and** from the domains of age and sex, otherwise `dom(age) = family` breaks. _(source: L3-14)_

```b
report <-- HadABaby( mother, baby, babysex ) =
   PRE mother : PEOPLE & baby : PEOPLE & babysex : SEX THEN
     IF mother /: family THEN report := Error_NotAFamilyMember
     ELSIF sex(mother) = Male THEN report := Error_MalesCantHaveBabies
     ELSIF baby : family THEN report := Error_AlreadyUsedName
     ELSE family := family \/ {baby} ||
          age := age \/ {baby |-> 0} ||
          sex := sex \/ {baby |-> babysex} ||
          report := Success
     END
   END ;
```

One possible answer (not in the original file). ELSIF checks the error cases in order. Union is safe here because the baby isn't in the domain yet. _(source: L2-23)_

```b
answer <-- DoesAFamilyMemberHaveThisSex( ss ) =
   PRE ss : SEX THEN
     IF ss : ran(sex) THEN answer := Yes ELSE answer := No END
   END
```

One possible answer (not in the original file). `ran(sex)` is the set of sexes that actually occur in the family. _(source: L3-05)_
