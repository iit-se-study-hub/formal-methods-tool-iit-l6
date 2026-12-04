## Practice machines (Read the code)

### SchoolQuiz.mch

```b
/* SchoolQuiz: a second practice machine for the "Read the code" tab.
 * 9 students are enrolled into 3 houses of 3, one house at a time.
 * Quiz rounds are drawn between students from different houses (at most 4 each),
 * then played in the order they were drawn. The more skilled student always wins.
 */
MACHINE
    SchoolQuiz

SETS
    STUDENTS = {Amal, Bina, Chen, Dara, Eli, Fay, Gus, Hana, Ivo};
    HOUSES = {oak, ash, elm};
    STAGES = {enrolment, drawing, quizzing};
    NOTES = {done, housesReady, failed, wrongStage, houseFull, notThree, alreadyIn, sameHouse, repeatRound, busyStudent}

CONSTANTS
    skill

PROPERTIES
    skill : STUDENTS >->> 1..9 &
    skill = {Amal |-> 1, Bina |-> 2, Chen |-> 3, Dara |-> 4, Eli |-> 5,
             Fay |-> 6, Gus |-> 7, Hana |-> 8, Ivo |-> 9}

DEFINITIONS
    membersIn(hh) == houseOf~[{hh}];
    roundsOf(ss) == card({ii | ii : dom(rounds) & rounds(ii) : ({ss} * STUDENTS) \/ (STUDENTS * {ss})})

VARIABLES
    stage, houseOf, rounds, points, housePoints

INVARIANT
    stage : STAGES &
    houseOf : STUDENTS +-> HOUSES &
    rounds : seq(STUDENTS * STUDENTS) &
    points : STUDENTS --> 0..4 &
    housePoints : HOUSES --> 0..12 &
    !(hh).(hh : HOUSES => card(membersIn(hh)) <= 3) &
    ran(rounds) <: {s1, s2 | s1 : dom(houseOf) & s2 : dom(houseOf) & houseOf(s1) /= houseOf(s2)} &
    !(ss).(ss : STUDENTS => roundsOf(ss) <= 4) &
    (stage /= enrolment => dom(houseOf) = STUDENTS)

INITIALISATION
    stage := enrolment ||
    houseOf := {} ||
    rounds := [] ||
    points := STUDENTS * {0} ||
    housePoints := HOUSES * {0}

OPERATIONS
    note <-- enrol(hh, group) =
    PRE
        hh : HOUSES & group : POW(STUDENTS)
    THEN
        IF stage /= enrolment THEN
            note := wrongStage
        ELSIF membersIn(hh) /= {} THEN
            note := houseFull
        ELSIF card(group) /= 3 THEN
            note := notThree
        ELSIF group /\ dom(houseOf) /= {} THEN
            note := alreadyIn
        ELSIF card(dom(houseOf)) = 6 THEN
            houseOf := houseOf \/ (group * {hh}) ||
            stage := drawing ||
            note := housesReady
        ELSE
            houseOf := houseOf \/ (group * {hh}) ||
            note := done
        END
    END;

    note <-- addRound(s1, s2) =
    PRE
        s1 : STUDENTS & s2 : STUDENTS
    THEN
        IF stage /= drawing THEN
            note := wrongStage
        ELSIF houseOf(s1) = houseOf(s2) THEN
            note := sameHouse
        ELSIF (s1 |-> s2) : ran(rounds) or (s2 |-> s1) : ran(rounds) THEN
            note := repeatRound
        ELSIF roundsOf(s1) = 4 or roundsOf(s2) = 4 THEN
            note := busyStudent
        ELSE
            rounds := rounds <- (s1 |-> s2) ||
            note := done
        END
    END;

    note <-- cancelLast =
    BEGIN
        IF stage /= drawing THEN
            note := wrongStage
        ELSIF rounds = [] THEN
            note := failed
        ELSE
            rounds := front(rounds) ||
            note := done
        END
    END;

    note <-- startQuiz =
    BEGIN
        IF stage /= drawing THEN
            note := wrongStage
        ELSIF !(ss).(ss : STUDENTS => roundsOf(ss) = 4) THEN
            stage := quizzing ||
            note := done
        ELSE
            note := failed
        END
    END;

    note <-- playRound =
    BEGIN
        IF stage /= quizzing or rounds = [] THEN
            note := failed
        ELSE
            LET s1, s2 BE
                s1 = prj1(STUDENTS, STUDENTS)(first(rounds)) &
                s2 = prj2(STUDENTS, STUDENTS)(first(rounds))
            IN
                IF skill(s1) < skill(s2) THEN
                    points(s1) := points(s1) + 1 ||
                    housePoints(houseOf(s1)) := housePoints(houseOf(s1)) + 1
                ELSE
                    points(s2) := points(s2) + 1 ||
                    housePoints(houseOf(s2)) := housePoints(houseOf(s2)) + 1
                END ||
                rounds := tail(rounds) ||
                note := done
            END
        END
    END;

    newTerm =
    PRE
        stage = quizzing & rounds = []
    THEN
        stage := enrolment ||
        houseOf := {} ||
        points := STUDENTS * {0} ||
        housePoints := HOUSES * {0}
    END;

    pts <-- houseTable(hh) =
    PRE
        hh : HOUSES
    THEN
        pts := membersIn(hh) <| points
    END
END
```

**Line by line:**

- `houseOf : STUDENTS +-> HOUSES` (INVARIANT) — Each student is in at most one house, and before enrolment a student may have none.
  - `houseOf` = which house each student is in; `:` = has the type; `STUDENTS` = inputs: the 9 students; `+->` = partial function: each student is in at most one house, and may have none yet; `HOUSES` = outputs: the 3 houses
