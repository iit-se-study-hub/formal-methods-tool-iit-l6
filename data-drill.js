/* Practice drill. src = where the question is; see = lecture slide that backs the answer.
   own: true marks answers worked out here because the sheet gives none. */
const DRILL = [
  /* Lecture 1 in-class set exercise */
  { topic: "setops", src: "L1-29", see: "L1-24", own: true, q: R`A = 1..8,
B = {1,4,7,9,10},
C = {2,4,6},
D = 1..12.

Evaluate
  card(B),
  C /\ 1..5,
  B \/ C and
  A - B.`, a: R`«card(B) = 5» · «C /\ 1..5 = {2,4}» · «B \/ C = {1,2,4,6,7,9,10}» · «A - B = {2,3,5,6,8}».` },
  { topic: "setdefs", src: "L1-29", see: "L1-26", own: true, q: R`C = {2,4,6}.

List «POW(C)».`, a: R`2³ = 8 subsets: «{}, {2}, {4}, {6}, {2,4}, {2,6}, {4,6}, {2,4,6}».` },
  { topic: "setops", src: "L1-29", see: "L1-25", own: true, q: R`A = 1..8,
B = {1,4,7,9,10},
C = {2,4,6},
D = 1..12.

True or false:
  5 : D,
  4 : B,
  A <: D,
  B <: A,
  C <<: B,
  {2,4} : POW(C).`, a: R`«5 : D» **T** · «4 : B» **T** · «A <: D» **T** (1..8 inside 1..12) · «B <: A» **F** (9, 10 not in A) · «C <<: B» **F** (2 and 6 not in B) · «{2,4} : POW(C)» **T** ({2,4} is a subset of C).` },
  { topic: "setdefs", src: "L1-29", see: "L1-26", own: true, q: R`Using set comprehension, define the even numbers less than 20.`, a: R`«{x | x : NAT & x < 20 & x mod 2 = 0}».` },

  /* Weekly ICT 1 */
  { topic: "setops", src: "Q1-01", see: "L1-24", q: R`A = 1..10,
B = {2,4,6,8,10},
C = {3,4,5,6}.

Evaluate
  B /\ C and
  A - B.`, a: R`«B /\ C = {4,6}» · «A - B = {1,3,5,7,9}».` },
  { topic: "setdefs", src: "Q1-01", see: "L1-26", q: R`B = {2,4,6,8,10},
C = {3,4,5,6}.

What is «card(B * C)»?`, a: R`5 × 4 = **20** pairs. The size of a product is the product of the sizes.` },
  { topic: "sets", src: "Q1-02", see: "L1-23", q: R`B = {2,4,6,8,10},
C = {3,4,5,6}.

What is «card({B, C})»?`, a: R`**2**. The set has two elements, and each element happens to be a set.` },
  { topic: "setdefs", src: "Q1-02", see: "L1-26", q: R`C = {3,4,5,6}.

How many elements does «POW(C)» have?
List a few.`, a: R`2⁴ = **16**: «{}, {3}, {4}, {5}, {6}, {3,4}, …, {3,4,5,6}».` },
  { topic: "setops", src: "Q1-01", see: "L1-24", q: R`Prime = {21,31},
Odd = {31,33,52,72,13}.

Evaluate
  Prime /\ Odd,
  Odd - Prime,
  card(Prime \/ Odd),
  card({Prime, Odd}).`, a: R`«{31}» · «{33,52,72,13}» · **6** («{21,31,33,52,72,13}») · **2**.` },

  /* Weekly ICT 2 */
  { topic: "setdefs", src: "Q2-01", see: "L1-26", q: R`M = {x | x:NAT & x<=15 & x mod 3 = 0},
N = {y | y:NAT & y<=15 & y mod 2 = 1}.

List M and N.`, a: R`«M = {0,3,6,9,12,15}» (0 counts, NAT starts at 0) · «N = {1,3,5,7,9,11,13,15}».` },
  { topic: "setops", src: "Q2-01", see: "L1-25", q: R`M = {x | x:NAT & x<=15 & x mod 3 = 0},
N = {y | y:NAT & y<=15 & y mod 2 = 1}.

True or false:
  (a) min(M) < max(N)
  (b) inter(P) = {4} for P = {{2,4},{4,6,8},{8,10,12}}
  (c) (3 : M) & (3 /: N)`, a: R`(a) **True**: «0 < 15». (b) **False**: nothing is in all three sets, so «inter(P) = {}». (c) **False**: «3 : M», but «3 : N» too, so «3 /: N» fails.` },
  { topic: "setops", src: "Q2-01", see: "L1-25", q: R`M = {x | x:NAT & x<=15 & x mod 3 = 0},
N = {y | y:NAT & y<=15 & y mod 2 = 1}.

True or false:
  (d) min(M) = min(N) or 3..9 <: N \/ M
  (e) (M - N) /= (N - M)`, a: R`(d) **False**: «0 /= 1», and 4 and 8 are missing from «N \/ M». (e) **True**: «M - N = {0,6,12}» and «N - M = {1,5,7,11,13}».` },

  /* Weekly ICT 3 */
  { topic: "variables", src: "Q3-01", see: "L2-13", q: R`ParkingLot PROPERTIES:
  «4 <= card(VEHICLES) &»
  «MaxParkingSpots : NAT1 &»
  «MaxParkingSpots < card(VEHICLES) &»
  «QueueLimit : NAT1 &»
  «QueueLimit <= MaxParkingSpots * 3»

In plain English?`, a: R`There are at least four vehicles. The number of parking spots is less than the number of vehicles. The queue can hold at most three times as many vehicles as there are spots.` },
  { topic: "states", src: "Q3-01", see: "L2-15", q: R`ParkingLot INVARIANT:
  «parkedVehicles <: VEHICLES &»
  «waitingQueue <: VEHICLES &»
  «parkedVehicles /\ waitingQueue = {} &»
  «card(parkedVehicles) <= MaxParkingSpots &»
  «card(waitingQueue) <= QueueLimit»

In plain English?`, a: R`Parked and waiting vehicles are both drawn from VEHICLES. No vehicle is parked **and** waiting at once. Parked vehicles never exceed the spots. The queue never exceeds its limit.` },

  /* Lecture 2 exercise */
  { topic: "operations", src: "X2-01", see: "L2-20", own: true, q: R`availableBooks : POW(BOOKS),
borrowedBooks : POW(BOOKS).

LibraryManagement: write the invariant for «availableBooks» and «borrowedBooks».`, a: R`«availableBooks <: BOOKS & borrowedBooks <: BOOKS & availableBooks /\ borrowedBooks = {}». Initialise with «availableBooks := BOOKS || borrowedBooks := {}».` },
  { topic: "operations", src: "X2-01", see: "L2-20", own: true, q: R`availableBooks : POW(BOOKS),
borrowedBooks : POW(BOOKS).

LibraryManagement: write «borrowBook».`, a: R`«borrowBook(bb) = PRE bb : BOOKS & bb : availableBooks THEN availableBooks := availableBooks - {bb} || borrowedBooks := borrowedBooks \/ {bb} END». It needs a parameter, and the precondition stops you borrowing a book that's already out.` },
  { topic: "operations", src: "X2-01", see: "L2-20", own: true, q: R`availableBooks : POW(BOOKS),
borrowedBooks : POW(BOOKS).

LibraryManagement: write «noOfBooksBorrowed».`, a: R`«nn <-- noOfBooksBorrowed = BEGIN nn := card(borrowedBooks) END». No input parameter, one output.` },

  /* Tutorial 2 / PaperRound */
  { topic: "operations", src: "T2-03", see: "L2-20", q: R`houseNumbers : POW(NAT1).

PaperRound Exercise 1.6:
add «ans <-- getsPapers(houseNumber)» that outputs 1 if the house gets papers.`, a: R`From PaperRound_complete.mch: «answer <-- getsPapers(houseNumber) = PRE houseNumber : NAT1 & houseNumber : houseNumbers THEN answer := 1 END».` },
  { topic: "operations", src: "T2-03", see: "L2-20", q: R`houseNumbers : POW(NAT1).

PaperRound Exercise 1.7: add «cancelPapers(houseNumber)».`, a: R`«cancelPapers(houseNumber) = PRE houseNumber : NAT1 & houseNumber : houseNumbers THEN houseNumbers := houseNumbers - {houseNumber} END». It is the opposite of addNewHouse.` },
  { topic: "states", src: "TT-01", see: "L2-18", q: R`Test table:
what happens when you call «add(0)» on PaperRound with «houseNumbers = {1,5,10}»?`, a: R`The precondition «new : NAT1» is **false** (0 isn't in NAT1), so the state stays «{1,5,10}» and the outcome is **PC failed**.` },
  { topic: "states", src: "T3-01", see: "L2-15", own: true, q: R`houseNumbers : POW(NAT1),
magazines : POW(NAT1).

«houseNumbers» = houses that get a newspaper delivered.
«magazines» = houses that get a magazine delivered.

Tutorial 3.5: a new rule says a house can get just a paper, or a paper and a magazine, but never just a magazine.

Write that rule as an invariant line.`, a: R`«magazines <: houseNumbers»: every magazine house must also be a paper house. Then operations like cancelPapers must also remove the house from magazines, or they would break it.` },
  { topic: "states", src: "T3-01", see: "L2-16", own: true, q: R`houseNumbers : POW(NAT1).

Tutorial 3.7:
at most 10 houses can have deliveries.

What changes?`, a: R`Add «card(houseNumbers) <= 10» to the INVARIANT, add «card(houseNumbers) < 10» to addNewHouse's precondition, and «howmanymore» outputs «10 - card(houseNumbers)».` },

  /* Lecture 3/4 activity, Favourites */
  { topic: "restrict", src: "A4-01", see: "L3-14", own: true, q: R`favColor : PEOPLE <-> COLOR.

Favourites: write «removeAllFavourites(person)».`, a: R`«removeAllFavourites(person) = PRE person : PEOPLE THEN favColor := {person} <<| favColor END». Domain anti-restriction removes every pair whose left side is that person.` },
  { topic: "restrict", src: "A4-01", see: "L3-11", own: true, q: R`favColor : PEOPLE <-> COLOR.

Favourites:
write «getFavouriteColor(person)», returning all their colours.`, a: R`«cc <-- getFavouriteColor(person) = PRE person : PEOPLE THEN cc := favColor[{person}] END». Use **square brackets**: the relational image gives a set of colours.` },
  { topic: "restrict", src: "A4-01", see: "L3-11", own: true, q: R`favColor : PEOPLE <-> COLOR.
favColor = {ann |-> red,
            bob |-> blue,
            cat |-> red}

Each pair means that person likes that colour.

Write «pp <-- getPeople(color)»: given one colour, output the set of people who like it.
Example: «getPeople(red) = {ann, cat}».

Which line goes after THEN?`, a: R`«pp <-- getPeople(color) = PRE color : COLOR THEN pp := favColor~[{color}] END». «favColor~» flips every pair to colour |-> person, so its image of «{red}» is «{ann, cat}». Equivalently «dom(favColor |> {color})».
Why the others fail: «favColor[{red}]» looks for a **person** called red, so it gives «{}». «favColor(red)» is function application, but favColor is a relation and red isn't a person. «ran(favColor |> {red})» keeps the right pairs but then takes the **colours**, giving «{red}», not people.` },
  { topic: "override", src: "A4-01", see: "L3-16", own: true, q: R`favColor : PEOPLE <-> COLOR.

Favourites:
write «updateFavourites(person, color)», replacing their existing colours.`, a: R`«updateFavourites(person, color) = PRE person : PEOPLE & color : COLOR THEN favColor := favColor <+ {person |-> color} END». Override drops their old colours.` },
  { topic: "restrict", src: "A4-01", see: "L3-13", own: true, q: R`favColor : PEOPLE <-> COLOR.
favColor = {ann |-> red,
            bob |-> blue,
            cat |-> red,
            dan |-> green}

Each pair means that person likes that colour.

Write «mm <-- getPeopleWithColors(colors)»: given a set of colours, output every pair (person |-> colour) whose colour is in that set.
Example: «getPeopleWithColors({red, green}) = {ann |-> red, cat |-> red, dan |-> green}».

Which line goes after THEN?`, a: R`«mm <-- getPeopleWithColors(colors) = PRE colors <: COLOR THEN mm := favColor |> colors END». The set is on the **right**, so it tests the right value (the colour), and a single bar **keeps** the matches.
Why the others fail: «colors <| favColor» tests the **left** value, so it looks for people called red or green and gives «{}». «favColor |>> colors» removes the matches, giving «{bob |-> blue}». «favColor[colors]» gives values, not pairs, and looks up people, so it gives «{}».` },

  /* Lecture 3 */
  { topic: "relations", src: "L3-05", see: "L3-05", q: R`Favourites = {Alice|->Black,
  Alice|->Green,
  Bob|->Green,
  Diane|->Blue}.

What are dom and ran?`, a: R`«dom = {Alice, Bob, Diane}», «ran = {Black, Green, Blue}». (The slide's "Ellen" is a typo.)` },
  { topic: "algebra", src: "L3-23", see: "L3-23", q: R`parent : Person <-> Person
parent = {amy |-> carl,
          ben |-> carl,
          carl |-> dora}

Read «amy |-> carl» as "amy's parent is carl".

You have two tools:
**«R ; S»** joins two steps. If «x |-> y» is in R and «y |-> z» is in S, then «x |-> z» is in «R ; S».
**«R~»** turns every pair round. So «parent~» has «carl |-> amy», read as "carl's child is amy".

Using only parent, «;» and «~», write:
**grandparent**, which must contain «amy |-> dora» (amy's grandparent is dora).
**sibling**, which must contain «amy |-> ben» (amy and ben have the same parent).

Hint: draw amy → carl → dora and ask which way each step goes.`, a: R`«grandparent = parent ; parent». Step 1 «amy |-> carl» (parent), step 2 «carl |-> dora» (parent), so «amy |-> dora». On this data «grandparent = {amy |-> dora, ben |-> dora}».
«sibling = parent ; parent~». Step 1 «amy |-> carl» (amy's parent), step 2 «carl |-> ben» (one of carl's children, from «parent~»), so «amy |-> ben».
Common mistakes: «parent~ ; parent~» goes child-wards twice, so it gives grandchildren («dora |-> amy»). «parent~ ; parent» goes to a child and back up, so it pairs people who share a child. Putting both lists in one set and chaining two parent pairs (ben → carl → dora) gives a grandparent, not a sibling.
**Working out «parent ; parent~» in full.** Keep the two lists apart. Step 1 is always a pair from parent. Step 2 is **every** pair from «parent~» that starts where step 1 ended, and you keep all of them.
«parent~ = {carl |-> amy, carl |-> ben, dora |-> carl}».
So «sibling = {amy |-> amy, amy |-> ben, ben |-> amy, ben |-> ben, carl |-> carl}». The self-pairs appear because going up and back down can land on yourself. The lecture accepts that.`,
    tbl: [["Step 1 (from parent)", "Step 2 (from parent~)", "Result"],
          ["«amy |-> carl»", "«carl |-> amy», «carl |-> ben»", "«amy |-> amy», «amy |-> ben»"],
          ["«ben |-> carl»", "«carl |-> amy», «carl |-> ben»", "«ben |-> amy», «ben |-> ben»"],
          ["«carl |-> dora»", "«dora |-> carl»", "«carl |-> carl»"]],
    fig: { img: "img/drill/q29-sibling.webp", alt: "amy, ben and carl go up to their parent with parent (purple), then down with parent~ (green). Five routes give amy |-> amy, amy |-> ben, ben |-> amy, ben |-> ben and carl |-> carl. ben -> carl -> dora is not allowed because it uses two parent steps.", cap: "Step 1 comes from parent, step 2 from parent~ starting where step 1 ended; keep every match.", note: "diagram drawn in code" } },
  { topic: "algebra", src: "L3-24", see: "L3-24", q: R`plaintiffs : Lawsuit <-> People
defendants : Lawsuit <-> People
attorney : People <-> People

How to read the pairs:
«case1 |-> pat» in plaintiffs: pat is suing in case1.
«case1 |-> dee» in defendants: dee is being sued in case1.
«pat |-> lee» in attorney: lee is pat's lawyer.

Rule: no lawyer may act for people on **both sides** of the same lawsuit.
This data breaks it, because lee acts for both pat and dee in case1:

plaintiffs = {case1 |-> pat}
defendants = {case1 |-> dee}
attorney = {pat |-> lee,
            dee |-> lee}

Write the rule as one equation, using «;» and «/\».`, a: R`«(plaintiffs ; attorney) /\ (defendants ; attorney) = {}».
«plaintiffs ; attorney» goes lawsuit → plaintiff → their lawyer, so it gives «lawsuit |-> lawyer of the suing side». Here that is «{case1 |-> lee}».
«defendants ; attorney» does the same for the side being sued: «{case1 |-> lee}».
«/\» keeps the pairs found in both: a lawyer on both sides of the same case. The rule says there must be none, so the result must be «{}». Here it is «{case1 |-> lee}», so the rule is broken.
Common mistake: «ran(plaintiffs ; attorney) /\ ran(defendants ; attorney) = {}» drops the lawsuit. It would also ban a lawyer who acts for a plaintiff in one case and a defendant in a different case, which is allowed.`,
    fig: { img: "img/drill/q30-lawyers.webp", alt: "pat sues dee in case1 and both hire the lawyer lee. plaintiffs ; attorney and defendants ; attorney both give {case1 |-> lee}, so their intersection is not empty and the rule is broken. If dee hires max instead, the intersection is {} and the rule holds.", cap: "Each side becomes case |-> lawyer pairs; a pair in both means one lawyer on both sides of the same case.", note: "pictures by AI, labels drawn in code" } },

  /* Lecture 4 exercise */
  { topic: "jectives", cheat: "functions", src: "L4-16", see: "L4-06", own: true, q: R`CAR = {car1, car2, car3, car4}
PERSON = {ann, bob, cat}
owner : CAR <-> PERSON
owner = {car1 |-> ann,
         car2 |-> ann,
         car3 |-> bob}

Read «car1 |-> ann» as "car1 is registered to ann". car4 is unsold, so it has no owner yet.

Answer four questions about owner:

**Function?**
Does each car go to at most one person?

**Total or partial?**
Does every car in «CAR» have an owner?

**Injective?**
Do different cars always go to different people?

**Surjective?**
Does every person in «PERSON» own a car?`, a: R`**Function: yes.** No car appears on the left twice.
**Partial**, not total: car4 has no owner, so «dom(owner) = {car1, car2, car3}», which is not all of CAR. Write it «owner : CAR +-> PERSON».
**Not injective**: car1 and car2 both go to ann.
**Not surjective**: no car goes to cat, so «ran(owner) = {ann, bob}», which is not all of PERSON.` },
  { topic: "jectives", cheat: "functions", src: "L4-16", see: "L4-06", own: true, q: R`child : PERSON <-> PERSON (parent |-> child).

Function?`, a: R`**No.** One parent can have several children (one-to-many). Its inverse «child~» (child |-> parent) isn't a function either, since each child has two parents.` },
  { topic: "jectives", cheat: "functions", src: "L4-16", see: "L4-06", own: true, q: R`mother : PERSON <-> PERSON (person |-> their mother).

Function? Which kind?`, a: R`A **total** function in the real world (everyone has one mother). **Not injective** (siblings share a mother) and **not surjective** (not everyone is a mother). In a finite family model it is **partial**, because some mothers aren't recorded.` },
  { topic: "jectives", cheat: "functions", src: "L4-16", see: "L4-06", own: true, q: R`birthday : PERSON <-> DATE.

Function? Which kind?`, a: R`**Total** (everyone has exactly one birthday), **not injective** (people share birthdays), and surjective only if every date is somebody's birthday.` },
  { topic: "funcalg", cheat: "functions", src: "L4-11", see: "L4-11", q: R`f : {1,2,3} --> {a,b,c,d},
f = {1|->a, 2|->b, 3|->c},
g : {a,b,c,d} --> {5,6,7},
g = {a|->5, b|->6, c|->7, d|->7}.

«f;g» is total, injective and surjective
even though g isn't injective and f isn't surjective.

What happens if you remove «(d,7)» from g?`, a: R`«f;g = {1|->5, 2|->6, 3|->7}» is **still total** even though g is no longer total (d has no arrow now), because f never reaches d.` },
  { topic: "funcalg", src: "L4-12", see: "L4-12", own: true, q: R`Why is «f <+ g» different from «g <+ f»?`, a: R`Where «dom(f)» and «dom(g)» overlap, the **right-hand** function wins. Swapping them swaps whose values survive.` },

  /* Equivalence */
  { topic: "equiv", cheat: "equiv", src: "EQ-01", see: "L4-17", own: true, q: R`A = {a,b,c},
R = all 9 pairs.

Equivalence relation?`, a: R`**Yes.** Every pair is there, so it is reflexive, symmetric and transitive (one big group).` },
  { topic: "equiv", cheat: "equiv", src: "EQ-01", see: "L4-17", own: true, q: R`A = {1,2,3},
R = {(1,1),(2,2),(1,2),(2,1),(1,3),(3,1)}.

Equivalence?`, a: R`**No.** Not reflexive, because «(3,3)» is missing. Not transitive either: «(2,1)» and «(1,3)» are there but «(2,3)» isn't.` },
  { topic: "equiv", cheat: "equiv", src: "EQ-01", see: "L4-17", own: true, q: R`A = {1,2,3},
R = {(1,1),(2,2),(3,3),(1,2),(2,1),(1,3),(3,1)}.

Equivalence?`, a: R`**No.** It is reflexive and symmetric, but **not transitive**: «(2,1)» and «(1,3)» are there, but «(2,3)» is not.` },

  /* Logic */
  { topic: "proplogic", src: "L5-04", see: "L5-04", own: true, q: R`«P => Q» means "if P then Q". P and Q can each be true (T) or false (F), so there are four cases. Fill in the last column:

  P   Q   P => Q
  T   T   ?
  T   F   ?
  F   T   ?
  F   F   ?

Think of P = "it rains" and Q = "I take an umbrella". The promise "if it rains, I take an umbrella" is broken in only one case.`, a: R`P true, Q true → **T**
P true, Q false → **F**
P false, Q true → **T**
P false, Q false → **T**

It is false **only** when P is true and Q is false: it rained and there was no umbrella, so the promise was broken.
When P is false (no rain) the promise was never tested, so «P => Q» counts as true whatever Q is.
Shortcut: «P => Q» is the same as «not P or Q».` },
  { topic: "sat", cheat: "sat", src: "L5-06", see: "L5-06", q: R`Run DPLL on
  (A or not B or C) &
  (not A or D) &
  B &
  (C or not D).`, a: R`B is a unit clause, so B = T. C is pure, so C = T. D is pure, so D = T. Nothing is left, so the formula is **satisfiable** (A can be anything).` },
  { topic: "quant", src: "T7-01", see: "L5-12", own: true, q: R`!(x,y).(x:NAT1 & y:NAT1 & (x mod y)=0 => x>=y).

Meaning? True?`, a: R`«x mod y» is the **remainder** when x is divided by y. For example «7 mod 3 = 1», «6 mod 3 = 0», «2 mod 5 = 2».
So «(x mod y) = 0» means "no remainder", i.e. **y divides x**.

Meaning: "If y divides x (both ≥ 1) then x ≥ y." **True**: a divisor of a positive number is never bigger than it. If y were bigger, e.g. «2 mod 5 = 2», the remainder would be x itself, not 0.` },
  { topic: "quant", src: "T7-01", see: "L5-12", own: true, q: R`#(x,y).(x:NAT1 & y:NAT1 & (x+1) mod y = 0 & (y+1) mod x = 0).

True?`, a: R`**True.** For example x = 1, y = 1: «2 mod 1 = 0» both ways. (x = 2, y = 3 also works: «3 mod 3 = 0» and «4 mod 2 = 0».)` },
  { topic: "quant", src: "L5-13", see: "L5-13", q: R`Write in B:
«ff : AA +-> BB» is surjective.`, a: R`«!(yy).(yy:BB => #(xx).(xx:AA & (xx,yy):ff))».` },
  { topic: "quant", src: "T7-01", see: "L3-10", own: true, q: R`Minefield: define «adjacent(pp,qq)».

The x and y coordinates both differ by at most 1.`, a: R`«adjacent(pp,qq) == (prj1(pp) - prj1(qq) <= 1 & prj1(qq) - prj1(pp) <= 1 & prj2(pp) - prj2(qq) <= 1 & prj2(qq) - prj2(pp) <= 1)». You might also add «pp /= qq».` },
  { topic: "algebra", src: "T7-02", see: "L3-22", own: true, q: R`A graph is stored as a relation. Each pair «x |-> y» is a one-way road from x to y.

RR = {a |-> b, b |-> c}

Write a definition «symmetric(RR) == …» that makes every road two-way: keep all of RR's pairs and also add each pair turned round.
For this RR the result should be «{a |-> b, b |-> a, b |-> c, c |-> b}».

Which right-hand side does that?`, a: R`«symmetric(RR) == (RR \/ RR~)».
«RR~» turns every pair round: «{b |-> a, c |-> b}». «\/» keeps the original pairs and adds those, giving all four.
Why the others fail on this RR: «RR /\ RR~» keeps only roads that are already two-way, so «{}». «RR ; RR~» goes along a road and back, so «{a |-> a, b |-> b}». «RR~» alone loses the original directions: «{b |-> a, c |-> b}».
(«==» is how a DEFINITIONS clause names a formula.)` },

  /* Sequences */
  { topic: "seqs", src: "L7-07", see: "L7-08", q: R`colSequence = [red,green,green,blue,red].

Give «colSequence(4)», first and last.`, a: R`«blue», «red», «red».` },
  { topic: "seqmore", src: "L7-22", see: "L7-22", q: R`Insert 3 at position 3 of
s = [1,2,4,5].`, a: R`«((s /|\ 2) <- 3) ^ (s \|/ 2) = [1,2,3,4,5]».` },
  { topic: "seqmore", src: "L7-19", see: "L7-19", q: R`Why can't you join two sequences with «\/» ?`, a: R`Sequences are sets of «position|->value» pairs. The union would map position 1 to two values, so it isn't a function and isn't a sequence.` },
  { topic: "seqops", src: "L7-16", see: "L7-16", q: R`Write pop for a stack stored in a sequence,
with the back as the top.`, a: R`«res <-- pop = PRE stack /= [] THEN stack := front(stack) || res := last(stack) END».` },
  /* Lecture 8: structuring B specifications */
  { topic: "includes", src: "L8-10", see: "L8-10", own: true, q: R`M2 INCLUDES M1, and M1 has operations op1, op2, op3.
Which of them can a user of M2 call when M2 has
  (a) no PROMOTES,
  (b) PROMOTES op1,
  (c) EXTENDS M1 instead?`, a: R`(a) none, (b) only «op1», (c) all three. In every case M2's own operations may call any of them.` },
  { topic: "includes", src: "L8-13", see: "L8-13", own: true, q: R`Inside an M2 operation (M2 INCLUDES M1) you write
  M1_var := M2_var + 10
Is it allowed? What should you do instead?`, a: R`Not allowed: M2 may only **read** M1's variables. Change M1_var by calling one of M1's own operations.` },
  { topic: "opcalls", src: "L8-21", see: "L8-22", own: true, q: R`M2 INCLUDES M0 with INVARIANT M0_var <= M2_var.
M0_var = 30, M2_var = 100. M0's op adds 100 to M0_var.
Why shouldn't M2 promote it, and what is the fix?`, a: R`It would make M0_var = 130 > 100 and break M2's invariant. Wrap it: «IF M0_var + 100 <= M2_var THEN M0_modify_M0_var || report := … ELSE report := … END».` },
  { topic: "safes", src: "L8-35", see: "L8-36", own: true, q: R`Safes: unlocks(k2) = d2, keys_in = {k2},
d2 is closed and unlocked.
Can extract(k2, d2) run? Why does the rule exist?`, a: R`No: «extract» needs «lock_status(d2) = locked». Otherwise d2 would be unlocked with its key out, breaking «lock_status~[{unlocked}] <: unlocks[keys_in]».` },
  { topic: "sees", src: "L8-47", see: "L8-47", own: true, q: R`What is the one difference between
M2 SEES M1 and M2 USES M1?`, a: R`With «USES», M1's variables may appear in M2's **INVARIANT** (M2's state may depend on M1's). With «SEES» they can't. Neither can change M1.` },
  { topic: "registrar", src: "L8-55", see: "L8-55", own: true, q: R`marriage = {P1 |-> P3}. Registrar runs dies(P3).
Which branch of dies runs, and what is marriage afterwards?`, a: R`P3 is a wife, so «P3 : ran(marriage)»: the ELSIF branch runs «part(marriage~(P3), P3) = part(P1, P3)». marriage becomes «{}», and «die(P3)» removes P3 from female.` }
];
