/* Machines from the tutorials and the AtelierB workspace. Each chunk is a piece of the real file plus a plain explanation. */
const MACHINES = [
{ id: "student", name: "Student", file: "Tutorials and Exercises/Week 1 - Student.mch", img: "student", src: "L1-17",
  intro: R`Your week-1 warm-up: one student with a name and a mark, plus two yes/no questions.`,
  chunks: [
    { c: R`MACHINE
    Student`, n: R`The machine's name. The file must be called Student.mch.`, src: "L1-15" },
    { c: R`SETS NAMES={Alex, Bob, Charles}; MESSAGE={Yes, No}`, n: R`Two **enumerated** sets separated by «;». MESSAGE is the usual trick for returning Yes/No answers.`, src: "L2-05 L2-13" },
    { c: R`CONSTANTS
    passMark
PROPERTIES
    passMark: NAT & passMark=40`, n: R`A constant and its rules: it is a natural number, and it equals 40.`, src: "L2-09" },
    { c: R`VARIABLES
    name, mark
INVARIANT
    name:NAMES & mark: NAT & mark <=100`, n: R`The state is one name and one mark. The invariant types both and caps the mark at 100.`, src: "L2-12" },
    { c: R`INITIALISATION
    name:=Alex || mark:= 65`, n: R`Start state, with both assignments joined by «||».`, src: "L2-13" },
    { c: R`    result <--isPassed=
    IF mark>=passMark
    THEN
        result:= Yes
    ELSE
        result := No
    END;`, n: R`An output-only operation with no PRE. It always runs and answers Yes or No with an IF.`, src: "L2-20 L2-23" },
    { c: R`    result <--canVote(age)=
    PRE age : NAT1
    THEN
        IF age>=18
        THEN
            result:= Yes
        ELSE
            result:= No
        END
    END`, n: R`An input «age» with a precondition that types it, then an IF inside the body. Note this operation ignores the machine's state entirely.`, src: "L2-20" }
  ] },

{ id: "sets", name: "Sets", file: "Tutorials and Exercises/Week 2 - Sets.mch", img: "setsmch", src: "L2-04",
  intro: R`A tiny machine showing the two kinds of declared set side by side.`,
  chunks: [
    { c: R`SETS DAYS={Mon, Tue, Wed, Thu, Fri, Sat, Sun};// Enumerated set. Elements of set are known when declared
    COURSE// Deffered Set- when elements are not known`, n: R`«DAYS» is **enumerated** (we list every element). «COURSE» is **deferred** (just a name for now).`, src: "L2-05 L2-06" },
    { c: R`CONSTANTS
    weekday, weekend, SE, CS
PROPERTIES
    weekday<: DAYS & weekend <: DAYS & weekday ={Mon, Tue, Wed, Thu, Fri} & weekend= {Sat, Sun}
    & SE: COURSE & CS: COURSE`, n: R`«weekday» and «weekend» are **derived sets** (subsets of DAYS). «SE» and «CS» are constants that live in the deferred set, so we know at least these two courses exist. Nothing says SE ≠ CS, so they could be equal.`, src: "L2-07 L2-09" }
  ] },

{ id: "paperround", name: "PaperRound", file: "Tutorials and Exercises/Week 3 - PaperRound_complete.mch", img: "paperround", src: "PR-01",
  intro: R`The module's running example: a paper round that records which house numbers get a paper.`,
  chunks: [
    { c: R`SETS
    Answers = {YES, NO}`, n: R`A ready-made yes/no set for enquiry operations.`, src: "L2-05" },
    { c: R`VARIABLES
    houseNumbers
INVARIANT
    houseNumbers <: NAT1
INITIALISATION
    houseNumbers := {}`, n: R`The whole state is **one set of house numbers**. Every house number is ≥ 1 (NAT1), and it starts with nobody.`, src: "PR-02" },
    { c: R`addNewHouse( newHouse ) =
PRE
    newHouse : NAT1  &  newHouse /: houseNumbers
THEN
    houseNumbers := houseNumbers \/ { newHouse }
END;`, n: R`Precondition: a proper house number that isn't on the round yet. Body: add it with union. The test table checks inputs 1, 5, 10 (success) and 0, −1 (precondition failed).`, src: "PR-02 TT-01" },
    { c: R`numbHouses <-- howManyHouses =
BEGIN
    numbHouses := card( houseNumbers )
END;`, n: R`Output only, no input and no PRE. «card» counts the houses. (The PDF handout writes «ans :=» here, which wouldn't type-check; the .mch file has it right.)`, src: "PR-01" },
    { c: R`answer <-- getsPapers( houseNumber ) =
PRE
    houseNumber : NAT1 & houseNumber : houseNumbers
THEN
    answer := 1
END;`, n: R`Tutorial 2, Exercise 1.6. Because «houseNumber : houseNumbers» is in the PRE, this can only be called for houses that **do** get papers, so it always returns 1. Tutorial 3's «haspaper» improves this with an IF returning YES/NO.`, src: "T2-03" },
    { c: R`cancelPapers( houseNumber ) =
PRE
    houseNumber : NAT1  &  houseNumber : houseNumbers
THEN
    houseNumbers := houseNumbers - { houseNumber }
END`, n: R`Exercise 1.7, the mirror image of addNewHouse: the house must be on the round, and it is removed with set difference.`, src: "T2-03 L1-24" }
  ] },

{ id: "relations", name: "Relations (yours)", file: "AtelierB Workspace/W3/Relations.mch", img: "relationsmch", src: "L3-03",
  intro: R`Your own Week 3 practice machine: a relation between two enumerated sets.`,
  chunks: [
    { c: R`SETS
    BOYS= {Alex, Bob, Charles, David, Ethan, France};
    GIRLS= {Andrea, Susan, Lauren, Taylor, Janeeta, Shelshia}`, n: R`The **source** and **target** sets.`, src: "N3-01" },
    { c: R`VARIABLES
    relationship
INVARIANT
    relationship: BOYS <-> GIRLS`, n: R`The variable is typed as a relation, so any set of BOYS|->GIRLS pairs is allowed.`, src: "L3-03" },
    { c: R`INITIALISATION
    relationship:= {Alex|->Susan,Alex |-> Janeeta, Bob |-> Lauren, Charles |-> Shelshia, Ethan |-> Shelshia}`, n: R`Here «dom = {Alex, Bob, Charles, Ethan}» and «ran = {Susan, Janeeta, Lauren, Shelshia}». It is **not a function** (Alex has two), and its inverse isn't either (Shelshia has two).`, src: "L3-05 L4-03" }
  ] },

{ id: "favourites", name: "Favourites (yours)", file: "AtelierB Workspace/W4Lec/Favourites.mch", img: "favourites", src: "A4-01",
  intro: R`Your answer to the Week 4 lecture activity. It is mostly right, but there is one bug worth knowing about for the test.`,
  chunks: [
    { c: R`VARIABLES
    favColor
INVARIANT
    favColor: PEOPLE <-> COLOR
INITIALISATION
favColor := {Alex|->Red, Charles|->Blue, France |-> White}`, n: R`A relation, because a person may have several favourite colours or none.`, src: "L3-05" },
    { c: R`addFavorites(person, color)=
PRE person: PEOPLE & color : COLOR & person |-> color /:favColor
THEN
    favColor:= favColor \/ {person |-> color}
END;`, n: R`Adding a pair uses union. The precondition stops adding a pair that's already there.`, src: "L1-24" },
    { c: R`removeFavorites(person, color)=
PRE person: PEOPLE & color: COLOR & person |-> color:favColor
THEN
    favColor:= favColor - {person |-> color}
END;`, n: R`Removing one pair uses set difference. Relations are sets, so set operators work.`, src: "L3-24" },
    { c: R`removeAllFavorites(person)=
PRE person: PEOPLE & person : dom(favColor)
THEN
    favColor := {person} <<| favColor
END;`, n: R`Domain anti-restriction drops **every** pair whose left side is the person.`, src: "L3-14" },
    { c: R`output <-- getFavorite(person)=
PRE person: PEOPLE & person : dom(favColor)
THEN
    output:= favColor({person})
END`, n: R`**Bug:** «favColor({person})» uses round brackets (function application) with a set argument. You want the **relational image** with square brackets: «output := favColor[{person}]», which gives the set of that person's colours.`, src: "L3-11", bug: true }
  ] },

{ id: "noughts", name: "NoughtsCrosses", file: "Tutorials and Exercises/Week 4 - noughtsCrosses.mch", img: "noughts", src: "T4-01",
  intro: R`Noughts and crosses, using pairs for squares and sets of pairs for each player's marks.`,
  chunks: [
    { c: R`SETS
	Players = {Noughts, Crosses};
	Results = {Success, Failure}`, n: R`Two enumerated sets. Tutorial 4 adds an outcome set (Noughts win, Crosses win, Draw, Ongoing) and a «turn» variable.`, src: "T4-01" },
    { c: R`CONSTANTS
	Grid, winningSubsets
PROPERTIES
	Grid = (1..3)*(1..3) &`, n: R`The board is a **Cartesian product**: 9 squares written as pairs (row, column).`, src: "L2-10" },
    { c: R`	winningSubsets <: POW(Grid) &
	winningSubsets = { {1}*(1..3), {2}*(1..3), {3}*(1..3),
			(1..3)*{1}, (1..3)*{2}, (1..3)*{3},
			id(1..3), {1|->3, 2|->2, 3|->1}}`, n: R`Winning lines are **sets of squares**, so winningSubsets is a set of sets (inside POW(Grid)). Rows are «{r}*(1..3)», columns are «(1..3)*{c}», the main diagonal is «id(1..3)» and the other diagonal is listed by hand.`, src: "L3-10 L1-26" },
    { c: R`VARIABLES
	noughts, crosses
INVARIANT
	noughts <: Grid & crosses <: Grid & noughts /\ crosses = {}`, n: R`Each player owns a set of squares, and **no square belongs to both**.`, src: "L2-12" },
    { c: R`	res <-- placeNought(pp) =
	PRE
		pp : Grid
	THEN
		IF
			pp : noughts \/ crosses
		THEN
			res := Failure
		ELSE
			noughts := noughts \/ { pp } ||
			res := Success
		END
	END;`, n: R`PRE only checks the type. The IF **reports** Failure for a taken square instead of blocking the call. Checking "has someone won?" would be «#(w).(w : winningSubsets & w <: noughts)».`, src: "L2-23 L5-12" }
  ] },

{ id: "family", name: "Family", file: "Tutorials and Exercises/Week 5 - Tutorial 5 - Family.mch", img: "family", src: "T5-01",
  intro: R`Tutorial 5: functions in B. Each family member has an age and a sex, stored as partial functions whose domain is exactly the family.`,
  chunks: [
    { c: R`SETS
    PEOPLE = { Grandad, Paul, Jim, Mary, Ian, Jack, Jill, Jane, Bill, Joe } ;
    SEX =  { Male, Female } ;
    REPORT =  { Success, Error_NotAFamilyMember, Error_MalesCantHaveBabies, Error_AlreadyUsedName  } ;
    ANSWER =   { Yes, No}`, n: R`PEOPLE is every possible person (family or not). REPORT holds the messages operations can return.`, src: "L2-05" },
    { c: R`VARIABLES
    family, age, sex
INVARIANT
    family  <: PEOPLE     &
    age : PEOPLE +-> NAT   &  dom(age) = family  &
    sex : PEOPLE +-> SEX   &  dom(sex) = family`, n: R`Key idea: «age» is a **partial** function from PEOPLE, but «dom(age) = family» makes it total *on the family*. Every member has exactly one age; outsiders have none.`, src: "L4-04 L4-09" },
    { c: R`INITIALISATION
       family := { Grandad, Paul, Mary, Jim, Jane, Jill }  ||
       age    := { Grandad |-> 100, Paul |-> 41, Jim |-> 15, Jane |-> 11, Mary |-> 40, Jill |-> 4 }  ||
       sex    := { Paul |-> Male, Mary |-> Female, Jim |-> Male, Jane |-> Female, Jill |-> Female, Grandad |-> Male }`, n: R`Each function is given as a set of maplets. Check: both have exactly the 6 family members as domain.`, src: "L4-03" },
    { c: R`report <-- HadBirthday( person ) =
   PRE person : PEOPLE
   THEN
       IF ( person : family )
       THEN age    := age <+ { person |-> (age(person) + 1) }  ||
            report := Success
       ELSE report := Error_NotAFamilyMember
       END
   END ;`, n: R`The L4 birthday pattern: override one maplet. PRE only types the input; the IF reports an error for non-members instead of blocking.`, src: "L4-14 L4-15" },
    { c: R`report <-- PersonDies( person ) =
   PRE person : PEOPLE THEN
     IF person : family THEN
        family := family - {person} ||
        age := {person} <<| age ||
        sex := {person} <<| sex ||
        report := Success
     ELSE report := Error_NotAFamilyMember END
   END ;`, n: R`One possible answer to the TO DO (not in the original file). Remove the person from the family **and** from the domains of age and sex, otherwise «dom(age) = family» breaks.`, src: "L3-14", own: true },
    { c: R`report <-- HadABaby( mother, baby, babysex ) =
   PRE mother : PEOPLE & baby : PEOPLE & babysex : SEX THEN
     IF mother /: family THEN report := Error_NotAFamilyMember
     ELSIF sex(mother) = Male THEN report := Error_MalesCantHaveBabies
     ELSIF baby : family THEN report := Error_AlreadyUsedName
     ELSE family := family \/ {baby} ||
          age := age \/ {baby |-> 0} ||
          sex := sex \/ {baby |-> babysex} ||
          report := Success
     END
   END ;`, n: R`One possible answer (not in the original file). ELSIF checks the error cases in order. Union is safe here because the baby isn't in the domain yet.`, src: "L2-23", own: true },
    { c: R`answer <-- DoesAFamilyMemberHaveThisSex( ss ) =
   PRE ss : SEX THEN
     IF ss : ran(sex) THEN answer := Yes ELSE answer := No END
   END`, n: R`One possible answer (not in the original file). «ran(sex)» is the set of sexes that actually occur in the family.`, src: "L3-05", own: true }
  ] },

{ id: "stack", name: "Stack (Lecture 7)", file: "Lecture 7, slides 14–16", img: "stack", src: "L7-14",
  intro: R`The lecture's sequence example: a stack of natural numbers, with the back of the sequence as the top.`,
  chunks: [
    { c: R`MACHINE Stack
SETS
    ANSWER = { Yes, No }
VARIABLES
    stack
INVARIANT
    stack : seq( NAT )
INITIALISATION
    stack := []`, n: R`The state is one sequence, starting empty.`, src: "L7-14" },
    { c: R`res <-- isEmpty =
    IF stack = []
    THEN res := Yes
    ELSE res := No
    END;`, n: R`Compare with the empty sequence «[]».`, src: "L7-15" },
    { c: R`push(num) =
    PRE num : NAT
    THEN stack := stack <- num
    END;`, n: R`Append at the back, which is the top.`, src: "L7-16" },
    { c: R`res <-- pop =
    PRE stack /= []
    THEN stack := front(stack) ||
         res := last(stack)
    END`, n: R`Only when non-empty. Both sides of «||» read the **old** stack, so res gets the item being removed.`, src: "L7-16" }
  ] }
];
