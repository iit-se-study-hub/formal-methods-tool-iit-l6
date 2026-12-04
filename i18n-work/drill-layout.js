/* Hand layout for practice drill questions: [index, English, Sinhala].
   Newline = new line, blank line = new group, leading spaces = indented line.
   apply-drill-layout.js writes English into data-drill.js and Sinhala into overrides.json. */
const R = String.raw;
module.exports = [
[0, R`A = {1,…,8},
B = {1,4,7,9,10},
C = {2,4,6},
D = 1..12.

Evaluate
  card(B),
  C /\ 1..5,
  B \/ C and
  A - B.`, R`A = {1,…,8},
B = {1,4,7,9,10},
C = {2,4,6},
D = 1..12.

card(B),
C /\ 1..5,
B \/ C සහ
A - B වල අගයන් හොයන්න.`],

[1, R`Same sets.

List POW(C) for C = {2,4,6}.`, R`ඒ sets ටිකමයි.

C = {2,4,6} සඳහා POW(C) ලියන්න.`],

[2, R`True or false:
  5 : D,
  4 : B,
  A <: D,
  B <: A,
  C <<: B,
  {2,4} : POW(C).`, R`හරිද වැරදිද:
  5 : D,
  4 : B,
  A <: D,
  B <: A,
  C <<: B,
  {2,4} : POW(C).`],

[4, R`A = {1..10},
B = {2,4,6,8,10},
C = {3,4,5,6}.

Evaluate
  B ∩ C and
  A − B.`, R`A = {1..10},
B = {2,4,6,8,10},
C = {3,4,5,6}.

B ∩ C සහ
A − B වල අගයන් හොයන්න.`],

[5, R`Same sets.

What is card(B * C)?`, R`ඒ sets ටිකමයි.

card(B * C) කියන්නේ කීයද?`],

[6, R`Same sets.

What is card({B, C})?`, R`ඒ sets ටිකමයි.

card({B, C}) කියන්නේ කීයද?`],

[7, R`C = {3,4,5,6}.

How many elements does POW(C) have?
List a few.`, R`C = {3,4,5,6}.

POW(C) එකේ elements කීයක් තියෙනවද?
කීපයක් list කරන්න.`],

[8, R`Prime = {21,31},
Odd = {31,33,52,72,13}.

Evaluate
  Prime ∩ Odd,
  Odd − Prime,
  card(Prime ∪ Odd),
  card({Prime, Odd}).`, R`Prime = {21,31},
Odd = {31,33,52,72,13}.

Prime ∩ Odd,
Odd − Prime,
card(Prime ∪ Odd),
card({Prime, Odd}) වල අගයන් හොයන්න.`],

[9, R`M = {x | x:NAT & x<=15 & x mod 3 = 0},
N = {y | y:NAT & y<=15 & y mod 2 = 1}.

List M and N.`, R`M = {x | x:NAT & x<=15 & x mod 3 = 0},
N = {y | y:NAT & y<=15 & y mod 2 = 1}.

M සහ N ලැයිස්තුගත කරන්න.`],

[10, R`True or false:
  (a) min(M) < max(N)
  (b) ⋂P = {4} for P = {{2,4},{4,6,8},{8,10,12}}
  (c) (3 : M) & (3 /: N)`, R`හරිද වැරදිද:
  (a) min(M) < max(N)
  (b) P = {{2,4},{4,6,8},{8,10,12}} සඳහා ⋂P = {4}
  (c) (3 : M) & (3 /: N)`],

[11, R`True or false:
  (d) min(M) = min(N) or 3..9 <: N \/ M
  (e) (M − N) /= (N − M)`, R`හරිද වැරදිද:
  (d) min(M) = min(N) හෝ 3..9 <: N \/ M
  (e) (M − N) /= (N − M)`],

[12, R`ParkingLot PROPERTIES:
  «4 <= card(VEHICLES) &»
  «MaxParkingSpots : NAT1 &»
  «MaxParkingSpots < card(VEHICLES) &»
  «QueueLimit : NAT1 &»
  «QueueLimit <= MaxParkingSpots * 3»

In plain English?`, R`ParkingLot PROPERTIES:
  «4 <= card(VEHICLES) &»
  «MaxParkingSpots : NAT1 &»
  «MaxParkingSpots < card(VEHICLES) &»
  «QueueLimit : NAT1 &»
  «QueueLimit <= MaxParkingSpots * 3»

මේක සාමාන්‍ය ඉංග්‍රීසියෙන් කියන්නේ කොහොමද?`],

[13, R`ParkingLot INVARIANT:
  «parkedVehicles <: VEHICLES &»
  «waitingQueue <: VEHICLES &»
  «parkedVehicles /\ waitingQueue = {} &»
  «card(parkedVehicles) <= MaxParkingSpots &»
  «card(waitingQueue) <= QueueLimit»

In plain English?`, R`ParkingLot INVARIANT:
  «parkedVehicles <: VEHICLES &»
  «waitingQueue <: VEHICLES &»
  «parkedVehicles /\ waitingQueue = {} &»
  «card(parkedVehicles) <= MaxParkingSpots &»
  «card(waitingQueue) <= QueueLimit»

සාමාන්‍ය ඉංග්‍රීසියෙන්?`],

[17, R`PaperRound Exercise 1.6:
add «ans <-- getsPapers(houseNumber)» that outputs 1 if the house gets papers.`, R`PaperRound Exercise 1.6:
ගෙදරට papers ලැබෙනවා නම් 1 output කරන «ans <-- getsPapers(houseNumber)» එක add කරන්න.`],

[19, R`Test table:
what happens when you call add(0) on PaperRound with houseNumbers = {1,5,10}?`, R`Test table එක:
houseNumbers = {1,5,10} වෙලාවක PaperRound එකට add(0) කෝල් කළොත් මොකද වෙන්නේ?`],

[20, R`Tutorial 3.5:
only houses with a paper may get a magazine.

Write that as an invariant line.`, R`Tutorial 3.5:
පත්‍ර ලැබෙන ගෙවල් වලට විතරයි මැගසින් එකක් ලැබෙන්න පුළුවන්.

ඒක invariant පේළියක් විදිහට ලියන්න.`],

[21, R`Tutorial 3.7:
at most 10 houses can have deliveries.

What changes?`, R`Tutorial 3.7:
ඩිලිවරි යන්න පුළුවන් උපරිම ගෙවල් 10 කටයි.

මොනවද වෙනස් වෙන්නේ?`],

[23, R`Favourites:
write getFavouriteColor(person), returning all their colours.`, R`Favourites:
getFavouriteColor(person) ලියන්න, ඒකෙන් ඔවුන්ගේ හැම පාටක්ම දෙනවා.`],

[25, R`Favourites:
write updateFavourites(person, color), replacing their existing colours.`, R`Favourites:
updateFavourites(person, color) ලියන්න, ඒකෙන් ඔවුන්ගේ කලින් පාටවල් වෙනුවට අලුත් ඒවා දානවා.`],

[26, R`Favourites:
getPeopleWithColors(colors) returns all maplets for some colours.`, R`Favourites:
getPeopleWithColors(colors) මගින් සමහර පාට වලට අදාළ maplets ඔක්කොම දෙනවා.`],

[27, R`Favourites = {Alice|->Black,
  Alice|->Green,
  Bob|->Green,
  Diane|->Blue}.

What are dom and ran?`, R`Favourites = {Alice|->Black,
  Alice|->Green,
  Bob|->Green,
  Diane|->Blue}.

dom සහ ran කියන්නේ මොනවද?`],

[28, R`Given parent : Person <-> Person,
define grandparent and sibling.`, R`parent : Person <-> Person දීලා තියෙනකොට,
grandparent සහ sibling අර්ථ දක්වන්න.`],

[30, R`owner : CAR <-> PERSON.

Function? Which properties?`, R`owner : CAR <-> PERSON.

Function එකක්ද? මොන ගුණාංගද තියෙන්නේ?`],

[31, R`child : PERSON <-> PERSON (parent |-> child).

Function?`, R`child : PERSON <-> PERSON (parent |-> child).

Function එකක්ද?`],

[32, R`mother : PERSON <-> PERSON (person |-> their mother).

Function? Which kind?`, R`mother : PERSON <-> PERSON (person |-> their mother).

Function එකක්ද? මොන වර්ගයේ එකක්ද?`],

[33, R`birthday : PERSON <-> DATE.

Function? Which kind?`, R`birthday : PERSON <-> DATE.

Function එකක්ද? මොන වර්ගයේ එකක්ද?`],

[34, R`f;g is total, injective and surjective
even though g isn't injective and f isn't surjective.

What happens if you remove (d,7) from g?`, R`g එක injective නැති වුණත් සහ f එක surjective නැති වුණත්
f;g කියන්නේ total, injective සහ surjective එකක්.

g එකෙන් (d,7) අයින් කළොත් මොකද වෙන්නේ?`],

[36, R`A = {a,b,c},
R = all 9 pairs.

Equivalence relation?`, R`A = {a,b,c},
R = ජෝඩු 9 ම.

Equivalence relation එකක්ද?`],

[37, R`A = {1,2,3},
R = {(1,1),(2,2),(1,2),(2,1),(1,3),(3,1)}.

Equivalence?`, R`A = {1,2,3},
R = {(1,1),(2,2),(1,2),(2,1),(1,3),(3,1)}.

Equivalence එකක්ද?`],

[38, R`A = {1,2,3},
R = {(1,1),(2,2),(3,3),(1,2),(2,1),(1,3),(3,1)}.

Equivalence?`, R`A = {1,2,3},
R = {(1,1),(2,2),(3,3),(1,2),(2,1),(1,3),(3,1)}.

Equivalence එකක්ද?`],

[40, R`Run DPLL on
  (A or not B or C) &
  (not A or D) &
  B &
  (C or not D).`, R`  (A or not B or C) &
  (not A or D) &
  B &
  (C or not D)
මත DPLL ක්‍රියාත්මක කරන්න.`],

[41, R`!(x,y).(x:NAT1 & y:NAT1 & (x mod y)=0 => x>=y).

Meaning? True?`, R`!(x,y).(x:NAT1 & y:NAT1 & (x mod y)=0 => x>=y).

තේරුම කුමක්ද? සත්‍යද?`],

[42, R`#(x,y).(x:NAT1 & y:NAT1 & (x+1) mod y = 0 & (y+1) mod x = 0).

True?`, R`#(x,y).(x:NAT1 & y:NAT1 & (x+1) mod y = 0 & (y+1) mod x = 0).

සත්‍යද?`],

[43, R`Write in B:
"ff : AA +-> BB is surjective".`, R`B වලින් ලියන්න:
"ff : AA +-> BB is surjective".`],

[44, R`Minefield: define adjacent(pp,qq).

The x and y coordinates both differ by at most 1.`, R`Minefield: adjacent(pp,qq) අර්ථ දක්වන්න.

x සහ y coordinates දෙකේම වෙනස උපරිම 1 ක් වෙන්න ඕනේ.`],

[45, R`Graph: define symmetric(RR),
adding the reverse of every pair.`, R`Graph: symmetric(RR) අර්ථ දක්වන්න,
හැම ජෝඩුවකම අනිත් පැත්ත (reverse එක) එකතු කරමින්.`],

[46, R`colSequence = [red,green,green,blue,red].

Give colSequence(4), first and last.`, R`colSequence = [red,green,green,blue,red].

colSequence(4), first සහ last ලබා දෙන්න.`],

[47, R`Insert 3 at position 3 of
s = [1,2,4,5].`, R`s = [1,2,4,5] වල
3 වෙනි position එකට 3 දාන්න.`],

[49, R`Write pop for a stack stored in a sequence,
with the back as the top.`, R`Back එක top එක විදිහට තියෙන,
sequence එකක store කරපු stack එකක් සඳහා pop ලියන්න.`],
];
