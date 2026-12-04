/* Practice drill as multiple choice: four options for each question in DRILL (data-drill.js), in the same order.
   The first option is the right one (the order is shuffled on screen); the other three are common mistakes.
   After answering, the drill shows DRILL[i].a, the full worked answer. «…» shows as code. */
const DRILL_MCQ = [
  /* 0 */ ["5 · «{2,4}» · «{1,2,4,6,7,9,10}» · «{2,3,5,6,8}»", "5 · «{2,4,6}» · «{1,2,4,6,7,9,10}» · «{2,3,5,6,8}»", "5 · «{2,4}» · «{4}» · «{2,3,5,6,8}»", "4 · «{2,4}» · «{1,2,4,6,7,9,10}» · «{9,10}»"],
  /* 1 */ ["8 subsets: «{}, {2}, {4}, {6}, {2,4}, {2,6}, {4,6}, {2,4,6}»", "7 subsets: «{2}, {4}, {6}, {2,4}, {2,6}, {4,6}, {2,4,6}» (no empty set)", "3 subsets: «{2}, {4}, {6}»", "9 subsets: every pair «x |-> y» with x and y in C"],
  /* 2 */ ["T, T, T, F, F, T", "T, T, T, F, T, T", "T, F, T, F, F, T", "T, T, F, T, F, F"],
  /* 3 */ ["«{x | x : NAT & x < 20 & x mod 2 = 0}»", "«{x | x : NAT & x < 20 & x mod 2 = 1}»", "«{x | x : NAT & x <= 20 & x / 2 = 0}»", "«{x | x : NAT & x < 20 or x mod 2 = 0}»"],
  /* 4 */ ["«B /\\ C = {4,6}» · «A - B = {1,3,5,7,9}»", "«B /\\ C = {2,3,4,5,6,8,10}» · «A - B = {1,3,5,7,9}»", "«B /\\ C = {4,6}» · «A - B = {2,4,6,8,10}»", "«B /\\ C = {3,5}» · «A - B = {1,3,5,7,9}»"],
  /* 5 */ ["20", "9", "5", "4"],
  /* 6 */ ["2", "7", "9", "20"],
  /* 7 */ ["16", "8", "4", "15"],
  /* 8 */ ["«{31}» · «{33,52,72,13}» · 6 · 2", "«{31}» · «{33,52,72,13}» · 7 · 6", "«{21,31,33,52,72,13}» · «{33,52,72,13}» · 6 · 2", "«{31}» · «{21}» · 6 · 2"],
  /* 9 */ ["«M = {0,3,6,9,12,15}» · «N = {1,3,5,7,9,11,13,15}»", "«M = {3,6,9,12,15}» · «N = {1,3,5,7,9,11,13,15}»", "«M = {0,3,6,9,12,15}» · «N = {0,2,4,6,8,10,12,14}»", "«M = {0,3,6,9,12}» · «N = {1,3,5,7,9,11,13}»"],
  /* 10 */ ["(a) True · (b) False · (c) False", "(a) True · (b) True · (c) False", "(a) False · (b) False · (c) True", "(a) True · (b) False · (c) True"],
  /* 11 */ ["(d) False · (e) True", "(d) True · (e) True", "(d) False · (e) False", "(d) True · (e) False"],
  /* 12 */ ["At least 4 vehicles, fewer spots than vehicles, and a queue of at most 3 × the spots", "At most 4 vehicles, more spots than vehicles, and a queue of at most 3 × the spots", "At least 4 vehicles, fewer spots than vehicles, and a queue of exactly 3 × the spots", "Exactly 4 vehicles, the spots can be 0, and a queue of at most 3 vehicles"],
  /* 13 */ ["Parked and waiting cars are vehicles, never both at once, and each group stays within its limit", "Every vehicle must be either parked or waiting, and each group stays within its limit", "A vehicle can be parked and waiting at the same time, as long as both stay within their limits", "The number parked must equal the spots, and the waiting queue must always be full"],
  /* 14 */ ["«availableBooks <: BOOKS & borrowedBooks <: BOOKS & availableBooks /\\ borrowedBooks = {}»", "«availableBooks : BOOKS & borrowedBooks : BOOKS & availableBooks = borrowedBooks»", "«availableBooks <: BOOKS & borrowedBooks <: BOOKS & availableBooks \\/ borrowedBooks = {}»", "«availableBooks <: BOOKS & borrowedBooks = {} & availableBooks /\\ BOOKS = {}»"],
  /* 15 */ ["«PRE bb : availableBooks THEN availableBooks := availableBooks - {bb} || borrowedBooks := borrowedBooks \\/ {bb} END»", "«PRE bb : borrowedBooks THEN availableBooks := availableBooks - {bb} || borrowedBooks := borrowedBooks \\/ {bb} END»", "«PRE bb : availableBooks THEN availableBooks := availableBooks \\/ {bb} || borrowedBooks := borrowedBooks - {bb} END»", "«PRE bb : availableBooks THEN borrowedBooks := borrowedBooks \\/ {bb} END»"],
  /* 16 */ ["«nn <-- noOfBooksBorrowed = BEGIN nn := card(borrowedBooks) END»", "«noOfBooksBorrowed(nn) = BEGIN nn := card(borrowedBooks) END»", "«nn <-- noOfBooksBorrowed = BEGIN nn := borrowedBooks END»", "«nn <-- noOfBooksBorrowed = BEGIN nn := card(availableBooks) END»"],
  /* 17 */ ["«answer <-- getsPapers(houseNumber) = PRE houseNumber : houseNumbers THEN answer := 1 END»", "«getsPapers(houseNumber) = PRE houseNumber : houseNumbers THEN houseNumbers := {1} END»", "«answer <-- getsPapers(houseNumber) = PRE houseNumber /: houseNumbers THEN answer := 1 END»", "«answer <-- getsPapers(houseNumber) = BEGIN answer := card(houseNumbers) END»"],
  /* 18 */ ["«PRE houseNumber : houseNumbers THEN houseNumbers := houseNumbers - {houseNumber} END»", "«PRE houseNumber : houseNumbers THEN houseNumbers := houseNumbers \\/ {houseNumber} END»", "«PRE houseNumber /: houseNumbers THEN houseNumbers := houseNumbers - {houseNumber} END»", "«PRE houseNumber : houseNumbers THEN houseNumbers := {} END»"],
  /* 19 */ ["The PRE fails (0 isn't in NAT1), so the state stays «{1,5,10}»", "0 is added, so the state becomes «{0,1,5,10}»", "The PRE holds, but add does nothing for 0, so it stays «{1,5,10}»", "The invariant breaks, so ProB reports a violation"],
  /* 20 */ ["«magazines <: houseNumbers»", "«houseNumbers <: magazines»", "«magazines : houseNumbers»", "«magazines /\\ houseNumbers = {}»"],
  /* 21 */ ["INVARIANT «card(houseNumbers) <= 10», and PRE «card(houseNumbers) < 10» in addNewHouse", "INVARIANT «card(houseNumbers) < 10», and PRE «card(houseNumbers) <= 10» in addNewHouse", "Only PRE «card(houseNumbers) <= 10» in addNewHouse, with no invariant change", "INVARIANT «card(houseNumbers) = 10», so there are always exactly 10 houses"],
  /* 22 */ ["«favColor := {person} <<| favColor»", "«favColor := {person} <| favColor»", "«favColor := favColor |>> {person}»", "«favColor := favColor - {person}»"],
  /* 23 */ ["«cc := favColor[{person}]»", "«cc := favColor(person)»", "«cc := favColor~[{person}]»", "«cc := {person} <<| favColor»"],
  /* 24 */ ["«pp := favColor~[{color}]»", "«pp := favColor[{color}]»", "«pp := favColor(color)»", "«pp := ran(favColor |> {color})»"],
  /* 25 */ ["«favColor := favColor <+ {person |-> color}»", "«favColor := {person |-> color} <+ favColor»", "«favColor := favColor \\/ {person |-> color}»", "«favColor := {person} <<| {person |-> color}»"],
  /* 26 */ ["«mm := favColor |> colors»", "«mm := colors <| favColor»", "«mm := favColor |>> colors»", "«mm := favColor[colors]»"],
  /* 27 */ ["«dom = {Alice, Bob, Diane}» · «ran = {Black, Green, Blue}»", "«dom = {Alice, Bob, Carl, Diane}» · «ran = {Black, Green, Blue}»", "«dom = {Black, Green, Blue}» · «ran = {Alice, Bob, Diane}»", "«dom = {Alice, Bob, Diane}» · «ran = {Black, White, Red, Green, Blue}»"],
  /* 28 */ ["«grandparent = parent ; parent» · «sibling = parent ; parent~»", "«grandparent = parent ; parent~» · «sibling = parent ; parent»", "«grandparent = parent \\/ parent» · «sibling = parent /\\ parent~»", "«grandparent = parent~ ; parent~» · «sibling = parent~»"],
  /* 29 */ ["«(plaintiffs ; attorney) /\\ (defendants ; attorney) = {}»", "«(plaintiffs ; attorney) \\/ (defendants ; attorney) = {}»", "«(plaintiffs /\\ defendants) ; attorney /= {}»", "«plaintiffs ; attorney = defendants ; attorney»"],
  /* 30 */ ["A function (one owner per car), not injective and not surjective", "Not a function, because one car can have many owners", "A bijection: every car has exactly one owner and every person one car", "An injective function, because no one can own two cars"],
  /* 31 */ ["No: one parent can have several children", "Yes, a total function: every parent has a child", "Yes, but only partial: some people have no children", "No, but its inverse «child~» is a function"],
  /* 32 */ ["A total function, not injective and not surjective", "A total, injective function: no two people share a mother", "Not a function, because a person can have two mothers", "A bijection between people and their mothers"],
  /* 33 */ ["Total and not injective; surjective only if every date is used", "Partial, because some people don't know their birthday", "Total and injective: no two people share a birthday", "Not a function, because one person can celebrate many birthdays"],
  /* 34 */ ["«f;g» stays total, because f never reaches d", "«f;g» stops being total, because g no longer is", "«f;g» becomes injective but stops being surjective", "«f;g» is no longer a function at all"],
  /* 35 */ ["Where the domains overlap, the right-hand function wins", "Where the domains overlap, the left-hand function wins", "They're always equal, because override is symmetric", "«f <+ g» only keeps the pairs that are in both f and g"],
  /* 36 */ ["Yes: it is reflexive, symmetric and transitive", "No: it isn't antisymmetric", "No: it isn't reflexive", "Only when A has an even number of elements, so not here"],
  /* 37 */ ["No: «(3,3)» is missing, and it isn't transitive either", "Yes: it is reflexive, symmetric and transitive, so it's fine", "No: it isn't symmetric", "No: but only because «(3,2)» is missing"],
  /* 38 */ ["No: it's reflexive and symmetric, but not transitive", "Yes: it's reflexive, symmetric and transitive as it stands", "No: it's transitive, but it isn't reflexive", "No: it's reflexive, but it isn't symmetric"],
  /* 39 */ ["T,T → T · T,F → F · F,T → T · F,F → T", "T,T → T · T,F → F · F,T → F · F,F → F", "T,T → T · T,F → F · F,T → F · F,F → T", "T,T → T · T,F → T · F,T → T · F,F → F"],
  /* 40 */ ["Satisfiable: B = T, C = T, D = T, and A can be anything", "Unsatisfiable, because setting B = T forces a contradiction", "Satisfiable, but only with A = T and B = F", "Satisfiable, but only when every variable is false"],
  /* 41 */ ["If y divides x, then x ≥ y. True", "If y divides x, then x ≥ y. False", "If x divides y, then x ≥ y. True", "Every x is divisible by every y. False"],
  /* 42 */ ["True, for example x = 1, y = 1", "False: no such x and y exist", "True, but only for x = 2, y = 3", "False, because x mod y can't be 0"],
  /* 43 */ ["«!(yy).(yy:BB => #(xx).(xx:AA & (xx,yy):ff))»", "«#(yy).(yy:BB & !(xx).(xx:AA => (xx,yy):ff))»", "«!(xx).(xx:AA => #(yy).(yy:BB & (xx,yy):ff))»", "«!(yy).(yy:BB => !(xx).(xx:AA => (xx,yy):ff))»"],
  /* 44 */ ["The prj1 values differ by ≤ 1 and the prj2 values differ by ≤ 1", "The prj1 values must be equal, and the prj2 values differ by ≤ 1", "Only one of the prj1 or prj2 values needs to differ by ≤ 1", "prj1 + prj2 of pp and of qq differ by at most 1"],
  /* 45 */ ["«symmetric(RR) == (RR \\/ RR~)»", "«symmetric(RR) == (RR /\\ RR~)»", "«symmetric(RR) == (RR ; RR~)»", "«symmetric(RR) == RR~»"],
  /* 46 */ ["blue · red · red", "green · red · red", "blue · red · blue", "red · green · red"],
  /* 47 */ ["«((s /|\\ 2) <- 3) ^ (s \\|/ 2)»", "«((s /|\\ 3) <- 3) ^ (s \\|/ 3)»", "«(s /|\\ 2) ^ (s \\|/ 2) <- 3»", "«s \\/ {3 |-> 3}»"],
  /* 48 */ ["The union could map one position to two values, so it isn't a function", "«\\/» only works on sets of numbers, not on sequences", "The union always drops the last element of the second sequence it joins", "«\\/» joins the two sequences in reverse order"],
  /* 49 */ ["«PRE stack /= [] THEN stack := front(stack) || res := last(stack) END»", "«PRE stack /= [] THEN stack := tail(stack) || res := first(stack) END»", "«PRE stack = [] THEN stack := front(stack) || res := last(stack) END»", "«BEGIN stack := front(stack) || res := last(front(stack)) END»"]
];

/* Labels for options that answer several parts at once, by question index: the option text is split on `sep`
   (default " · ") and each piece is shown next to the expression it answers, e.g. "card(B) = 5". */
const DRILL_LABELS = {
  0: { parts: ["card(B)", "C /\\ 1..5", "B \\/ C", "A - B"] },
  2: { sep: ", ", parts: ["5 : D", "4 : B", "A <: D", "B <: A", "C <<: B", "{2,4} : POW(C)"] },
  8: { parts: ["Prime /\\ Odd", "Odd - Prime", "card(Prime \\/ Odd)", "card({Prime, Odd})"] },
  46: { parts: ["colSequence(4)", "first", "last"] }
};