- `skill : STUDENTS >->> 1..9` (PROPERTIES) — Every student has their own skill number from 1 to 9, with no two students sharing one.
  - `skill` = the fixed skill ranking (1 = most skilled); `:` = has the type; `STUDENTS` = inputs: the 9 students; `>->>` = bijection: every student gets exactly one number, and every number is used exactly once; `1..9` = the numbers 1 to 9
- `membersIn(hh) == houseOf~[{hh}]` (DEFINITIONS) — membersIn(hh) is a shortcut for: all the students whose house is hh.
  - `membersIn(hh)` = the nickname being made. hh is the house you give it, e.g. membersIn(oak); `==` = means: wherever you write the nickname on the left, B uses the formula on the right; `houseOf~` = houseOf flipped round. houseOf goes student → house; the flipped table goes house → student; `[{hh}]` = look up house hh in the flipped table and collect every student listed under it
- `points := STUDENTS * {0}` (INITIALISATION) — Every student's points become 0: STUDENTS * {0} is {Amal↦0, Bina↦0, …, Ivo↦0}.
  - `points` = each student's points; `:=` = becomes. This CHANGES the variable (one = would only ask a question); `STUDENTS` = all 9 students; `*` = pair everything on the left with everything on the right. Not multiplication here; `{0}` = a set with just 0 in it
- `ELSIF group /\ dom(houseOf) /= {} THEN` (enrol) — If anyone in the new group already has a house, the note is alreadyIn.
  - `ELSIF` = otherwise, if this is true …; `group /\ dom(houseOf)` = the students who are in BOTH the new group and the list of students who already have a house (/\ = in both; dom(houseOf) = everyone with a house); `/= {}` = is not empty: at least one such student exists; `THEN` = … then the note is alreadyIn
- `ELSIF card(dom(houseOf)) = 6 THEN` (enrol) — If 6 students already have a house, this group fills the third house, so enrolment is finished.
  - `ELSIF` = otherwise, if this is true …; `card(dom(houseOf))` = how many students already have a house (dom = everyone with a house, card = how many); `= 6` = is exactly 6: two houses are already full; `THEN` = … then this group fills the last house, and enrolment is finished
- `rounds := rounds <- (s1 |-> s2)` (addRound) — The new round s1 ↦ s2 is added to the end of the list, so the newest round is always last.
  - `rounds` = the list of quiz rounds; `:=` = becomes; `rounds` = the old list; `<-` = add to the END of the list; `(s1 |-> s2)` = the pair s1 ↦ s2: one round
- `rounds := front(rounds)` (cancelLast) — The newest round (the last one) is removed.
  - `rounds` = the list of quiz rounds; `:=` = becomes; `front` = the list WITHOUT its last item; `(rounds)` = applied to the current list of rounds
- `!(ss).(ss : STUDENTS => roundsOf(ss) <= 4)` (INVARIANT) — Every student is in at most 4 rounds, in every state.
  - `!(ss).(ss : STUDENTS =>` = for every student ss (any of the 9), it must be true that …; `roundsOf(ss)` = … the number of rounds ss is in (a nickname from DEFINITIONS) …; `<= 4)` = … is at most 4
- `pts := membersIn(hh) <| points` (houseTable) — The output becomes the points of only the students in house hh, e.g. {Amal↦4, Dara↦2, Gus↦0} for oak.
  - `pts` = the operation's output; `:=` = becomes (the output is set); `membersIn(hh)` = the students in house hh (a nickname from DEFINITIONS); `<|` = keep only the pairs whose LEFT side (the student) is in this set; `points` = every student's points, e.g. {Amal↦4, Bina↦4, …}

**Worked run (state after each call):**

- **enrol(oak, {Amal, Dara, Gus})** — before: Nobody has a house yet. stage = enrolment.
- **enrol(ash, {Amal, Eli, Hana})** — before: oak = {Amal, Dara, Gus}. stage = enrolment. Amal is in the new group by mistake.
- **enrol(elm, {Chen, Fay, Ivo})** — before: oak = {Amal, Dara, Gus} and ash = {Bina, Eli, Hana}. stage = enrolment.
- **addRound(Amal, Chen)** — before: All three houses are full. stage = drawing. rounds = [Amal ↦ Eli].
- **cancelLast** — before: stage = drawing. rounds = [Amal ↦ Eli, Amal ↦ Chen].
- **addRound(Bina, Amal)** — before: stage = drawing. Amal's 4 rounds are drawn: rounds = [Amal ↦ Eli, Amal ↦ Chen, Amal ↦ Fay, Amal ↦ Hana].
- **startQuiz** — before: stage = drawing. All 18 rounds are drawn, 6 between each pair of houses.
- **playRound** — before: stage = quizzing. first(rounds) = Amal ↦ Eli. Amal (skill 1, oak) and Eli (skill 5, ash) both have 0 points.
- **playRound** — before: Amal has won her 4 rounds (oak 4). first(rounds) = Dara ↦ Bina. Dara (skill 4, oak) and Bina (skill 2, ash) both have 0 points.
- **newTerm** — before: stage = quizzing. All 18 rounds have been played, so rounds = []. Points: Amal 4, Dara 2, Gus 0 (oak 6); Bina 4, Eli 3, Hana 1 (ash 8); Chen 2, Fay 2, Ivo 0 (elm 4).
- **houseTable(oak)** — before: All 18 rounds have been played: Amal 4, Dara 2, Gus 0 (oak); Bina 4, Eli 3, Hana 1 (ash); Chen 2, Fay 2, Ivo 0 (elm).
