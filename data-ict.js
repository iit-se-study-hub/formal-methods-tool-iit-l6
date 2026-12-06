/* ICT Prep: the four past In-Class Test papers (6SENG005, 10 questions × 10 marks each), each question followed by
   one new question in the same style. Shown in the "ICT Prep" tab with the Practice drill engine (app.js).
   b = badge key (ICT_BADGES), g = kind of question (ICT_GROUPS filter), n = question number on its paper,
   orig: true = from a paper. topic = lesson id (Open the lesson / cheat sheet), or none.
   q: lines starting with spaces show as code. o = four options, the first is right (shuffled on screen).
   lab = labels for the parts of a many-part option (split at " · "). a = full answer, code = model B text. */
const ICT_BADGES = {
  p22: { label: "2022 ICT", cls: "ict-p22", title: "Question from the 2022 In-Class Test" },
  p22s: { label: "2022 ICT-style", cls: "ict-p22 ict-style", title: "New question in the style of the 2022 In-Class Test" },
  m23: { label: "2023 Mock", cls: "ict-m23", title: "Question from the 2023 In-Class Test mock" },
  m23s: { label: "2023 Mock-style", cls: "ict-m23 ict-style", title: "New question in the style of the 2023 mock" },
  mk: { label: "ICT Mock", cls: "ict-mk", title: "Question from the In-Class Test mock with example answers" },
  mks: { label: "ICT Mock-style", cls: "ict-mk ict-style", title: "New question in the style of the In-Class Test mock" },
  p23: { label: "2023 ICT", cls: "ict-p23", title: "Question from the 2023/24 In-Class Test paper (January 2024)" },
  p23s: { label: "2023 ICT-style", cls: "ict-p23 ict-style", title: "New question in the style of the 2023/24 In-Class Test paper" }
};
const ICT_GROUPS = {
  sets: "Evaluate set expressions",
  quant: "Logic and quantifiers",
  rel: "Relations and functions",
  seq: "Sequences",
  parts: "Machine parts and states",
  write: "Write a machine or operation",
  hoare: "Assertions and Hoare triples"
};
const ICT = [
  /* ══════════ 2022 In-Class Test ══════════ */
  { b: "p22", n: 1, g: "sets", orig: true, topic: "setops",
    q: R`Given the following B definitions:
  CAR = { Ford, Toyota, Mini, Nissan, Renault, Fiat, Ferrari, RollsRoyce, AstonMartin }
  COUNTRY = { UK, France, Italy, Japan, USA }
  BudgetCars <: CAR & BudgetCars = { Ford, Fiat, Nissan, Renault }
  LuxuryCars <: CAR & LuxuryCars = { Ferrari, RollsRoyce, AstonMartin }
  built_in : CAR --> COUNTRY
  built_in = { Ford |-> USA, Toyota |-> Japan, Mini |-> UK, Nissan |-> Japan, Renault |-> France, Ferrari |-> Italy, Fiat |-> Italy, RollsRoyce |-> UK, AstonMartin |-> UK }

Evaluate: (a) LuxuryCars /\ { Mini, AstonMartin } (b) card(built_in) (c) built_in(AstonMartin) (d) BudgetCars - { Ford, Toyota, Nissan, Ferrari } (e) dom(built_in) (f) built_in |> { UK } (g) POW(LuxuryCars)`,
    lab: ["(a)", "(b)", "(c)", "(d)", "(e)", "(f)", "(g)"],
    o: ["«{AstonMartin}» · 9 · UK · «{Fiat, Renault}» · CAR (all 9) · «{Mini|->UK, RollsRoyce|->UK, AstonMartin|->UK}» · 8 subsets",
      "«{Mini, AstonMartin}» · 9 · UK · «{Fiat, Renault}» · CAR (all 9) · «{Mini, RollsRoyce, AstonMartin}» · 8 subsets",
      "«{AstonMartin}» · 5 · UK · «{Fiat, Renault, Toyota, Ferrari}» · COUNTRY · «{Mini|->UK, RollsRoyce|->UK, AstonMartin|->UK}» · 8 subsets",
      "«{AstonMartin}» · 9 · UK · «{Fiat, Renault}» · CAR (all 9) · «{Mini|->UK, RollsRoyce|->UK, AstonMartin|->UK}» · 7 subsets (no «{}»)"],
    a: R`(a) Only AstonMartin is in both sets: «{AstonMartin}». (b) built_in has one pair per car: **9**. (c) «built_in(AstonMartin) = UK». (d) Take Ford and Nissan out of BudgetCars (Toyota and Ferrari were never in it): «{Fiat, Renault}». (e) built_in is total, so its domain is every car: «dom(built_in) = CAR». (f) Range restriction keeps the pairs whose value is UK: «{Mini |-> UK, RollsRoyce |-> UK, AstonMartin |-> UK}». (g) A set of 3 has 2³ = **8** subsets: «{ {}, {Ferrari}, {RollsRoyce}, {AstonMartin}, {Ferrari, RollsRoyce}, {Ferrari, AstonMartin}, {RollsRoyce, AstonMartin}, {Ferrari, RollsRoyce, AstonMartin} }». Remember «{}» and the whole set itself.` },
  { b: "p22s", n: 1, g: "sets", topic: "setops",
    q: R`Given:
  BOOK = { Dune, Emma, Hamlet, Ivanhoe, Matilda, Ulysses }
  COUNTRY = { UK, USA, Ireland, France }
  Classic <: BOOK & Classic = { Emma, Hamlet, Ivanhoe, Ulysses }
  Modern <: BOOK & Modern = { Dune, Matilda, Ulysses }
  from : BOOK --> COUNTRY
  from = { Dune |-> USA, Emma |-> UK, Hamlet |-> UK, Ivanhoe |-> UK, Matilda |-> UK, Ulysses |-> Ireland }

Evaluate: (a) Classic /\ Modern (b) card(from) (c) Classic - { Emma, Dune } (d) ran(from) (e) from |> { UK } (f) card(POW(Modern))`,
    lab: ["(a)", "(b)", "(c)", "(d)", "(e)", "(f)"],
    o: ["«{Ulysses}» · 6 · «{Hamlet, Ivanhoe, Ulysses}» · «{USA, UK, Ireland}» · «{Emma|->UK, Hamlet|->UK, Ivanhoe|->UK, Matilda|->UK}» · 8",
      "«{Ulysses}» · 6 · «{Hamlet, Ivanhoe, Ulysses}» · «{USA, UK, Ireland, France}» · «{Emma, Hamlet, Ivanhoe, Matilda}» · 8",
      "«{Ulysses}» · 4 · «{Hamlet, Ivanhoe, Ulysses, Dune}» · «{USA, UK, Ireland}» · «{Emma|->UK, Hamlet|->UK, Ivanhoe|->UK, Matilda|->UK}» · 6",
      "«{Dune, Emma, Hamlet, Ivanhoe, Matilda, Ulysses}» · 6 · «{Hamlet, Ivanhoe, Ulysses}» · «{USA, UK, Ireland}» · «{Emma|->UK, Hamlet|->UK, Ivanhoe|->UK, Matilda|->UK}» · 7"],
    a: R`(a) Ulysses is the only book in both: «{Ulysses}». (b) One pair per book: **6**. (c) Remove Emma; Dune isn't in Classic, so nothing else goes: «{Hamlet, Ivanhoe, Ulysses}». (d) The values actually used: «{USA, UK, Ireland}» (France is in COUNTRY but nobody maps to it). (e) Keep the pairs ending in UK: «{Emma |-> UK, Hamlet |-> UK, Ivanhoe |-> UK, Matilda |-> UK}» (pairs, not just books). (f) Modern has 3 elements, so 2³ = **8** subsets.` },

  { b: "p22", n: 2, g: "parts", orig: true, topic: "operations",
    q: R`The following is an example of an abstract machine's operation:
  yy <-- operation( xx ) =
    PRE PC
    THEN Subst
    END

Explain the overall purpose of an operation and the role that each part plays in specifying the operation.`,
    o: ["It changes or reports the state. «xx» are inputs, «yy» outputs, PC says when it may be called (types inputs too), Subst says how the state and outputs change",
      "It is the machine's starting state. «xx» are outputs, «yy» inputs, PC is the new state after the call, and Subst is the condition that must hold beforehand",
      "It checks the invariant. «xx» and «yy» are both state variables, PC is the proof that it holds, and Subst is the message printed when the check fails",
      "It changes or reports the state. «xx» are inputs, «yy» outputs, PC is checked and an error is returned if it is false, Subst only runs on the outputs"],
    a: R`An **operation** is how the outside world uses the machine: it can change the state (variables), report on it, or both, and it must keep the invariant true. Parts: **yy** (before «<--») is the output: the value(s) handed back to the caller. **operation** is its name. **xx** is the input parameter supplied by the caller. **PRE PC** is the precondition: what must be true for the call to make sense, and where the inputs are given their types (e.g. «xx : NAT»). If PC is false the operation must not be called and B makes no promise about what happens; it is not an IF. **THEN Subst** is the body: a substitution such as «v := v + xx || yy := v» that gives the new state and sets the outputs. Assuming invariant and PC, the body must re-establish the invariant (a proof obligation).` },
  { b: "p22s", n: 2, g: "parts", topic: "operations",
    q: R`Given:
  rr <-- withdraw( amt ) =
    PRE amt : NAT1 & amt <= balance
    THEN balance := balance - amt || rr := balance - amt
    END

A caller invokes «withdraw(500)» when «balance = 200». What does the B method say happens?`,
    o: ["The precondition is false, so the call is not allowed: B makes no promise at all about the result or the state",
      "The body still runs, so balance becomes −300, and the invariant is then repaired automatically",
      "The operation returns 0 and leaves balance unchanged, because PRE works like an IF with an ELSE",
      "The machine reports an error message, because every PRE has a built-in error output"],
    a: R`A precondition is a promise the **caller** must keep. If it is broken (here «500 <= 200» is false) the operation is "aborting": anything may happen and no proof covers it. PRE is **not** an IF. To handle the case inside the machine, use IF … THEN … ELSE (e.g. return a «Not_Enough_Money» message) and keep only the typing in PRE: «PRE amt : NAT1 THEN IF amt <= balance THEN … ELSE rr := … END END».` },

  { b: "p22", n: 3, g: "rel", orig: true, topic: "override",
    q: R`Given the relations:
  R1 : NAT <-> NAT
  R1 = { 0 |-> 0, 1 |-> 2, 2 |-> 3, 3 |-> 3, 3 |-> 4, 3 |-> 5, 4 |-> 5 }
  R2 : NAT <-> NAT
  R2 = { 0 |-> 1, 3 |-> 3, 4 |-> 5, 4 |-> 6, 5 |-> 5, 6 |-> 7 }

(a) Evaluate (i) R2[{3, 4}] (ii) R2 <+ {3 |-> 7} (iii) R1 <+ {3 |-> 7}
(b) Explain why R1 and R2 are relations but not functions.`,
    lab: ["(i)", "(ii)", "(iii)", "(b)"],
    o: ["«{3, 5, 6}» · «{0|->1, 3|->7, 4|->5, 4|->6, 5|->5, 6|->7}» · «{0|->0, 1|->2, 2|->3, 3|->7, 4|->5}» · 3 and 4 each map to more than one value",
      "«{5, 6}» · «{0|->1, 3|->7, 4|->5, 4|->6, 5|->5, 6|->7}» · «{0|->0, 1|->2, 2|->3, 3|->7, 4|->5}» · they are not defined for every natural number",
      "«{3, 5, 6}» · «{0|->1, 3|->3, 3|->7, 4|->5, 4|->6, 5|->5, 6|->7}» · «{0|->0, 1|->2, 2|->3, 3|->7, 3|->4, 3|->5, 4|->5}» · 3 and 4 each map to more than one value",
      "«{3, 4}» · «{0|->1, 3|->7, 4|->5, 4|->6, 5|->5, 6|->7}» · «{0|->0, 1|->2, 2|->3, 3|->7, 4|->5}» · some values are reached from two different elements"],
    a: R`(i) The image collects everything 3 and 4 map to in R2: 3 ↦ 3, 4 ↦ 5, 4 ↦ 6, so «{3, 5, 6}». (ii) Override removes **every** pair starting with 3, then adds «3 |-> 7»: «{0 |-> 1, 3 |-> 7, 4 |-> 5, 4 |-> 6, 5 |-> 5, 6 |-> 7}». (iii) R1 has three pairs from 3 («3 |-> 3, 3 |-> 4, 3 |-> 5»); all go: «{0 |-> 0, 1 |-> 2, 2 |-> 3, 3 |-> 7, 4 |-> 5}». (b) A function relates each element of its domain to **at most one** value. In R1, 3 maps to 3, 4 and 5; in R2, 4 maps to 5 and 6. So both are relations but not functions. (Being partial, or two elements sharing a value, does not stop something being a function.)` },
  { b: "p22s", n: 3, g: "rel", topic: "override",
    q: R`Given:
  S : NAT <-> NAT
  S = { 1 |-> 2, 2 |-> 2, 2 |-> 4, 3 |-> 1, 5 |-> 5 }

Evaluate (i) S[{2, 3}] (ii) S <+ {2 |-> 9} (iii) dom(S |> {2})`,
    lab: ["(i)", "(ii)", "(iii)"],
    o: ["«{1, 2, 4}» · «{1|->2, 2|->9, 3|->1, 5|->5}» · «{1, 2}»",
      "«{2, 4}» · «{1|->2, 2|->9, 3|->1, 5|->5}» · «{1, 2}»",
      "«{1, 2, 4}» · «{1|->2, 2|->2, 2|->4, 2|->9, 3|->1, 5|->5}» · «{1, 2}»",
      "«{1, 2, 4}» · «{1|->2, 2|->9, 3|->1, 5|->5}» · «{2}»"],
    a: R`(i) 2 maps to 2 and 4, 3 maps to 1: «{1, 2, 4}». (ii) Both pairs from 2 are removed, then «2 |-> 9» added: «{1 |-> 2, 2 |-> 9, 3 |-> 1, 5 |-> 5}» (S is now a function). (iii) «S |> {2}» keeps pairs whose value is 2: «{1 |-> 2, 2 |-> 2}», so the domain is «{1, 2}».` },

  { b: "p22", n: 4, g: "rel", orig: true, topic: "jectives",
    q: R`Given:
  Person = { Paul, Sue, Ian, John, Tom, Jim, Mary }
  Day = { Mon, Tue, Wed, Thu, Fri, Sat, Sun }
  favouriteday = { Paul |-> Sat, Paul |-> Sun, Sue |-> Sun, Ian |-> Wed, John |-> Fri, Tom |-> Tue }
  working = { Mon |-> Paul, Tue |-> Ian, Wed |-> Tom, Thu |-> Paul, Fri |-> Sue }
  birthday = { Paul |-> Mon, Sue |-> Tue, Ian |-> Wed, John |-> Thu, Tom |-> Fri, Jim |-> Sat, Mary |-> Sun }

For each of favouriteday, working and birthday give its type and justify it: just a relation, or a function, and which kind (total, partial, injective, surjective, bijective)?`,
    lab: ["favouriteday", "working", "birthday"],
    o: ["relation «Person <-> Day» · partial function «Day +-> Person», not injective or surjective · total bijection «Person >->> Day»",
      "partial function «Person +-> Day» · total function «Day --> Person», not injective · total bijection «Person >->> Day»",
      "relation «Person <-> Day» · partial injection «Day >+> Person», not surjective · total injection «Person >-> Day», not onto",
      "relation «Person <-> Day» · partial function «Day +-> Person», not injective or surjective · total surjection «Person -->> Day» only"],
    a: R`**favouriteday : Person <-> Day**: just a relation, because Paul maps to two days (Sat and Sun). (Jim and Mary have none, which alone would only make it partial.) **working : Day +-> Person**: each day has at most one person, so it is a function; it is **partial** (Sat and Sun have nobody), **not injective** (Paul works Mon and Thu), **not surjective** (John, Jim and Mary never work). **birthday : Person >->> Day**: every person has exactly one day (total function), no two share a day (injective) and every day is used (surjective), so it is a **total bijection**.` },
  { b: "p22s", n: 4, g: "rel", topic: "jectives",
    q: R`Given:
  Student = { Ann, Ben, Cal, Dee }
  Locker = { L1, L2, L3, L4, L5 }
  Staff = { Kay, Lee }
  hasLocker = { Ann |-> L1, Ben |-> L3, Cal |-> L2, Dee |-> L5 }
  tutor = { Ann |-> Kay, Ben |-> Kay, Cal |-> Lee, Dee |-> Lee }

What kind of function is each one?`,
    lab: ["hasLocker", "tutor"],
    o: ["total injection «Student >-> Locker», not surjective · total surjection «Student -->> Staff», not injective",
      "total bijection «Student >->> Locker» · total surjection «Student -->> Staff», not injective",
      "partial injection «Student >+> Locker» · total injection «Student >-> Staff»",
      "total injection «Student >-> Locker», not surjective · just a relation, as Kay has two students"],
    a: R`**hasLocker**: every student has exactly one locker (total), no two share one (injective), but L4 is unused, so not surjective: «Student >-> Locker». **tutor**: every student has one tutor (total), both Kay and Lee are used (surjective), but Kay tutors two students, so not injective: «Student -->> Staff». A value used twice never stops a relation being a function; only one **input** with two values does.` },

  { b: "p22", n: 5, g: "write", orig: true, topic: "seqs",
    q: R`Define a B-Machine for the tiny airline company OneFlight:
· it specifies a single plane's flight route
· the airline serves Berlin, Dublin, Geneva, London, Madrid, Paris and Rome
· the route is a sequence of cities, from the departure city to the destination city
· the route has a maximum length (maximum number of cities)
· it is a one-way flight, so no city can occur on the route more than once
(a) Sets, constants, variables, invariant and initialisation (7 marks). (b) RouteStatus: reports whether the route is empty, full, only has the departure city, or can be extended (3 marks).

Which invariant fits the route?`,
    o: ["«route : iseq(CITY) & size(route) <= MaxLength»",
      "«route : seq(CITY) & size(route) <= MaxLength»",
      "«route <: CITY & card(route) <= MaxLength»",
      "«route : iseq(CITY) & size(route) = MaxLength»"],
    a: R`A route has an **order**, so it is a sequence, and no city may repeat, so it is an **injective** sequence «iseq(CITY)». The length is capped with «size(route) <= MaxLength» (not «=», which would force it to be always full and make «[]» invalid). A plain set loses the order; «seq» allows a city twice. Full machine below; the order of the IF branches decides what an empty route with «MaxLength = 1» reports, which is fine either way.`,
    code: R`MACHINE OneFlight
SETS
  CITY = { Berlin, Dublin, Geneva, London, Madrid, Paris, Rome };
  STATUS = { Route_Empty, Route_Full, Departure_Only, Can_Be_Extended }
CONSTANTS
  MaxLength
PROPERTIES
  MaxLength : NAT1 & MaxLength <= card(CITY)
VARIABLES
  route
INVARIANT
  route : iseq(CITY) & size(route) <= MaxLength
INITIALISATION
  route := []
OPERATIONS
  status <-- RouteStatus =
    IF route = [] THEN status := Route_Empty
    ELSIF size(route) = MaxLength THEN status := Route_Full
    ELSIF size(route) = 1 THEN status := Departure_Only
    ELSE status := Can_Be_Extended
    END
END` },
  { b: "p22s", n: 5, g: "write", topic: "seqs",
    q: R`Extend OneFlight (route : iseq(CITY) & size(route) <= MaxLength) with an operation that adds a city to the end of the route and reports what happened.

Which body is right?`,
    o: ["«IF cc : ran(route) THEN rr := Already_On_Route ELSIF size(route) = MaxLength THEN rr := Route_Full ELSE route := route <- cc || rr := City_Added END»",
      "«IF cc : ran(route) THEN rr := Already_On_Route ELSIF size(route) = MaxLength THEN rr := Route_Full ELSE route := cc -> route || rr := City_Added END»",
      "«IF cc : dom(route) THEN rr := Already_On_Route ELSIF size(route) = MaxLength THEN rr := Route_Full ELSE route := route <- cc || rr := City_Added END»",
      "«IF size(route) < MaxLength THEN route := route <- cc || rr := City_Added ELSE rr := Route_Full END»"],
    a: R`The cities on a sequence are its **range** («dom(route)» is the positions 1..n). Adding at the end is «route <- cc» («cc -> route» puts it at the front, making it the new departure city). Both checks are needed: a repeated city breaks «iseq», and a full route breaks «size(route) <= MaxLength». Whole operation: «rr <-- AddCity(cc) = PRE cc : CITY THEN IF … END END».` },

  { b: "p22", n: 6, g: "parts", orig: true, topic: "states",
    q: R`Given the GhostTrainRide machine:
  MACHINE GhostTrainRide
  SETS
    PEOPLE = { Joe, Bob, Ian, Mary, Sue, Mia, Tom, Tim, Zoe, Bill }
  CONSTANTS
    RideCapacity, MaxQueuing
  PROPERTIES
    10 <= card(PEOPLE) &
    RideCapacity : NAT1 & RideCapacity < card(PEOPLE) &
    MaxQueuing : NAT1 & MaxQueuing <= ( RideCapacity * 2 )
  VARIABLES
    onRide, rideQueue
  INVARIANT
    onRide <: PEOPLE & rideQueue <: PEOPLE & onRide /\ rideQueue = {} &
    card(onRide) <= RideCapacity & card(rideQueue) <= MaxQueuing
  INITIALISATION
    onRide := {} || rideQueue := {}

In plain English: (a) explain the three PROPERTIES predicates (3 marks) (b) explain the five INVARIANT predicates (7 marks).

Which plain-English reading of «onRide /\ rideQueue = {}» and «MaxQueuing <= RideCapacity * 2» is right?`,
    o: ["Nobody can be on the ride and in the queue at once · the queue may hold at most twice as many people as the ride",
      "Everyone is either on the ride or in the queue · the queue must always be exactly twice the size of the ride",
      "The ride and the queue are both empty to begin with · the ride holds at most twice as many people as the queue",
      "Nobody can be on the ride and in the queue at once · the queue may hold at most two people more than the ride"],
    a: R`**PROPERTIES** (fixed facts about the constants): 1. there are at least 10 people; 2. the ride holds a positive whole number of people, fewer than the total number of people; 3. the maximum queue length is a positive whole number, at most twice the ride's capacity. **INVARIANT** (true in every state): 1. everyone on the ride is one of the known people; 2. everyone in the queue is one of the known people; 3. nobody is on the ride and in the queue at the same time; 4. the number on the ride never exceeds its capacity; 5. the number queuing never exceeds the maximum queue length. (Use plain English: say "nobody is in both", not "the intersection is empty".)` },
  { b: "p22s", n: 6, g: "parts", topic: "states",
    q: R`Same GhostTrainRide machine, with «RideCapacity = 4» and «MaxQueuing = 6».

Which state breaks the invariant?`,
    o: ["«onRide = {Joe, Bob}» and «rideQueue = {Bob, Ian}»",
      "«onRide = {Joe, Bob, Ian, Mia}» and «rideQueue = {}»",
      "«onRide = {}» and «rideQueue = {Sue, Tom, Tim, Zoe, Bill, Mary}»",
      "«onRide = {Joe}» and «rideQueue = {Bob, Ian, Mia}»"],
    a: R`Bob is both on the ride and in the queue, so «onRide /\ rideQueue = {Bob}», not «{}». The others are fine: 4 on the ride is exactly the capacity (the invariant says «<=»), 6 in the queue is exactly MaxQueuing, and an empty ride is allowed.` },

  { b: "p22", n: 7, g: "write", orig: true, topic: "operations",
    q: R`With reference to the GhostTrainRide machine, add two operations compatible with its declarations:
(a) joinRideQueue(person): the person joins the queue for the ride (5 marks)
(b) getOnRide(person): the person leaves the queue and gets on the ride (5 marks)

Which getOnRide is right?`,
    o: ["«PRE person : rideQueue & card(onRide) < RideCapacity THEN rideQueue := rideQueue - {person} || onRide := onRide \\/ {person} END»",
      "«PRE person : PEOPLE & card(onRide) < RideCapacity THEN rideQueue := rideQueue - {person} || onRide := onRide \\/ {person} END»",
      "«PRE person : rideQueue & card(onRide) <= RideCapacity THEN rideQueue := rideQueue - {person} || onRide := onRide \\/ {person} END»",
      "«PRE person : rideQueue & card(onRide) < RideCapacity THEN onRide := onRide \\/ {person} END»"],
    a: R`getOnRide must only move someone who **is in the queue**, and only when there is room: «card(onRide) < RideCapacity» (with «<=» a full ride could take one more and break the invariant). Both variables change together with «||»; if the person stays in the queue they'd be in both sets, breaking «onRide /\ rideQueue = {}». joinRideQueue needs: a known person, not already queuing, not on the ride, and space in the queue.`,
    code: R`joinRideQueue( person ) =
  PRE person : PEOPLE & person /: rideQueue & person /: onRide &
      card(rideQueue) < MaxQueuing
  THEN rideQueue := rideQueue \/ { person }
  END;

getOnRide( person ) =
  PRE person : rideQueue & card(onRide) < RideCapacity
  THEN rideQueue := rideQueue - { person } ||
       onRide := onRide \/ { person }
  END` },
  { b: "p22s", n: 7, g: "write", topic: "operations",
    q: R`A student writes:
  joinRideQueue( person ) =
    PRE person : PEOPLE & person /: rideQueue
    THEN rideQueue := rideQueue \/ { person }
    END

Which invariant predicates can this break?`,
    o: ["«onRide /\\ rideQueue = {}» and «card(rideQueue) <= MaxQueuing»",
      "Only «card(rideQueue) <= MaxQueuing»: someone on the ride can't call it",
      "«rideQueue <: PEOPLE» and «card(onRide) <= RideCapacity»",
      "None: the precondition already makes every predicate safe"],
    a: R`Nothing stops someone who is **on the ride** joining the queue (they'd be in both sets), and nothing stops the queue growing past MaxQueuing. Add «person /: onRide & card(rideQueue) < MaxQueuing» to the precondition. «rideQueue <: PEOPLE» is safe because «person : PEOPLE», and onRide doesn't change.` },

  { b: "p22", n: 8, g: "hoare",
    q: R`Determine the missing assertions using pre-condition propagation:
  [Assertion 1]
  x := x + 5;
  [Assertion 2]
  x := y;
  [Assertion 3]
  y := 5
  [x > y]`,
    lab: ["A1", "A2", "A3"],
    o: ["«y > 5» · «y > 5» · «x > 5»",
      "«x + 5 > 5» · «y > 5» · «x > 5»",
      "«y > 0» · «y > 5» · «x > 5»",
      "«y > 5» · «x > 5» · «x > y»"],
    a: R`Work **backwards**, replacing the assigned variable in the assertion below. A3: put 5 for y in «x > y»: «x > 5». A2: put y for x in «x > 5»: «y > 5». A1: «x := x + 5» doesn't mention y, so nothing changes: «y > 5». (The value of x at the start doesn't matter, as it is overwritten by «x := y».)` },
  { b: "p22s", n: 8, g: "hoare",
    q: R`Determine the missing assertions:
  [Assertion 1]
  y := y * 2;
  [Assertion 2]
  x := y + 1;
  [Assertion 3]
  y := 3
  [x > y]`,
    lab: ["A1", "A2", "A3"],
    o: ["«y > 1» · «y > 2» · «x > 3»",
      "«y > 2» · «y > 2» · «x > 3»",
      "«y > 1» · «y + 1 > 3» · «x > y»",
      "«y > 4» · «y > 2» · «x > 3»"],
    a: R`A3: y := 3 in «x > y» gives «x > 3». A2: x := y + 1 gives «y + 1 > 3», i.e. «y > 2». A1: y := y * 2 gives «y * 2 > 2», i.e. «y > 1». Check with y = 2: y becomes 4, x = 5, y = 3, and 5 > 3 ✓.` },

  { b: "p22", n: 9, g: "hoare",
    q: R`Determine the missing assertions using pre-condition propagation:
  [Assertion 1]
  IF x > 0 THEN
    [Assertion 2]
    y := 0
    [Assertion 3]
  ELSE
    [Assertion 4]
    x := y
    [Assertion 5]
  END
  [x >= y]`,
    lab: ["A1", "A2", "A3", "A4", "A5"],
    o: ["«true» · «x >= 0» · «x >= y» · «true» · «x >= y»",
      "«x > 0» · «x >= 0» · «x >= y» · «true» · «x >= y»",
      "«true» · «x >= y» · «x >= y» · «y >= x» · «x >= y»",
      "«true» · «x > 0» · «x >= 0» · «false» · «x >= y»"],
    a: R`The postcondition flows into the end of both branches: A3 = A5 = «x >= y». THEN branch: y := 0 gives A2 = «x >= 0». ELSE branch: x := y gives «y >= y», which is always true, so A4 = «true». A1 must give A2 when the test holds and A4 when it fails: «(x > 0 => x >= 0) & (not(x > 0) => true)». Both parts are always true, so A1 = «true»: the program works from any start.` },
  { b: "p22s", n: 9, g: "hoare",
    q: R`Determine the missing assertions:
  [Assertion 1]
  IF x < 5 THEN
    [Assertion 2]
    x := 5
    [Assertion 3]
  ELSE
    [Assertion 4]
    x := x + 1
    [Assertion 5]
  END
  [x >= 5]`,
    lab: ["A1", "A2", "A3", "A4", "A5"],
    o: ["«true» · «true» · «x >= 5» · «x >= 4» · «x >= 5»",
      "«x >= 4» · «true» · «x >= 5» · «x >= 4» · «x >= 5»",
      "«true» · «x < 5» · «x >= 5» · «x >= 5» · «x >= 5»",
      "«true» · «true» · «x >= 5» · «x >= 6» · «x >= 5»"],
    a: R`A3 = A5 = «x >= 5». THEN: x := 5 gives «5 >= 5», always true: A2 = «true». ELSE: x := x + 1 gives «x + 1 >= 5», i.e. A4 = «x >= 4». A1: «(x < 5 => true) & (x >= 5 => x >= 4)»; both always hold, so A1 = «true».` },

  { b: "p22", n: 10, g: "hoare",
    q: R`Which of the following Hoare triples are valid? Give counterexamples for the invalid ones.
  (a) [y > 0] y := x [x > 0]
  (b) [x > 0] x := x + 1 [x = x + 1]
  (c) [x > y] y := x + 1 [y > x]`,
    o: ["Only (c) is valid · (a) fails with y = 1, x = 0 · (b) fails for any x, e.g. x = 1, since x = x + 1 is never true",
      "Only (a) is valid · (b) fails with x = 1, since 2 ≠ 1 · (c) fails with x = 2, y = 1, as y becomes 3",
      "(b) and (c) are valid · (a) fails with y = 1, x = 0 · (b) holds because x really does go up by 1",
      "All three are invalid · (a) fails with y = 1, x = 0 · (b) fails with x = 1 · (c) fails with x = 1, y = 0"],
    a: R`Check each with the weakest precondition (put the expression into the postcondition). (a) wp = «x > 0»; the precondition «y > 0» says nothing about x, so it is **invalid**: y = 1, x = 0 ends with x = 0. (b) The postcondition «x = x + 1» compares the new x with itself plus 1: false in every state, so **invalid**: x = 1 ends with x = 2 and 2 = 3 is false. (c) wp = «x + 1 > x», always true, so it is **valid** whatever the precondition.` },
  { b: "p22s", n: 10, g: "hoare",
    q: R`Which of these Hoare triples are valid?
  (1) [x > 0] y := x + 1 [y > 1]
  (2) [x = y] x := x + 1 [x > y]
  (3) [y >= 0] x := y - 1 [x >= 0]`,
    o: ["(1) and (2) are valid · (3) fails with y = 0, giving x = −1",
      "Only (1) is valid · (2) fails with x = y = 0 · (3) fails with y = 0",
      "All three are valid, since each precondition is strong enough",
      "(2) and (3) are valid · (1) fails with x = 1, giving y = 1"],
    a: R`(1) wp = «x + 1 > 1» = «x > 0»: exactly the precondition, **valid**. (2) wp = «x + 1 > y»; from x = y it follows, **valid**. (3) wp = «y - 1 >= 0» = «y >= 1»; the precondition allows y = 0, then x = −1, **invalid**.` },

  /* ══════════ 2023 In-Class Test mock ══════════ */
  { b: "m23", n: 1, g: "sets", orig: true, topic: "setops",
    q: R`Given the sets:
  Animal = { Bat, Crocodile, Dog, Parrot, Toad, Wasp }
  Flying <: Animal & Flying = { Bat, Parrot, Wasp }
  Furry <: Animal & Furry = { Bat, Dog }

Evaluate (2 marks each): 1. Flying \/ Furry 2. Animal - Furry 3. card(Furry /\ Flying) 4. card({Flying}) 5. POW(Furry)`,
    lab: ["1", "2", "3", "4", "5"],
    o: ["«{Bat, Dog, Parrot, Wasp}» · «{Crocodile, Parrot, Toad, Wasp}» · 1 · 1 · «{{}, {Bat}, {Dog}, {Bat, Dog}}»",
      "«{Bat, Dog, Parrot, Wasp}» · «{Crocodile, Parrot, Toad, Wasp}» · 1 · 3 · «{{}, {Bat}, {Dog}, {Bat, Dog}}»",
      "«{Bat, Bat, Dog, Parrot, Wasp}» · «{Crocodile, Toad}» · 1 · 1 · «{{Bat}, {Dog}, {Bat, Dog}}»",
      "«{Bat, Dog, Parrot, Wasp}» · «{Crocodile, Parrot, Toad, Wasp}» · 2 · 1 · «{Bat, Dog}»"],
    a: R`1. Union, each element once: «{Bat, Dog, Parrot, Wasp}». 2. Every animal that is not furry: «{Crocodile, Parrot, Toad, Wasp}». 3. Only Bat is furry and flying: «card({Bat}) = 1». 4. «{Flying}» is a set with **one** element (the set Flying itself), so 1, not 3. 5. All subsets of a 2-element set, 2² = 4: «{ {}, {Bat}, {Dog}, {Bat, Dog} }».` },
  { b: "m23s", n: 1, g: "sets", topic: "setops",
    q: R`Given:
  Sport = { Chess, Golf, Hockey, Polo, Rugby, Tennis }
  Team <: Sport & Team = { Hockey, Polo, Rugby }
  Ball <: Sport & Ball = { Golf, Hockey, Polo, Rugby, Tennis }

Evaluate: 1. Team \/ Ball 2. Sport - Ball 3. card(Team /\ Ball) 4. card({Team, Ball}) 5. POW(Sport - Ball)`,
    lab: ["1", "2", "3", "4", "5"],
    o: ["«{Golf, Hockey, Polo, Rugby, Tennis}» · «{Chess}» · 3 · 2 · «{{}, {Chess}}»",
      "«{Golf, Hockey, Polo, Rugby, Tennis}» · «{Chess}» · 3 · 8 · «{{}, {Chess}}»",
      "«{Hockey, Polo, Rugby}» · «{Chess}» · 3 · 2 · «{{Chess}}»",
      "«{Golf, Hockey, Polo, Rugby, Tennis}» · «{Chess, Golf, Tennis}» · 5 · 2 · «{{}, {Chess}}»"],
    a: R`1. Team is inside Ball, so the union is just Ball. 2. Only Chess is not a ball sport: «{Chess}». 3. «Team /\ Ball = Team», 3 elements. 4. «{Team, Ball}» has two elements, the two sets themselves: 2. 5. Subsets of «{Chess}»: «{ {}, {Chess} }».` },

  { b: "m23", n: 2, g: "quant", orig: true, topic: "quant",
    q: R`Given:
  A <: NAT & A = { 1, 2, 3, 4, 5 }
  B <: NAT & B = { 2, 3, 5, 7 }

Explain what each formula means and decide which are true (2 marks each):
  1. (A <: B) <=> (B <<: A)
  2. !(n).(n : A => n + 1 : B)
  3. #(n).(n : B & n + 1 : A)
  4. !(n).(n : A => #(m).(m : B & m < n))
  5. #(n).(n : A & !(m).(m : B => m < n))`,
    lab: ["1", "2", "3", "4", "5"],
    o: ["T · F · T · F · F", "F · F · T · F · F", "T · T · T · F · F", "T · F · T · T · F"],
    a: R`1. "A is a subset of B exactly when B is a proper subset of A." A <: B is false (1 is not in B); B <<: A is false (7 is not in A). false <=> false is **true**. (The paper prints «B < A»; read it as a proper subset.) 2. "Every n in A has n + 1 in B." n = 3 gives 4, not in B: **false**. 3. "Some n in B has n + 1 in A." n = 2 gives 3 ∈ A: **true**. 4. "Every n in A has some m in B smaller than it." n = 1: nothing in B is below 1: **false**. 5. "Some n in A is bigger than everything in B." It would have to beat 7, but A stops at 5: **false**.` },
  { b: "m23s", n: 2, g: "quant", topic: "quant",
    q: R`Given:
  A <: NAT & A = { 1, 3, 5 }
  B <: NAT & B = { 2, 3, 4, 6 }

Which are true?
  1. !(n).(n : A => n mod 2 = 1)
  2. #(n).(n : A & n : B)
  3. !(n).(n : B => n + 1 /: A)
  4. #(n).(n : B & !(m).(m : A => m < n))
  5. !(n).(n : A => #(m).(m : B & m = n + 1))`,
    lab: ["1", "2", "3", "4", "5"],
    o: ["T · T · F · T · T", "T · T · T · T · T", "T · F · F · T · T", "T · T · F · F · T"],
    a: R`1. Every element of A is odd: **true**. 2. Some number is in both (3): **true**. 3. "No n in B has n + 1 in A": n = 2 gives 3 ∈ A, **false**. 4. "Some n in B is bigger than everything in A": 6 > 5, **true**. 5. "Each n in A has n + 1 in B": 2, 4, 6 are all in B, **true**.` },

  { b: "m23", n: 3, g: "rel", orig: true, topic: "algebra",
    q: R`Given:
  Animal = { Bat, Crocodile, Dog, Parrot, Toad, Wasp }
  Skin = { Fur, Feathers, Neither }
  Size = { Tiny, Small, Medium, Large }
  skinType : Animal <-> Skin
  skinType = { Bat |-> Fur, Crocodile |-> Neither, Dog |-> Fur, Parrot |-> Feathers, Toad |-> Neither, Wasp |-> Neither }
  sizes : Animal <-> Size
  sizes = { Bat |-> Small, Crocodile |-> Medium, Crocodile |-> Large, Dog |-> Small, Dog |-> Medium, Parrot |-> Small, Toad |-> Tiny, Toad |-> Small, Wasp |-> Tiny }

Determine (2 marks each): 1. the kind of relation of skinType 2. dom(Animal * Skin - skinType) 3. skinType~ 4. (sizes ; skinType) 5. sizes[{Toad}]`,
    lab: ["1", "2", "3", "4", "5"],
    o: ["total surjection, not injective · Animal · «{Fur|->Bat, Neither|->Crocodile, Fur|->Dog, Feathers|->Parrot, Neither|->Toad, Neither|->Wasp}» · not defined (types don't match) · «{Tiny, Small}»",
      "total bijection · Animal · «{Fur|->Bat, Neither|->Crocodile, Fur|->Dog, Feathers|->Parrot, Neither|->Toad, Neither|->Wasp}» · not defined (types don't match) · «{Tiny, Small}»",
      "total surjection, not injective · «{}» · «{Fur|->Bat, Neither|->Crocodile, Fur|->Dog, Feathers|->Parrot, Neither|->Toad, Neither|->Wasp}» · «{Small|->Fur, Tiny|->Neither}» · «{Tiny, Small}»",
      "partial function, not surjective · Animal · «{Bat|->Fur, Dog|->Fur}» · not defined (types don't match) · «{Tiny}»"],
    a: R`1. Every animal has exactly one skin (total function); Fur is used twice (not injective); Fur, Feathers and Neither are all used (surjective): a **total surjection** «Animal -->> Skin». 2. «Animal * Skin» pairs every animal with all 3 skins; removing skinType leaves 2 per animal, so every animal is still there: «dom = Animal». 3. The paper's item 3 has lost a symbol; it is the inverse «skinType~»: flip every pair. 4. «sizes ; skinType» would need sizes' values (Size) to be skinType's inputs (Animal). The types don't match, so it is not defined (a type error). 5. Toad is Tiny and Small: «{Tiny, Small}».` },
  { b: "m23s", n: 3, g: "rel", topic: "algebra",
    q: R`Given:
  Pet = { Cat, Dog, Fish, Rabbit }
  Food = { Meat, Pellets, Flakes }
  eats : Pet <-> Food
  eats = { Cat |-> Meat, Dog |-> Meat, Dog |-> Pellets, Fish |-> Flakes, Rabbit |-> Pellets }

Determine: 1. the kind of relation 2. eats~[{Pellets}] 3. dom(eats |> {Meat}) 4. eats[{Cat, Fish}] 5. card(eats)`,
    lab: ["1", "2", "3", "4", "5"],
    o: ["just a relation · «{Dog, Rabbit}» · «{Cat, Dog}» · «{Meat, Flakes}» · 5",
      "total function · «{Dog, Rabbit}» · «{Cat, Dog}» · «{Meat, Flakes}» · 4",
      "just a relation · «{Pellets}» · «{Meat}» · «{Meat, Flakes}» · 5",
      "just a relation · «{Dog, Rabbit}» · «{Cat, Dog}» · «{Cat, Fish}» · 3"],
    a: R`1. Dog eats two foods, so it is not a function: just a relation. 2. Inverse image: who eats Pellets? «{Dog, Rabbit}». 3. Keep pairs ending in Meat («Cat |-> Meat, Dog |-> Meat»), then take the domain: «{Cat, Dog}». 4. What Cat and Fish eat: «{Meat, Flakes}». 5. card counts pairs: **5** (not the 4 pets).` },

  { b: "m23", n: 4, g: "seq", orig: true, topic: "seqmore",
    q: R`Given:
  Names = { George, John, Mary, Paul, Peter, Ringo }
  S : seq(Names) & S = [ John, Paul, George, Ringo ]
  T : seq(Names) & T = [ Peter, Paul, Mary ]

Determine (2 marks each): 1. S ^ T 2. ran(T) 3. John -> S 4. S /\ T 5. tail(S)`,
    lab: ["1", "2", "3", "4", "5"],
    o: ["«[John, Paul, George, Ringo, Peter, Paul, Mary]» · «{Peter, Paul, Mary}» · «[John, John, Paul, George, Ringo]» · «{2 |-> Paul}» · «[Paul, George, Ringo]»",
      "«[John, Paul, George, Ringo, Peter, Mary]» · «{Peter, Paul, Mary}» · «[John, Paul, George, Ringo]» · «{Paul}» · «[Paul, George, Ringo]»",
      "«[John, Paul, George, Ringo, Peter, Paul, Mary]» · «{1, 2, 3}» · «[John, John, Paul, George, Ringo]» · «{2 |-> Paul}» · «[Ringo]»",
      "«[John, Paul, George, Ringo, Peter, Paul, Mary]» · «{Peter, Paul, Mary}» · «[John, Paul, George, Ringo, John]» · «[Paul]» · «[Paul, George, Ringo]»"],
    a: R`1. Concatenation keeps everything, duplicates too: «[John, Paul, George, Ringo, Peter, Paul, Mary]». 2. The range is the set of values: «{Peter, Paul, Mary}» («{1, 2, 3}» is the domain). 3. «->» puts an element at the **front**, even if it is already there: «[John, John, Paul, George, Ringo]». 4. A sequence is a set of pairs «index |-> value». Only position 2 holds the same name in both: «{2 |-> Paul}» (a set of pairs, not a sequence, as it has no position 1). 5. Everything but the first: «[Paul, George, Ringo]». (The paper types S and T as «seq(NAT)», a slip for «seq(Names)».)` },
  { b: "m23s", n: 4, g: "seq", topic: "seqmore",
    q: R`Given:
  X : seq(NAT) & X = [ 4, 7, 4, 1 ]
  Y : seq(NAT) & Y = [ 7, 2 ]

Determine: 1. Y ^ X 2. ran(X) 3. X <- 9 4. front(X) 5. X \|/ 2`,
    lab: ["1", "2", "3", "4", "5"],
    o: ["«[7, 2, 4, 7, 4, 1]» · «{1, 4, 7}» · «[4, 7, 4, 1, 9]» · «[4, 7, 4]» · «[4, 1]»",
      "«[4, 7, 4, 1, 7, 2]» · «{1, 4, 7}» · «[4, 7, 4, 1, 9]» · «[4, 7, 4]» · «[4, 1]»",
      "«[7, 2, 4, 7, 4, 1]» · «{4, 7, 4, 1}» · «[9, 4, 7, 4, 1]» · «[4, 7, 4]» · «[4, 7]»",
      "«[7, 2, 4, 7, 4, 1]» · «{1, 4, 7}» · «[4, 7, 4, 1, 9]» · «[7, 4, 1]» · «[4, 7]»"],
    a: R`1. Y first, then X: «[7, 2, 4, 7, 4, 1]». 2. A set has no repeats or order: «{1, 4, 7}». 3. «<-» adds at the **end**: «[4, 7, 4, 1, 9]». 4. front drops the last element: «[4, 7, 4]» (tail drops the first). 5. «\|/ 2» drops the first 2 («/|\ 2» would keep them): «[4, 1]».` },

  { b: "m23", n: 5, g: "write", orig: true, topic: "operations",
    q: R`Write a B machine Gadgets: there are three types of gadget (clunky, dodgy, questionable) and three types of machine part (cogs, hinges, levers). A clunky gadget needs a cog and a hinge; a dodgy one a cog and a lever; a questionable one a hinge and a lever. Initially we have 5 of each part. The machine keeps track of how many of each part we have, and provides an operation to try to create any type of gadget for which we have enough parts, updating the supply.

Which body for «res <-- make(gg)» is right?`,
    o: ["«IF !pp.(pp : needs(gg) => stock(pp) > 0) THEN stock := stock <+ %pp.(pp : needs(gg) | stock(pp) - 1) || res := Made ELSE res := Not_Enough END»",
      "«IF !pp.(pp : needs(gg) => stock(pp) > 0) THEN stock := %pp.(pp : needs(gg) | stock(pp) - 1) || res := Made ELSE res := Not_Enough END»",
      "«IF #pp.(pp : needs(gg) & stock(pp) > 0) THEN stock := stock <+ %pp.(pp : needs(gg) | stock(pp) - 1) || res := Made ELSE res := Not_Enough END»",
      "«stock := stock <+ %pp.(pp : needs(gg) | stock(pp) - 1) || res := Made»"],
    a: R`Check that **every** part the gadget needs is in stock (∀, not ∃: one part is not enough), then take one of each with override, so the third part keeps its count. Without «stock <+», stock would shrink to just the two used parts and break «stock : PART --> NAT». Without the IF, a count could go below 0. Using a constant «needs» keeps the operation short; three IF branches (one per gadget) also earn the marks.`,
    code: R`MACHINE Gadgets
SETS
  GADGET = { Clunky, Dodgy, Questionable };
  PART = { Cog, Hinge, Lever };
  RESULT = { Made, Not_Enough }
CONSTANTS
  needs
PROPERTIES
  needs : GADGET --> POW(PART) &
  needs = { Clunky |-> {Cog, Hinge}, Dodgy |-> {Cog, Lever},
            Questionable |-> {Hinge, Lever} }
VARIABLES
  stock
INVARIANT
  stock : PART --> NAT
INITIALISATION
  stock := PART * {5}
OPERATIONS
  res <-- make( gg ) =
    PRE gg : GADGET
    THEN
      IF !pp.(pp : needs(gg) => stock(pp) > 0)
      THEN stock := stock <+ %pp.(pp : needs(gg) | stock(pp) - 1) ||
           res := Made
      ELSE res := Not_Enough
      END
    END
END` },
  { b: "m23s", n: 5, g: "write", topic: "operations",
    q: R`Using the Gadgets machine (stock : PART --> NAT, needs : GADGET --> POW(PART), RESPONSE = { Yes, No }), add an operation «ans <-- canMake(gg)» that says whether gadget gg could be made now, without changing anything.

Which body is right?`,
    o: ["«IF needs(gg) <: dom(stock |> NAT1) THEN ans := Yes ELSE ans := No END»",
      "«IF needs(gg) <: dom(stock) THEN ans := Yes ELSE ans := No END»",
      "«IF needs(gg) /\\ dom(stock |> NAT1) /= {} THEN ans := Yes ELSE ans := No END»",
      "«IF needs(gg) <: ran(stock |> NAT1) THEN ans := Yes ELSE ans := No END»"],
    a: R`«stock |> NAT1» keeps the parts with a count of at least 1; its domain is the set of parts in stock. gg can be made when **all** its parts are in that set: a subset test. «dom(stock)» is every part (counts of 0 too). A non-empty intersection only means one part is there. The range holds counts, not parts. Wrap as «ans <-- canMake(gg) = PRE gg : GADGET THEN IF … END END».` },

  { b: "m23", n: 6, g: "write", orig: true, topic: "seqmore",
    q: R`Given the incomplete machine:
  MACHINE Palindromes
  VARIABLES
    pals
  INVARIANT
    pals <: seq(NAT) & TODO
  INITIALISATION
    pals := {}
  OPERATIONS
    addEmpty = TODO;
    append(nn) = TODO
  END

Provide: 1. the rest of the invariant: every sequence in pals is a palindrome, e.g. [1,10,5,10,1] (4 marks) 2. addEmpty, which adds an empty sequence to pals (3 marks) 3. append(nn), which adds nn to the front and back of all the sequences in pals (3 marks).

Which invariant is right?`,
    o: ["«!ss.(ss : pals => ss = rev(ss))»",
      "«!ss.(ss : pals => ss = tail(ss))»",
      "«#ss.(ss : pals & ss = rev(ss))»",
      "«!ss.(ss : pals => first(ss) = last(ss))»"],
    a: R`A palindrome reads the same backwards, so it equals its reverse, and this must hold for **every** sequence in pals (∀, not ∃). Matching only first and last misses e.g. «[1, 2, 3, 1]». «first»/«last» also fail on the empty sequence. Operations: «addEmpty = BEGIN pals := pals \/ {[]} END» and «append(nn) = PRE nn : NAT THEN pals := { ss | #tt.(tt : pals & ss = (nn -> tt) <- nn) } END». Wrapping a palindrome in the same number on both sides keeps it a palindrome, so the invariant still holds.` },
  { b: "m23s", n: 6, g: "write", topic: "seqmore",
    q: R`Same Palindromes machine. Which new operation keeps the invariant «!ss.(ss : pals => ss = rev(ss))» true?`,
    o: ["«addPair(nn) = PRE nn : NAT THEN pals := pals \\/ {[nn, nn]} END»",
      "«addPair(nn) = PRE nn : NAT THEN pals := pals \\/ {[nn, nn + 1]} END»",
      "«addFront(nn) = PRE nn : NAT THEN pals := { nn -> ss | ss : pals } END»",
      "«addAll(ss) = PRE ss : seq(NAT) THEN pals := pals \\/ {ss} END»"],
    a: R`«[nn, nn]» reads the same both ways, so adding it is safe. «[nn, nn + 1]» is not a palindrome. Putting nn only at the front breaks every non-empty palindrome (e.g. «[3]» becomes «[nn, 3]»). Adding any sequence ss could add a non-palindrome unless the precondition also says «ss = rev(ss)».` },

  { b: "m23", n: 7, g: "write", orig: true, topic: "restrict",
    q: R`Consider this incomplete machine:
  MACHINE Tokens
  SETS
    SHAPES = { Circle, Ellipse, Square, Triangle };
    COLOURS = { Red, Yellow, Green, Blue };
    RESPONSES = { Yes, No }
  VARIABLES
    tokens

1. tokens records the tokens (shape and colour combinations) created so far: give its invariant and initialisation (2 marks). 2. coloursSeen(shape) returns the set of colours that shape has been created with (3 marks). 3. shapesSeen(colour) returns the set of shapes created with that colour (3 marks). 4. allDone returns Yes if every combination has been created, No otherwise (2 marks).

Which shapesSeen is right?`,
    o: ["«ss <-- shapesSeen(colour) = PRE colour : COLOURS THEN ss := tokens~[{colour}] END»",
      "«ss <-- shapesSeen(colour) = PRE colour : COLOURS THEN ss := tokens[{colour}] END»",
      "«ss <-- shapesSeen(colour) = PRE colour : COLOURS THEN ss := dom(tokens) END»",
      "«ss <-- shapesSeen(colour) = PRE colour : COLOURS THEN ss := card(tokens |> {colour}) END»"],
    a: R`tokens is a relation from shapes to colours, «tokens : SHAPES <-> COLOURS» (or «tokens <: SHAPES * COLOURS»), initialised to «{}». coloursSeen uses the **image**: «cs := tokens[{shape}]». shapesSeen goes the other way, so it uses the inverse: «tokens~[{colour}]», equally «dom(tokens |> {colour})». «tokens[{colour}]» is a type error (colour is not a shape), and card would give a number, not a set. allDone compares with every combination: «IF tokens = SHAPES * COLOURS THEN rr := Yes ELSE rr := No END».` },
  { b: "m23s", n: 7, g: "write", topic: "restrict",
    q: R`Same Tokens machine. Add «nn <-- tokensLeft», returning how many shape/colour combinations have not been made yet.

Which body is right?`,
    o: ["«nn := card(SHAPES * COLOURS) - card(tokens)»",
      "«nn := card(SHAPES) - card(dom(tokens))»",
      "«nn := card(SHAPES) + card(COLOURS) - card(tokens)»",
      "«nn := card(COLOURS) - card(ran(tokens))»"],
    a: R`There are 4 × 4 = 16 combinations, «card(SHAPES * COLOURS)», and tokens holds the ones made (each pair once, since it is a set). So the number left is 16 minus «card(tokens)». Counting shapes or colours only tells you which shapes or colours have appeared, not which pairs. 4 + 4 counts sets, not pairs.` },

  { b: "m23", n: 8, g: "parts", orig: true, topic: "machine",
    q: R`Explain the role each of these plays in the definition of a machine (2 marks each): 1. PROPERTIES 2. INVARIANT 3. INITIALISATION 4. OPERATIONS 5. ASSERTIONS`,
    lab: ["PROPERTIES", "INVARIANT", "INITIALISATION", "OPERATIONS", "ASSERTIONS"],
    o: ["fixes the constants · always true of the variables · first values, must make the invariant true · how the state changes or is read, must keep the invariant · facts that follow from the invariant, proved as lemmas",
      "lists the variables · always true of the constants · first values, may break the invariant · how the state changes or is read, must keep the invariant · run-time checks that stop the machine",
      "fixes the constants · always true of the variables · first values, must make the invariant true · conditions checked before each call · extra conditions added to the invariant",
      "always true of the variables · fixes the constants · how the state changes or is read · first values, must make the invariant true · facts that follow from the invariant, proved as lemmas"],
    a: R`**PROPERTIES**: conditions defining or constraining the CONSTANTS (and sets), e.g. «MaxLength : NAT1 & MaxLength <= 7»; they never change. **INVARIANT**: the types of the VARIABLES plus the conditions that must hold in **every** state the machine can reach. **INITIALISATION**: gives every variable a first value, and that state must satisfy the invariant. **OPERATIONS**: how the outside world reads or changes the state; each one, called with its precondition true, must keep the invariant true. **ASSERTIONS**: extra facts that **follow from** the invariant (and properties); the tool proves them once, and they then help prove other obligations. They add no new restriction.` },
  { b: "m23s", n: 8, g: "parts", topic: "machine",
    q: R`Where does each line belong in a machine?
  (i) MaxSize : NAT1 & MaxSize <= 50
  (ii) card(queue) <= MaxSize
  (iii) queue := {}`,
    lab: ["(i)", "(ii)", "(iii)"],
    o: ["PROPERTIES · INVARIANT · INITIALISATION",
      "INVARIANT · PROPERTIES · INITIALISATION",
      "PROPERTIES · ASSERTIONS · OPERATIONS",
      "CONSTANTS · INVARIANT · PROPERTIES"],
    a: R`(i) constrains a constant (MaxSize never changes), so it is a PROPERTY; CONSTANTS only lists the name. (ii) must stay true of a variable in every state: INVARIANT. (iii) gives queue its first value: INITIALISATION (and «{}» satisfies the invariant, as 0 <= MaxSize).` },

  { b: "m23", n: 9, g: "write", orig: true, topic: "seqs",
    q: R`Define a B-Machine for the tiny airline OneFlight (same requirements as the 2022 paper: a single route through Berlin, Dublin, Geneva, London, Madrid, Paris and Rome, a sequence from departure to destination, a maximum length, no city twice). 1. Sets, constants, variables, invariant and initialisation (7 marks). 2. RouteStatus: reports whether the route is empty, full, only has the departure city, or can be extended (3 marks).

Which RouteStatus is right?`,
    o: ["«IF route = [] THEN st := Empty ELSIF size(route) = MaxLength THEN st := Full ELSIF size(route) = 1 THEN st := Departure_Only ELSE st := Can_Extend END»",
      "«IF route = [] THEN st := Empty ELSIF size(route) = MaxLength THEN st := Full ELSE st := Can_Extend END»",
      "«PRE route /= [] THEN IF size(route) = MaxLength THEN st := Full ELSIF size(route) = 1 THEN st := Departure_Only ELSE st := Can_Extend END END»",
      "«IF route = [] THEN st := Empty ELSIF card(route) > MaxLength THEN st := Full ELSIF size(route) = 1 THEN st := Departure_Only ELSE st := Can_Extend END»"],
    a: R`An enquiry reports, so it must cover **all four** cases with IF/ELSIF and needs no precondition: a PRE «route /= []» would make asking about an empty route illegal instead of reporting it. "Full" means size equals the maximum; «> MaxLength» can never happen, because the invariant forbids it. The full machine is the same as the 2022 answer: «CITY» set, «MaxLength : NAT1 & MaxLength <= card(CITY)», «route : iseq(CITY) & size(route) <= MaxLength», «route := []».` },
  { b: "m23s", n: 9, g: "write", topic: "seqs",
    q: R`In OneFlight, «MaxLength = 4». What does RouteStatus report for each route?
  (i) [ Paris ]
  (ii) [ Rome, Paris, Berlin, Dublin ]
  (iii) [ London, Madrid ]`,
    lab: ["(i)", "(ii)", "(iii)"],
    o: ["Departure_Only · Full · Can_Extend",
      "Empty · Full · Can_Extend",
      "Departure_Only · Can_Extend · Can_Extend",
      "Can_Extend · Full · Departure_Only"],
    a: R`(i) one city: just the departure city. (ii) 4 cities = MaxLength: full. (iii) 2 of 4: can be extended. A route with exactly one city is not empty; there is nothing else to fly to yet.` },

  { b: "m23", n: 10, g: "parts", orig: true, topic: "states",
    q: R`Given the GhostTrainRide machine:
  MACHINE GhostTrainRide
  SETS
    PEOPLE = { Joe, Bob, Ian, Mary, Sue, Mia, Tom, Tim, Zoe, Bill }
  CONSTANTS
    RideCapacity, MaxQueuing
  PROPERTIES
    10 <= card(PEOPLE) &
    RideCapacity : NAT1 & RideCapacity < card(PEOPLE) &
    MaxQueuing : NAT1 & MaxQueuing <= ( RideCapacity * 2 )
  VARIABLES
    onRide, rideQueue
  INVARIANT
    onRide <: PEOPLE & rideQueue <: PEOPLE & onRide /\ rideQueue = {} &
    card(onRide) <= RideCapacity & card(rideQueue) <= MaxQueuing
  INITIALISATION
    onRide := {} || rideQueue := {}

In plain English: 1. explain the three PROPERTIES predicates (3 marks) 2. explain the five INVARIANT predicates (7 marks).

Which reading of the PROPERTIES is right?`,
    o: ["At least 10 people exist · the ride holds at least one person but fewer than everyone · the queue limit is at least one and at most double the ride size",
      "Exactly 10 people are on the ride · the ride holds every person · the queue limit is exactly double the ride size",
      "At least 10 people are queuing · the ride holds at least one person but fewer than everyone · the queue limit is at most double the ride size",
      "At least 10 people exist · the ride holds at most 10 people · the queue limit is at least one and at least double the ride size"],
    a: R`PROPERTIES talk about the **constants** and the set PEOPLE, not the changing state: 1. there are at least 10 people altogether; 2. the ride's capacity is a positive whole number, smaller than the number of people (so not everyone fits); 3. the longest allowed queue is a positive whole number, no more than twice the ride's capacity. The five INVARIANT predicates: riders are known people; queuers are known people; nobody is both riding and queuing; never more riders than the capacity; never more queuers than the queue limit.` },
  { b: "m23s", n: 10, g: "parts", topic: "states",
    q: R`In GhostTrainRide, card(PEOPLE) = 10 and «RideCapacity = 4». Which values of MaxQueuing do the PROPERTIES allow?`,
    o: ["1 to 8", "0 to 8", "1 to 9", "exactly 8"],
    a: R`«MaxQueuing : NAT1» means at least 1, and «MaxQueuing <= RideCapacity * 2» means at most 8. So any of 1, 2, …, 8. (RideCapacity = 4 is itself allowed: 1 <= 4 < 10.)` },

  /* ══════════ In-Class Test mock (with example answers) ══════════ */
  { b: "mk", n: 1, g: "sets", orig: true, topic: "setops",
    q: R`Given:
  ANIMAL = { Cat, Dog, Hamster, Hyena, Wolf, Turtle }
  FOOD = { Meat, Veg, Cheese }
  Pet <: ANIMAL & Pet = { Cat, Dog, Hamster, Turtle }
  Mammal <: ANIMAL & Mammal = { Cat, Dog, Hamster, Hyena, Wolf }
  eats : ANIMAL --> FOOD
  eats = { Cat |-> Meat, Dog |-> Meat, Hamster |-> Veg, Hyena |-> Meat, Wolf |-> Meat, Turtle |-> Veg }

Evaluate (2 marks each): 1. Mammal /\ Pet 2. card(Pet) 3. eats(Hamster) 4. ANIMAL - Mammal 5. ran(eats)`,
    lab: ["1", "2", "3", "4", "5"],
    o: ["«{Cat, Dog, Hamster}» · 4 · Veg · «{Turtle}» · «{Meat, Veg}»",
      "«{Cat, Dog, Hamster}» · 4 · Veg · «{Turtle}» · «{Meat, Veg, Cheese}»",
      "«{Cat, Dog, Hamster, Hyena, Wolf, Turtle}» · 4 · Veg · «{Turtle}» · «{Meat, Veg}»",
      "«{Cat, Dog, Hamster}» · 6 · Meat · «{Hyena, Wolf}» · «{Meat, Veg}»"],
    a: R`1. Pets that are mammals: «{Cat, Dog, Hamster}». 2. **4** pets. 3. «eats(Hamster) = Veg». 4. The only animal that is not a mammal: «{Turtle}». 5. The foods actually eaten: «{Meat, Veg}». Cheese is in FOOD but no animal maps to it, so it is not in the range. (These match the mock's example answer.)` },
  { b: "mks", n: 1, g: "sets", topic: "setops",
    q: R`Given:
  Instrument = { Cello, Drum, Flute, Harp, Piano, Violin }
  FAMILY = { String, Wind, Percussion, Keyboard }
  Strings <: Instrument & Strings = { Cello, Harp, Violin }
  Orchestra <: Instrument & Orchestra = { Cello, Drum, Flute, Harp, Violin }
  family : Instrument --> FAMILY
  family = { Cello |-> String, Drum |-> Percussion, Flute |-> Wind, Harp |-> String, Piano |-> Keyboard, Violin |-> String }

Evaluate: 1. Strings /\ Orchestra 2. card(Orchestra) 3. family(Flute) 4. Instrument - Orchestra 5. ran(family)`,
    lab: ["1", "2", "3", "4", "5"],
    o: ["«{Cello, Harp, Violin}» · 5 · Wind · «{Piano}» · FAMILY (all 4)",
      "«{Cello, Harp, Violin}» · 5 · Wind · «{Piano}» · «{String}»",
      "«{Cello, Drum, Flute, Harp, Violin}» · 5 · Wind · «{Piano}» · FAMILY (all 4)",
      "«{Cello, Harp, Violin}» · 6 · Wind · «{Drum, Flute}» · FAMILY (all 4)"],
    a: R`1. Every string instrument is in the orchestra: «{Cello, Harp, Violin}». 2. **5**. 3. Wind. 4. Only Piano is missing from the orchestra: «{Piano}». 5. String, Percussion, Wind and Keyboard are all used: the whole of FAMILY.` },

  { b: "mk", n: 2, g: "parts", orig: true, topic: "variables",
    q: R`Consider this section of a B specification:
  VARIABLES
    lower, upper
  INVARIANT
    lower : NAT & upper : NAT & lower <= upper
  INITIALISATION
    lower := 0 || upper := 1

In your own words, explain the meaning of this section and each part within it.`,
    o: ["It sets up the state: two variables, an invariant giving their types and requiring lower <= upper, and an initialisation (0 and 1) that makes the invariant true",
      "It defines two constants, lower and upper, whose values are fixed for ever at 0 and 1 by the initialisation and can never change afterwards",
      "It sets up the state: two variables, an invariant that operations check before running, and an initialisation that may break the invariant at first",
      "It defines an operation that sets lower to 0 and upper to 1, with the invariant acting as its precondition to stop it being called wrongly"],
    a: R`Following the mock's marking: this section defines the machine's **state** and its values (2). VARIABLES names the variables that can change over time (2). INVARIANT gives their types (natural numbers) and the extra ordering constraint «lower <= upper», which must hold in every state (3). INITIALISATION gives the starting values, lower = 0 and upper = 1, which satisfy the invariant since 0 <= 1 (3). The «||» means both are set at the same time.` },
  { b: "mks", n: 2, g: "parts", topic: "variables",
    q: R`Same section (lower : NAT & upper : NAT & lower <= upper). Which INITIALISATION would be **wrong**?`,
    o: ["«lower := 3 || upper := 2»", "«lower := 0 || upper := 0»", "«lower := 5 || upper := 5»", "«lower := 2 || upper := 7»"],
    a: R`The initialisation must make the invariant true. 3 <= 2 is false, so that one fails its proof obligation. Equal values are fine because the invariant says «<=», not «<».` },

  { b: "mk", n: 3, g: "rel", orig: true, topic: "funcalg",
    q: R`Consider:
  near : NAT <-> NAT
  near = { 0 |-> 1, 1 |-> 0, 1 |-> 2, 2 |-> 1, 2 |-> 3, 3 |-> 2, 3 |-> 4, 4 |-> 3 }
  half : NAT >+> NAT
  half = { 0 |-> 0, 2 |-> 1, 4 |-> 2 }

1. Is half injective? surjective? partial? What does this mean? (3 marks) 2. Evaluate near ; half (3 marks) 3. Evaluate near /\ half (2 marks) 4. Evaluate half~ (2 marks)`,
    lab: ["1", "2", "3", "4"],
    o: ["injective, not surjective, partial · «{1|->0, 1|->1, 3|->1, 3|->2}» · «{2|->1}» · «{0|->0, 1|->2, 2|->4}»",
      "injective, surjective, partial · «{1|->0, 1|->1, 3|->1, 3|->2}» · «{2|->1}» · «{0|->0, 1|->2, 2|->4}»",
      "injective, not surjective, partial · «{0|->1, 2|->1, 4|->3}» · «{2|->1}» · «{0|->0, 1|->2, 2|->4}»",
      "injective, not surjective, partial · «{1|->0, 1|->1, 3|->1, 3|->2}» · «{}» · «{0|->0, 2|->1, 4|->2}»"],
    a: R`1. **Injective**: no value occurs twice (0, 1, 2). **Not surjective**: e.g. 4 is never a value. **Partial**: e.g. 3 has no value. 2. «near ; half»: follow near, then half. Only near's values 0, 2 and 4 continue: 1 ↦ 0 ↦ 0, 1 ↦ 2 ↦ 1, 3 ↦ 2 ↦ 1, 3 ↦ 4 ↦ 2, giving «{1 |-> 0, 1 |-> 1, 3 |-> 1, 3 |-> 2}». 3. Pairs in both: only «2 |-> 1». 4. Flip each pair: «{0 |-> 0, 1 |-> 2, 2 |-> 4}».` },
  { b: "mks", n: 3, g: "rel", topic: "funcalg",
    q: R`Consider:
  f : NAT +-> NAT
  f = { 1 |-> 3, 2 |-> 5, 3 |-> 7 }
  g : NAT +-> NAT
  g = { 3 |-> 1, 5 |-> 1, 7 |-> 2 }

1. f ; g 2. g~ 3. Is g injective?`,
    lab: ["1", "2", "3"],
    o: ["«{1|->1, 2|->1, 3|->2}» · «{1|->3, 1|->5, 2|->7}» · no: 3 and 5 both give 1",
      "«{3|->3, 5|->5, 7|->7}» · «{1|->3, 1|->5, 2|->7}» · no: 3 and 5 both give 1",
      "«{1|->1, 2|->1, 3|->2}» · «{1|->3, 5|->1, 2|->7}» · yes: each input has one value",
      "«{1|->1, 2|->1, 3|->2}» · «{1|->3, 1|->5, 2|->7}» · yes: g is a function"],
    a: R`1. Follow f then g: 1 ↦ 3 ↦ 1, 2 ↦ 5 ↦ 1, 3 ↦ 7 ↦ 2. 2. Flip every pair; note «g~» is not a function, since 1 maps to 3 and 5. 3. Injective means no two inputs share a value; 3 and 5 both give 1, so **not** injective. Being a function only means one value per input.` },

  { b: "mk", n: 4, g: "write", orig: true, topic: "operations",
    q: R`Write a B machine Fruits: the fruits Apples, Bananas, Lemons and Pineapples can be bought; each has a fixed price (any reasonable amounts); we keep track of our remaining budget; there is an operation for buying a fruit (updating the budget), provided we have enough money left.

Which buy operation is right?`,
    o: ["«buy(fruit) = PRE fruit : FRUIT & FruitPrice(fruit) <= budget THEN budget := budget - FruitPrice(fruit) END»",
      "«buy(fruit) = PRE fruit : FRUIT THEN budget := budget - FruitPrice(fruit) END»",
      "«buy(fruit) = PRE fruit : FRUIT & FruitPrice(fruit) <= budget THEN FruitPrice(fruit) := FruitPrice(fruit) - 1 END»",
      "«buy(fruit) = PRE fruit : FRUIT & budget <= FruitPrice(fruit) THEN budget := budget - FruitPrice(fruit) END»"],
    a: R`The precondition types the input and requires enough money, so «budget - price» stays in NAT (the invariant). Without it the budget could go negative. Prices are constants: an operation can't assign to them. The mock's marking gives 2 marks each for PROPERTIES and buy, 1 for the other parts. (The mock's own answer writes «fruit : Fruit»; the set is called FRUIT.)`,
    code: R`MACHINE Fruits
SETS
  FRUIT = { Apple, Banana, Lemon, Pineapple }
CONSTANTS
  FruitPrice
PROPERTIES
  FruitPrice : FRUIT --> NAT &
  FruitPrice = { Apple |-> 20, Banana |-> 25, Lemon |-> 15, Pineapple |-> 40 }
VARIABLES
  budget
INVARIANT
  budget : NAT
INITIALISATION
  budget := 100
OPERATIONS
  buy( fruit ) =
    PRE fruit : FRUIT & FruitPrice(fruit) <= budget
    THEN budget := budget - FruitPrice(fruit)
    END
END` },
  { b: "mks", n: 4, g: "write", topic: "operations",
    q: R`A second version of buy uses no money precondition:
  rr <-- tryBuy( fruit ) =
    PRE fruit : FRUIT
    THEN
      IF FruitPrice(fruit) <= budget
      THEN budget := budget - FruitPrice(fruit) || rr := Bought
      ELSE rr := Too_Expensive
      END
    END

How does it differ from the PRE version?`,
    o: ["It may be called even without enough money: it then reports Too_Expensive instead of the call being illegal",
      "Nothing changes: PRE and IF mean the same in B, and both quietly refuse the purchase when it is too expensive",
      "It can make the budget negative, because an IF is not checked when the invariant is proved",
      "It must now be called only when money is short, since the IF has replaced the precondition"],
    a: R`With **PRE**, "enough money" is the caller's job: calling it without enough is not allowed and nothing is promised. With **IF**, the operation handles both cases itself and reports which happened. The budget is only reduced in the THEN branch where the price fits, so the invariant «budget : NAT» is still kept.` },

  { b: "mk", n: 5, g: "write", orig: true, topic: "override",
    q: R`Extend the Fruits machine to keep track of how many of each fruit we have bought. Give the updated VARIABLES, INVARIANT, INITIALISATION and OPERATIONS.

Which pair of INITIALISATION and buy update is right?`,
    o: ["«inventory := FRUIT * {0}» and «inventory := inventory <+ {fruit |-> inventory(fruit) + 1}»",
      "«inventory := {}» and «inventory := inventory <+ {fruit |-> inventory(fruit) + 1}»",
      "«inventory := FRUIT * {0}» and «inventory := inventory \\/ {fruit |-> 1}»",
      "«inventory := FRUIT * {0}» and «inventory(fruit) = inventory(fruit) + 1»"],
    a: R`With «inventory : FRUIT --> NAT» (total), every fruit needs a starting count: «FRUIT * {0}» pairs each fruit with 0 («{}» is not total, and «inventory(fruit)» would be undefined). To add one, **override** that fruit's pair; «\/» would add a second pair and stop it being a function. Assignment is «:=» (the mock's own answer has a slip, «inventory = …»). Updated clauses: VARIABLES budget, inventory; INVARIANT «budget : NAT & inventory : FRUIT --> NAT»; buy's THEN: «budget := budget - FruitPrice(fruit) || inventory := inventory <+ {fruit |-> inventory(fruit) + 1}».` },
  { b: "mks", n: 5, g: "write", topic: "override",
    q: R`Add an operation eat(fruit) to the extended Fruits machine, which uses up one fruit we have bought.

Which is right?`,
    o: ["«PRE fruit : FRUIT & inventory(fruit) > 0 THEN inventory(fruit) := inventory(fruit) - 1 END»",
      "«PRE fruit : FRUIT THEN inventory(fruit) := inventory(fruit) - 1 END»",
      "«PRE fruit : FRUIT & inventory(fruit) > 0 THEN inventory := inventory - {fruit |-> 1} END»",
      "«PRE fruit : FRUIT & inventory(fruit) > 0 THEN budget := budget + FruitPrice(fruit) END»"],
    a: R`You can only eat a fruit you have, so the precondition needs «inventory(fruit) > 0»; otherwise the count could become −1, outside NAT. «inventory(fruit) := …» is shorthand for «inventory := inventory <+ {fruit |-> …}». Removing the pair «fruit |-> 1» deletes the whole entry (and only when the count is exactly 1). Eating doesn't refund money.` },

  { b: "mk", n: 6, g: "parts", orig: true, topic: "states",
    q: R`Consider:
  MACHINE numbers
  VARIABLES
    left, right
  INVARIANT
    left <: NAT & right <: NAT & left <: right
  INITIALISATION
    left := {} || right := {1}
  OPERATIONS
    extend = BEGIN left := left \/ {card(right)} || right := right \/ {card(left)} END
  END

Give the state 1. after initialisation (2) 2. after extend (3) 3. after extend again (3). In which states is the invariant satisfied? (2)`,
    lab: ["1", "2", "3", "invariant"],
    o: ["left={}, right={1} · left={1}, right={0,1} · left={1,2}, right={0,1} · first two only",
      "left={}, right={1} · left={1}, right={1} · left={1,2}, right={1,2} · all three",
      "left={}, right={1} · left={1}, right={0,1} · left={1,2}, right={0,1,2} · all three",
      "left={}, right={1} · left={0}, right={1} · left={0,1}, right={0,1} · all three"],
    a: R`«||» updates both **at the same time**, each using the old values. Start: left = {}, right = {1}. extend: left gets card(right) = 1, right gets card(left) = 0, so left = {1}, right = {0, 1}. extend again: left gets card({0, 1}) = 2, right gets card({1}) = 1 (already there), so left = {1, 2}, right = {0, 1}. «left <: right» holds in the first two, but not the third (2 ∉ right).` },
  { b: "mks", n: 6, g: "parts", topic: "states",
    q: R`Consider:
  VARIABLES
    a, b
  INVARIANT
    a <: NAT & b <: NAT & b <: a
  INITIALISATION
    a := {0} || b := {}
  OPERATIONS
    step = BEGIN a := a \/ {card(b) + 1} || b := b \/ {card(a)} END

Give the states after initialisation, after one step and after a second step. Does the invariant hold in all three?`,
    lab: ["init", "step 1", "step 2", "invariant"],
    o: ["a={0}, b={} · a={0,1}, b={1} · a={0,1,2}, b={1,2} · yes, all three",
      "a={0}, b={} · a={0,1}, b={1} · a={0,1,2}, b={1,2} · only the first two",
      "a={0}, b={} · a={0,1}, b={0} · a={0,1,2}, b={0,1} · yes, all three",
      "a={0}, b={} · a={0,1}, b={2} · a={0,1,3}, b={2,3} · only the first one"],
    a: R`Use the old values on both sides. Step 1: a gets card({}) + 1 = 1 → {0, 1}; b gets card({0}) = 1 → {1}. Step 2: a gets card({1}) + 1 = 2 → {0, 1, 2}; b gets card({0, 1}) = 2 → {1, 2}. b <: a holds each time: {} <: {0}, {1} <: {0, 1}, {1, 2} <: {0, 1, 2}.` },

  { b: "mk", n: 7, g: "parts", orig: true, topic: "machine",
    q: R`The structure of an abstract machine:
  MACHINE MyMachine
  SETS
    S1 = { aa, bb }, S2 = {}
  CONSTANTS
    C1
  PROPERTIES
    C1 <: S1 & C1 = { aa }
  VARIABLES
    xx, yy
  INVARIANT
    xx : S1 & yy : C1 & xx /= yy
  INITIALISATION
    xx := bb || yy := aa
  END

Explain the role that each part plays in specifying the machine.`,
    o: ["SETS: the basic types · CONSTANTS: fixed values built from them · PROPERTIES: define the constants · VARIABLES: the changing state · INVARIANT: always true of it · INITIALISATION: starting values",
      "SETS: the changing state · CONSTANTS: fixed values built from them · PROPERTIES: always true of the state · VARIABLES: the basic types · INVARIANT: define the constants · INITIALISATION: starting values",
      "SETS: the basic types · CONSTANTS: values set by the operations · PROPERTIES: define the variables · VARIABLES: the changing state · INVARIANT: checked once at the start · INITIALISATION: starting values",
      "SETS: the basic types · CONSTANTS: fixed values built from them · PROPERTIES: define the constants · VARIABLES: the changing state · INVARIANT: always true of it · INITIALISATION: may break the invariant"],
    a: R`Mock marking: **SETS** define the underlying data types used by the other parts (1). **CONSTANTS** are derived types or values defined from the sets, including built-in ones like NAT (2). **PROPERTIES** give the actual definitions of the constants, here C1 = {aa} (2). **VARIABLES** hold values (possibly sets, relations, …) that can change over time (2). **INVARIANT** states what the variables must always satisfy: xx is in S1, yy is in C1, and they differ (2). **INITIALISATION** gives starting values to all the variables, which satisfy the invariant (1).` },
  { b: "mks", n: 7, g: "parts", topic: "machine",
    q: R`Same MyMachine:
  SETS
    S1 = { aa, bb }
  PROPERTIES
    C1 <: S1 & C1 = { aa }
  INVARIANT
    xx : S1 & yy : C1 & xx /= yy

Which INITIALISATION is the only valid one?`,
    o: ["«xx := bb || yy := aa»", "«xx := aa || yy := aa»", "«xx := bb || yy := bb»", "«xx := aa || yy := bb»"],
    a: R`yy must be in C1, so yy = aa. xx must then differ from yy, so xx = bb. Every other choice breaks «yy : C1» or «xx /= yy».` },

  { b: "mk", n: 8, g: "hoare",
    q: R`Determine the missing assertions using pre-condition propagation:
  [Assertion 1]
  x := 0;
  [Assertion 2]
  x := y;
  [Assertion 3]
  y := y + 1
  [x + y = 5]`,
    lab: ["A1", "A2", "A3"],
    o: ["«y = 2» · «y = 2» · «x + y = 4»",
      "«y = 5» · «y = 2» · «x + y = 4»",
      "«y = 2» · «2y = 5» · «x + y = 4»",
      "«y = 2» · «y = 2» · «x + y = 6»"],
    a: R`Backwards from «x + y = 5». A3: y := y + 1 gives «x + y + 1 = 5», i.e. «x + y = 4» (3 marks). A2: x := y gives «y + y = 4», i.e. «y = 2» (4 marks). A1: x := 0 doesn't affect y: «y = 2» (3 marks). These match the mock's example answer.` },
  { b: "mks", n: 8, g: "hoare",
    q: R`Determine the missing assertions:
  [Assertion 1]
  y := x;
  [Assertion 2]
  x := x + y;
  [Assertion 3]
  y := 1
  [x > y]`,
    lab: ["A1", "A2", "A3"],
    o: ["«2x > 1», i.e. x ≥ 1 · «x + y > 1» · «x > 1»",
      "«x > 1» · «x + y > 1» · «x > 1»",
      "«2x > 1», i.e. x ≥ 1 · «x > 1» · «x > y»",
      "«x + x > y» · «x + y > 1» · «x > 1»"],
    a: R`A3: y := 1 gives «x > 1». A2: x := x + y gives «x + y > 1». A1: y := x gives «x + x > 1», i.e. «2x > 1», which for whole numbers means x ≥ 1. Check with x = 1: y = 1, x = 2, y = 1, and 2 > 1 ✓.` },

  { b: "mk", n: 9, g: "hoare",
    q: R`Determine the missing assertions using pre-condition propagation:
  [Assertion 1]
  IF x > y THEN
    [Assertion 2]
    x := x - y
    [Assertion 3]
  ELSE
    [Assertion 4]
    x := y - x
    [Assertion 5]
  END
  [x >= 0]`,
    lab: ["A1", "A2", "A3", "A4", "A5"],
    o: ["«true» · «x >= y» · «x >= 0» · «y >= x» · «x >= 0»",
      "«x > y» · «x >= y» · «x >= 0» · «y >= x» · «x >= 0»",
      "«true» · «x >= 0» · «x >= 0» · «y >= 0» · «x >= 0»",
      "«true» · «x >= y» · «x - y >= 0» · «false» · «x >= 0»"],
    a: R`A3 = A5 = «x >= 0» (2 marks each assertion). THEN: x := x - y gives «x - y >= 0», i.e. A2 = «x >= y». ELSE: x := y - x gives «y - x >= 0», i.e. A4 = «y >= x». A1: «(x > y => x >= y) & (not(x > y) => y >= x)», and both always hold, so A1 = «true».` },
  { b: "mks", n: 9, g: "hoare",
    q: R`Determine the missing assertions:
  [Assertion 1]
  IF x >= 10 THEN
    [Assertion 2]
    x := x - 10
    [Assertion 3]
  ELSE
    [Assertion 4]
    x := x + 10
    [Assertion 5]
  END
  [x >= 5]`,
    lab: ["A1", "A2", "A4"],
    o: ["«x >= 15 or (-5 <= x & x < 10)» · «x >= 15» · «x >= -5»",
      "«true» · «x >= 15» · «x >= -5»",
      "«x >= 15» · «x >= 15» · «x >= -5»",
      "«x >= 15 or (-5 <= x & x < 10)» · «x >= 5» · «x >= 5»"],
    a: R`A3 = A5 = «x >= 5». A2: «x - 10 >= 5», i.e. «x >= 15». A4: «x + 10 >= 5», i.e. «x >= -5». A1 = «(x >= 10 => x >= 15) & (x < 10 => x >= -5)»: either x is at least 15, or x is between −5 and 9. Values 10 to 14 fail (e.g. 12 becomes 2). For natural numbers, A1 simplifies to «x < 10 or x >= 15».` },

  { b: "mk", n: 10, g: "hoare",
    q: R`Which of these Hoare triples are valid? Give counterexamples for the invalid ones.
  1. [x > y] y := x [x > x]
  2. [x < 5] y := x [y < 5]
  3. [x = y + z] y := z [x = z + z]`,
    o: ["Only 2 is valid · 1 fails with x = 1, y = 0 · 3 fails with x = 3, y = 2, z = 1",
      "1 and 2 are valid · 3 fails with x = 3, y = 2, z = 1",
      "Only 2 is valid · 1 fails with x = 1, y = 0 · 3 fails with x = 2, y = 1, z = 1",
      "All three are valid, since each postcondition follows from its precondition"],
    a: R`1. «x > x» is never true, so **invalid**: x = 1, y = 0 is a counterexample. 2. wp is «x < 5», exactly the precondition: **valid**. 3. wp is «x = z + z»; from «x = y + z» that needs y = z. Counterexample x = 3, y = 2, z = 1: then 3 ≠ 2 (4 marks for picking, 3 + 3 for counterexamples). (x = 2, y = 1, z = 1 is not a counterexample: there y = z, so it works. The mock's key calls this "the second triple"; it means the third.)` },
  { b: "mks", n: 10, g: "hoare",
    q: R`Which of these Hoare triples are valid?
  1. [x >= 0] x := x * 2 [x >= 0]
  2. [x = 3] y := x + 1 [y = x]
  3. [y > x] x := y - 1 [x < y]`,
    o: ["1 and 3 are valid · 2 fails: x = 3 gives y = 4 ≠ 3",
      "Only 1 is valid · 2 fails with x = 3 · 3 fails with y = 1, x = 0",
      "All three are valid",
      "2 and 3 are valid · 1 fails with x = 0"],
    a: R`1. wp «x * 2 >= 0» follows from x ≥ 0: **valid**. 2. wp «x + 1 = x» is never true: **invalid** (x = 3 gives y = 4). 3. wp «y - 1 < y» is always true: **valid**, whatever the precondition.` },

  /* ══════════ 2023/24 In-Class Test (January 2024) ══════════ */
  { b: "p23", n: 1, g: "sets", orig: true, topic: "setops",
    q: R`Consider the sets:
  Vegetables = { Beet, Eggplant, Pumpkin, Potatoe, Pepper, Radish }
  RedVegetables <: Vegetables & RedVegetables = { Beet, Pepper, Radish }
  YellowVegetables <: Vegetables & YellowVegetables = { Pepper, Pumpkin }

Evaluate (2 marks each): a) RedVegetables /\ YellowVegetables b) RedVegetables - YellowVegetables c) card(RedVegetables \/ YellowVegetables) d) card({RedVegetables, YellowVegetables}) e) POW(YellowVegetables)`,
    lab: ["a)", "b)", "c)", "d)", "e)"],
    o: ["«{Pepper}» · «{Beet, Radish}» · 4 · 2 · «{{}, {Pepper}, {Pumpkin}, {Pepper, Pumpkin}}»",
      "«{Pepper}» · «{Beet, Radish}» · 5 · 2 · «{{}, {Pepper}, {Pumpkin}, {Pepper, Pumpkin}}»",
      "«{Pepper}» · «{Beet, Radish, Pumpkin}» · 4 · 5 · «{{}, {Pepper}, {Pumpkin}, {Pepper, Pumpkin}}»",
      "«{Pepper}» · «{Beet, Radish}» · 4 · 2 · «{{Pepper}, {Pumpkin}}»"],
    a: R`a) Only Pepper is red and yellow: «{Pepper}». b) Red but not yellow: «{Beet, Radish}». c) The union is «{Beet, Pepper, Radish, Pumpkin}»: **4** (Pepper counted once). d) A set of two sets: **2**. e) All 4 subsets of a 2-element set: «{ {}, {Pepper}, {Pumpkin}, {Pepper, Pumpkin} }».` },
  { b: "p23s", n: 1, g: "sets", topic: "setops",
    q: R`Consider:
  Colour = { Red, Orange, Yellow, Green, Blue }
  Primary <: Colour & Primary = { Red, Yellow, Blue }
  Warm <: Colour & Warm = { Red, Orange, Yellow }

Evaluate: a) Primary /\ Warm b) Warm - Primary c) card(Primary \/ Warm) d) card({Primary, Warm, Primary}) e) POW(Warm - Primary)`,
    lab: ["a)", "b)", "c)", "d)", "e)"],
    o: ["«{Red, Yellow}» · «{Orange}» · 4 · 2 · «{{}, {Orange}}»",
      "«{Red, Yellow}» · «{Orange}» · 6 · 3 · «{{}, {Orange}}»",
      "«{Red, Yellow}» · «{Orange, Blue}» · 4 · 2 · «{{Orange}}»",
      "«{Red, Orange, Yellow, Blue}» · «{Orange}» · 4 · 3 · «{{}, {Orange}}»"],
    a: R`a) «{Red, Yellow}». b) Warm but not primary: «{Orange}». c) «{Red, Yellow, Blue, Orange}»: 4. d) Primary appears twice but a set holds it once: «{Primary, Warm}», so 2. e) «{ {}, {Orange} }».` },

  { b: "p23", n: 2, g: "quant", orig: true, topic: "quant",
    q: R`Consider:
  A <: NAT & A = { 2, 4, 6, 8 }
  B <: NAT & B = { 1, 3, 5, 7, 9 }

Explain each formula briefly and decide which are true (2 marks each):
  a) (A <: B) or (B <: A)
  b) !(n).(n : A => n + 1 : B)
  c) #(n).(n : B & n > 7)
  d) !(n).(n : A => #(m).(m : B & m > n))
  e) #(n).(n : A & !(m).(m : B => m > n))`,
    lab: ["a)", "b)", "c)", "d)", "e)"],
    o: ["F · T · T · T · F", "F · T · T · F · F", "T · T · T · T · F", "F · T · F · T · T"],
    a: R`a) "One set is inside the other": they share nothing, so **false**. b) "Every n in A has n + 1 in B": 3, 5, 7, 9 are all in B, **true**. c) "Some n in B is bigger than 7": 9, **true**. d) "Every n in A has a bigger m in B": 2 → 3, 4 → 5, 6 → 7, 8 → 9, **true**. e) "Some n in A is smaller than everything in B": it would have to be below 1, and A's smallest is 2, **false**.` },
  { b: "p23s", n: 2, g: "quant", topic: "quant",
    q: R`Consider:
  A <: NAT & A = { 10, 20, 30 }
  B <: NAT & B = { 5, 15, 25, 35 }

Which are true?
  a) !(n).(n : A => n - 5 : B)
  b) #(n).(n : A & n : B)
  c) !(n).(n : B => n < 40)
  d) #(n).(n : B & !(m).(m : A => m < n))
  e) !(n).(n : B => #(m).(m : A & m < n))`,
    lab: ["a)", "b)", "c)", "d)", "e)"],
    o: ["T · F · T · T · F", "T · F · T · T · T", "F · F · T · T · F", "T · T · T · F · F"],
    a: R`a) 5, 15, 25 are in B: **true**. b) No number is in both: **false**. c) Every element of B is below 40: **true**. d) 35 is bigger than everything in A: **true**. e) For n = 5 there is nothing in A below it: **false**.` },

  { b: "p23", n: 3, g: "rel", orig: true, topic: "algebra",
    q: R`Consider:
  Fruit = { Apple, Banana, Cherry, Avocado, Grape }
  Colour = { Green, Red, Yellow }
  Part = { Peel, Pit, Pulp }
  colours : Fruit <-> Colour
  colours = { Apple |-> Green, Apple |-> Red, Apple |-> Yellow, Banana |-> Yellow, Cherry |-> Red, Avocado |-> Green, Grape |-> Green, Grape |-> Red }
  inedible : Fruit <-> Part
  inedible = { Banana |-> Peel, Cherry |-> Pit, Avocado |-> Pulp }

Determine (2 marks each): a) the kind of relation of inedible b) dom(inedible) c) inedible~ d) (inedible~ ; colours) e) colours[{Apple}]`,
    lab: ["a)", "b)", "c)", "d)", "e)"],
    o: ["partial, injective and surjective function · «{Banana, Cherry, Avocado}» · «{Peel|->Banana, Pit|->Cherry, Pulp|->Avocado}» · «{Peel|->Yellow, Pit|->Red, Pulp|->Green}» · «{Green, Red, Yellow}»",
      "total bijection · «{Banana, Cherry, Avocado}» · «{Peel|->Banana, Pit|->Cherry, Pulp|->Avocado}» · «{Peel|->Yellow, Pit|->Red, Pulp|->Green}» · «{Green, Red, Yellow}»",
      "partial, injective and surjective function · «{Peel, Pit, Pulp}» · «{Peel|->Banana, Pit|->Cherry, Pulp|->Avocado}» · «{Banana|->Yellow, Cherry|->Red, Avocado|->Green}» · «{Green, Red, Yellow}»",
      "partial, injective and surjective function · «{Banana, Cherry, Avocado}» · «{Peel|->Banana, Pit|->Cherry, Pulp|->Avocado}» · «{Peel|->Yellow, Pit|->Red, Pulp|->Green}» · «{Green}»"],
    a: R`a) Each fruit has at most one inedible part (a function). Apple and Grape have none, so it is **partial**. Peel, Pit and Pulp each appear once (**injective**) and all three are used (**surjective**): «Fruit >+>> Part». b) The fruits that appear: «{Banana, Cherry, Avocado}». c) Flip each pair: «{Peel |-> Banana, Pit |-> Cherry, Pulp |-> Avocado}». d) Part → fruit → colour: Peel → Banana → Yellow, Pit → Cherry → Red, Pulp → Avocado → Green. e) Apple's colours: «{Green, Red, Yellow}».` },
  { b: "p23s", n: 3, g: "rel", topic: "algebra",
    q: R`Consider:
  Student = { Ana, Bo, Cy, Di }
  Course = { Art, Bio, Chem }
  Room = { R1, R2 }
  takes = { Ana |-> Art, Ana |-> Bio, Bo |-> Bio, Cy |-> Chem }
  roomOf = { Art |-> R1, Bio |-> R2, Chem |-> R2 }

Determine: a) the kind of relation of roomOf b) takes ; roomOf c) takes~[{Bio}] d) dom(takes)`,
    lab: ["a)", "b)", "c)", "d)"],
    o: ["total surjection, not injective · «{Ana|->R1, Ana|->R2, Bo|->R2, Cy|->R2}» · «{Ana, Bo}» · «{Ana, Bo, Cy}»",
      "total bijection · «{Ana|->R1, Ana|->R2, Bo|->R2, Cy|->R2}» · «{Ana, Bo}» · «{Ana, Bo, Cy}»",
      "total surjection, not injective · «{Ana|->R1, Bo|->R2, Cy|->R2}» · «{Ana, Bo}» · Student",
      "total surjection, not injective · «{Ana|->R1, Ana|->R2, Bo|->R2, Cy|->R2}» · «{Bio}» · «{Ana, Bo, Cy}»"],
    a: R`a) Every course has one room (total function), Bio and Chem share R2 (not injective), and both rooms are used (surjective). b) Follow each course to its room: Ana takes Art (R1) and Bio (R2), Bo → R2, Cy → R2. Ana keeps both pairs. c) Who takes Bio: «{Ana, Bo}». d) Di takes nothing: «{Ana, Bo, Cy}», not all of Student.` },

  { b: "p23", n: 4, g: "seq", orig: true, topic: "seqmore",
    q: R`Consider:
  X : seq(NAT) & X = [ 8, 2, 3 ]
  Y : seq(NAT) & Y = [ 1, 5, 2 ]

Determine (2 marks each): a) Y ^ X b) rev(X) c) Y /|\ 2 d) X <- 5 e) tail(Y)`,
    lab: ["a)", "b)", "c)", "d)", "e)"],
    o: ["«[1, 5, 2, 8, 2, 3]» · «[3, 2, 8]» · «[1, 5]» · «[8, 2, 3, 5]» · «[5, 2]»",
      "«[8, 2, 3, 1, 5, 2]» · «[3, 2, 8]» · «[1, 5]» · «[8, 2, 3, 5]» · «[5, 2]»",
      "«[1, 5, 2, 8, 2, 3]» · «[3, 2, 8]» · «[2]» · «[5, 8, 2, 3]» · «[5, 2]»",
      "«[1, 5, 2, 8, 2, 3]» · «[2, 3, 8]» · «[1, 5]» · «[8, 2, 3, 5]» · «[2]»"],
    a: R`a) Y then X: «[1, 5, 2, 8, 2, 3]». b) Reverse the order (don't sort): «[3, 2, 8]». c) «/|\ 2» keeps the first 2: «[1, 5]». d) «<-» appends at the end: «[8, 2, 3, 5]». e) Drop the first: «[5, 2]».` },
  { b: "p23s", n: 4, g: "seq", topic: "seqmore",
    q: R`Consider:
  P : seq(NAT) & P = [ 6, 0, 6, 9 ]
  Q : seq(NAT) & Q = [ 4 ]

Determine: a) Q ^ P b) rev(P) c) P \|/ 1 d) 7 -> Q e) front(P)`,
    lab: ["a)", "b)", "c)", "d)", "e)"],
    o: ["«[4, 6, 0, 6, 9]» · «[9, 6, 0, 6]» · «[0, 6, 9]» · «[7, 4]» · «[6, 0, 6]»",
      "«[4, 6, 0, 6, 9]» · «[9, 6, 0, 6]» · «[6]» · «[4, 7]» · «[6, 0, 6]»",
      "«[6, 0, 6, 9, 4]» · «[9, 6, 0, 6]» · «[0, 6, 9]» · «[7, 4]» · «[0, 6, 9]»",
      "«[4, 6, 0, 6, 9]» · «[0, 6, 6, 9]» · «[0, 6, 9]» · «[7, 4]» · «[6, 0, 6]»"],
    a: R`a) «[4, 6, 0, 6, 9]». b) Backwards, not sorted: «[9, 6, 0, 6]». c) «\|/ 1» drops the first element: «[0, 6, 9]». d) «->» adds at the front: «[7, 4]». e) front drops the last: «[6, 0, 6]».` },

  { b: "p23", n: 5, g: "write", orig: true, topic: "seqs",
    q: R`Write a B machine Committee: it seats the committee members Anne, Marry, Jack, Peter and Marlon at a table with 5 places; initially none is seated. Marry dislikes both Anne and Jack, and Peter dislikes Marlon (the feelings are mutual). It must let us try to seat any member not yet seated in the next (lowest-numbered) free seat, but they must not end up next to someone they dislike; if they would, the operation reports a failure instead.

Which check in the seating operation is right? (seats : iseq(MEMBER), the next free seat is position size(seats) + 1)`,
    o: ["«IF seats /= [] & (last(seats) |-> mm) : dislikes THEN res := Failed ELSE seats := seats <- mm || res := Seated END»",
      "«IF (last(seats) |-> mm) : dislikes THEN res := Failed ELSE seats := seats <- mm || res := Seated END»",
      "«IF seats /= [] & (first(seats) |-> mm) : dislikes THEN res := Failed ELSE seats := seats <- mm || res := Seated END»",
      "«IF mm : dom(dislikes) THEN res := Failed ELSE seats := seats <- mm || res := Seated END»"],
    a: R`Seats fill in order, so the only new neighbour is the person in the **last** filled seat. «last([])» is undefined, so check the route is non-empty first. Refusing everyone who dislikes anybody (the last option) would never seat Marry. Store «dislikes» in both directions so the check works either way round. If you treat the table as round, also check «first(seats)» when filling seat 5.`,
    code: R`MACHINE Committee
SETS
  MEMBER = { Anne, Marry, Jack, Peter, Marlon };
  RESULT = { Seated, Failed }
CONSTANTS
  dislikes
PROPERTIES
  dislikes : MEMBER <-> MEMBER &
  dislikes = { Marry |-> Anne, Anne |-> Marry, Marry |-> Jack,
               Jack |-> Marry, Peter |-> Marlon, Marlon |-> Peter }
VARIABLES
  seats                 /* seats(i) = who sits in seat i */
INVARIANT
  seats : iseq(MEMBER) & size(seats) <= 5
INITIALISATION
  seats := []
OPERATIONS
  res <-- seat( mm ) =
    PRE mm : MEMBER & mm /: ran(seats)
    THEN
      IF seats /= [] & (last(seats) |-> mm) : dislikes
      THEN res := Failed
      ELSE seats := seats <- mm || res := Seated
      END
    END
END` },
  { b: "p23s", n: 5, g: "write", topic: "seqs",
    q: R`Using that Committee machine, starting empty, we try to seat in this order: Anne, Jack, Marry, Peter, Marlon.

What does each call report, and what is seats at the end?`,
    lab: ["Anne", "Jack", "Marry", "Peter", "Marlon", "seats"],
    o: ["Seated · Seated · Failed · Seated · Failed · «[Anne, Jack, Peter]»",
      "Seated · Seated · Failed · Seated · Seated · «[Anne, Jack, Peter, Marlon]»",
      "Seated · Failed · Seated · Seated · Failed · «[Anne, Marry, Peter]»",
      "Seated · Seated · Seated · Seated · Failed · «[Anne, Jack, Marry, Peter]»"],
    a: R`Anne: empty table, Seated. Jack next to Anne: no dislike, Seated. Marry next to Jack: Marry dislikes Jack, **Failed**. Peter next to Jack: fine, Seated. Marlon next to Peter: they dislike each other, **Failed**. A failed call changes nothing, so seats = «[Anne, Jack, Peter]».` },

  { b: "p23", n: 6, g: "write", orig: true, topic: "operations",
    q: R`Given:
  MACHINE TwoSets
  VARIABLES
    First, Second
  INVARIANT
    First <: NAT & Second <: NAT
  INITIALISATION
    First := {} || Second := {}
  OPERATIONS
    addFirst(nn) = PRE nn : NAT THEN First := First \/ {nn} END;
    addSecond(nn) = PRE nn : NAT THEN Second := Second \/ {nn} END
  END

Add an operation lastUnique which returns the largest element of First which is not in Second, with a suitable precondition if needed.`,
    o: ["«rr <-- lastUnique = PRE First - Second /= {} THEN rr := max(First - Second) END»",
      "«rr <-- lastUnique = PRE First /= {} THEN rr := max(First - Second) END»",
      "«rr <-- lastUnique = BEGIN rr := max(First - Second) END»",
      "«rr <-- lastUnique = PRE First - Second /= {} THEN rr := max(First /\\ Second) END»"],
    a: R`"In First but not in Second" is «First - Second». «max» of an empty set is undefined, so the precondition must say that **difference** is non-empty. First being non-empty isn't enough (First = Second = {3} leaves nothing). It only reports, so the state doesn't change. «First /\ Second» is the opposite: the shared elements.` },
  { b: "p23s", n: 6, g: "write", topic: "operations",
    q: R`Add an operation to TwoSets that returns the smallest number that is in both First and Second.

Which is right?`,
    o: ["«rr <-- firstShared = PRE First /\\ Second /= {} THEN rr := min(First /\\ Second) END»",
      "«rr <-- firstShared = PRE First /= {} & Second /= {} THEN rr := min(First /\\ Second) END»",
      "«rr <-- firstShared = PRE First /\\ Second /= {} THEN rr := min(First \\/ Second) END»",
      "«rr <-- firstShared = PRE First /\\ Second /= {} THEN First := First - {min(First)} END»"],
    a: R`"In both" is the intersection. min needs a non-empty set, and two non-empty sets can still share nothing ({1} and {2}), so the precondition must be about the intersection itself. The union would include numbers in only one set. The last option changes the state and returns nothing.` },

  { b: "p23", n: 7, g: "write", orig: true, topic: "restrict",
    q: R`Consider this incomplete "car bingo" machine:
  MACHINE CarBingo
  SETS
    BRANDS = { BMW, Citroen, Ferrari, Fiat, Ford, Renault, Rover };
    COLOURS = { Black, White, Red, Orange, Yellow, Green, Blue, Purple };
    RESPONSE = { Yes, No }
  VARIABLES
    seenCars

a) seenCars records the cars (brand and colour combinations) seen so far: give its invariant and initialisation (2 marks). b) coloursSeen(brand) returns the number of colours that brand has been seen in (4 marks). c) hasWinningBrand returns Yes if we have seen at least 3 different colours of any one brand, and No otherwise (4 marks).

Which hasWinningBrand is right?`,
    o: ["«rr <-- hasWinningBrand = IF #bb.(bb : BRANDS & card(seenCars[{bb}]) >= 3) THEN rr := Yes ELSE rr := No END»",
      "«rr <-- hasWinningBrand = IF !bb.(bb : BRANDS => card(seenCars[{bb}]) >= 3) THEN rr := Yes ELSE rr := No END»",
      "«rr <-- hasWinningBrand = IF card(ran(seenCars)) >= 3 THEN rr := Yes ELSE rr := No END»",
      "«rr <-- hasWinningBrand = IF #bb.(bb : BRANDS & card(seenCars[{bb}]) > 3) THEN rr := Yes ELSE rr := No END»"],
    a: R`a) «seenCars : BRANDS <-> COLOURS» (equally «seenCars <: BRANDS * COLOURS»), initialised to «{}». b) «nn <-- coloursSeen(brand) = PRE brand : BRANDS THEN nn := card(seenCars[{brand}]) END»: the image gives that brand's colours, and card counts them (blue, green and yellow Ferraris give 3). c) "**Any** one brand" means there **exists** a brand with at least 3 colours (∃, and «>= 3», not «> 3»). «!bb» would need every brand to win. Counting colours across all brands mixes brands.` },
  { b: "p23s", n: 7, g: "write", topic: "restrict",
    q: R`Add to CarBingo an operation that returns the set of brands seen in a given colour.

Which is right?`,
    o: ["«bs <-- brandsIn(colour) = PRE colour : COLOURS THEN bs := seenCars~[{colour}] END»",
      "«bs <-- brandsIn(colour) = PRE colour : COLOURS THEN bs := seenCars[{colour}] END»",
      "«bs <-- brandsIn(colour) = PRE colour : COLOURS THEN bs := card(seenCars~[{colour}]) END»",
      "«bs <-- brandsIn(colour) = PRE colour : COLOURS THEN bs := ran(seenCars |> {colour}) END»"],
    a: R`seenCars goes brand → colour, so to go from a colour back to brands, use the inverse image «seenCars~[{colour}]» (the same as «dom(seenCars |> {colour})»). The plain image needs a brand. card returns a number. «ran(seenCars |> {colour})» is just «{colour}» again.` },

  { b: "p23", n: 8, g: "parts", orig: true, topic: "operations",
    q: R`The general structure of an abstract machine's operation:
  xx <-- oo( yy ) =
    PRE PC
    THEN Body
    END

Explain the role of each part (xx, oo, yy, PC, Body). 2 marks each.`,
    lab: ["xx", "oo", "yy", "PC", "Body"],
    o: ["output returned to the caller · the operation's name · input given by the caller · precondition: types yy and says when it may be called · substitution that changes the state and sets xx",
      "input given by the caller · the operation's name · output returned to the caller · precondition: types yy and says when it may be called · substitution that changes the state and sets xx",
      "output returned to the caller · the machine's name · input given by the caller · the new state after the call · condition checked after the body runs",
      "output returned to the caller · the operation's name · a local variable · error check that returns a message · substitution that changes the state and sets xx"],
    a: R`**xx**: the output, the result handed back to whoever called it (left of «<--»). **oo**: the operation's name, used to call it. **yy**: the input parameter supplied by the caller. **PC**: the precondition: types the input (e.g. «yy : NAT») and states what must be true for the call to be allowed; if false, nothing is promised (it is not an error check). **Body**: the substitution (e.g. «v := v + yy || xx := v») giving the new values of the variables and the output; it must keep the invariant true whenever PC holds.` },
  { b: "p23s", n: 8, g: "parts", topic: "operations",
    q: R`An operation is written with no precondition:
  reset = BEGIN count := 0 END

What does that mean?`,
    o: ["It can be called in any state; BEGIN … END is the body with nothing required beforehand",
      "It can never be called, because every operation must have a PRE to be enabled",
      "It runs automatically once, straight after the INITIALISATION of the machine",
      "It has a hidden precondition «count > 0», since resetting zero would change nothing"],
    a: R`«BEGIN S END» is an operation whose precondition is simply true: callable at any time. You still have to show the body keeps the invariant in every state (here, count = 0 must satisfy it). It has no inputs or outputs, so «reset» has no brackets and no «<--».` },

  { b: "p23", n: 9, g: "write", orig: true, topic: "seqs",
    q: R`Consider the incomplete machine for a single train's route from Colombo to Matara (a sequence of cities; one-way, so no city twice):
  MACHINE CeylonTrains
  SETS
    CITY = { Colombo, Dehiwala, Panadura, Wadduwa, Kalutara, Ambalangoda, Hikkaduwa, Galle, Matara };
    MESSAGE = { City_Added, Departure_City_Removed, ERROR_City_Already_In_Route, ERROR_Route_Empty, ERROR_Train_Route_Full }
  VARIABLES
    railroute

Define: a) the INVARIANT (2) b) the INITIALISATION (2) c) AppendStationToRoute(city), adding a city to the end and reporting success or the error (3) d) RemoveDepartureStationFromRoute, removing the first city and reporting success or the error (3).

Which RemoveDepartureStationFromRoute is right?`,
    o: ["«report <-- RemoveDepartureStationFromRoute = IF railroute = [] THEN report := ERROR_Route_Empty ELSE railroute := tail(railroute) || report := Departure_City_Removed END»",
      "«report <-- RemoveDepartureStationFromRoute = IF railroute = [] THEN report := ERROR_Route_Empty ELSE railroute := front(railroute) || report := Departure_City_Removed END»",
      "«report <-- RemoveDepartureStationFromRoute = BEGIN railroute := tail(railroute) || report := Departure_City_Removed END»",
      "«report <-- RemoveDepartureStationFromRoute = IF railroute = [] THEN report := ERROR_Route_Empty ELSE railroute := railroute - {1} || report := Departure_City_Removed END»"],
    a: R`The departure city is the **first**, so keep the «tail» («front» drops the last, the destination). «tail([])» is undefined, so the empty case must be reported. Removing the pair at position 1 leaves a set starting at 2, which isn't a sequence. a) «railroute : iseq(CITY)» (injective: no city twice; the length is then at most 9). b) «railroute := []». c) below.`,
    code: R`report <-- AppendStationToRoute( city ) =
  PRE city : CITY
  THEN
    IF city : ran(railroute)
    THEN report := ERROR_City_Already_In_Route
    ELSIF size(railroute) = card(CITY)
    THEN report := ERROR_Train_Route_Full
    ELSE railroute := railroute <- city || report := City_Added
    END
  END;

report <-- RemoveDepartureStationFromRoute =
  IF railroute = []
  THEN report := ERROR_Route_Empty
  ELSE railroute := tail(railroute) || report := Departure_City_Removed
  END` },
  { b: "p23s", n: 9, g: "write", topic: "seqs",
    q: R`Using CeylonTrains, starting from «railroute = []»: AppendStationToRoute(Colombo), AppendStationToRoute(Galle), AppendStationToRoute(Colombo), RemoveDepartureStationFromRoute.

What are the four reports and the final route?`,
    lab: ["1", "2", "3", "4", "route"],
    o: ["City_Added · City_Added · ERROR_City_Already_In_Route · Departure_City_Removed · «[Galle]»",
      "City_Added · City_Added · City_Added · Departure_City_Removed · «[Galle, Colombo]»",
      "City_Added · City_Added · ERROR_City_Already_In_Route · Departure_City_Removed · «[Colombo]»",
      "City_Added · City_Added · ERROR_Train_Route_Full · Departure_City_Removed · «[Galle]»"],
    a: R`Colombo and Galle are added: [Colombo, Galle]. Colombo is already on the route, so the error is reported and nothing changes. Removing the departure city takes off Colombo (the first), leaving «[Galle]».` },

  { b: "p23", n: 10, g: "write", orig: true, topic: "relations",
    q: R`Consider the incomplete "Noughts and Crosses" machine on a 4 × 4 grid:
  MACHINE NoughtsCrosses
  SETS
    SYMBOLS = { XX, OO };
    REPORTS = { Not_On_Grid, Occupied, Placed_Symbol }
  CONSTANTS
    Grid
  VARIABLES
    Noughts, Crosses

Define (2 marks each): a) the PROPERTIES for Grid b) the INVARIANT c) the INITIALISATION d) report <-- placeSymbol(xx, yy, symbol), which places the symbol or reports why not (occupied, or not on the grid) e) squares <-- freeSquares, returning the squares with no OO or XX.

Which INVARIANT is right?`,
    o: ["«Noughts <: Grid & Crosses <: Grid & Noughts /\\ Crosses = {}»",
      "«Noughts <: Grid & Crosses <: Grid & Noughts \\/ Crosses = Grid»",
      "«Noughts : Grid & Crosses : Grid & Noughts /= Crosses»",
      "«Noughts <: NAT & Crosses <: NAT & Noughts /\\ Crosses = {}»"],
    a: R`a) «Grid = (1..4) * (1..4)»: the 16 squares as pairs «row |-> column». b) Each variable is a **set of squares**, and no square holds both symbols. Requiring the union to be the whole grid would make the empty start invalid. Single squares («:») only hold one position. c) «Noughts := {} || Crosses := {}». d) and e) below.`,
    code: R`report <-- placeSymbol( xx, yy, symbol ) =
  PRE xx : INT & yy : INT & symbol : SYMBOLS
  THEN
    IF (xx |-> yy) /: Grid THEN report := Not_On_Grid
    ELSIF (xx |-> yy) : Noughts \/ Crosses THEN report := Occupied
    ELSIF symbol = OO
    THEN Noughts := Noughts \/ { xx |-> yy } || report := Placed_Symbol
    ELSE Crosses := Crosses \/ { xx |-> yy } || report := Placed_Symbol
    END
  END;

squares <-- freeSquares =
  squares := Grid - ( Noughts \/ Crosses )` },
  { b: "p23s", n: 10, g: "write", topic: "relations",
    q: R`In NoughtsCrosses (Grid = (1..4) * (1..4)), 3 noughts and 2 crosses have been placed. What does freeSquares return, and how many squares is that?`,
    o: ["«Grid - (Noughts \\/ Crosses)», 11 squares",
      "«Grid - (Noughts /\\ Crosses)», 16 squares",
      "«Grid - Noughts - Crosses», 13 squares",
      "«(Noughts \\/ Crosses) - Grid», 0 squares"],
    a: R`Free squares are those in the grid with no symbol: the grid minus the union of both sets. 16 − (3 + 2) = **11** (no square is in both, by the invariant). Taking away the intersection removes nothing, since it is always empty. «Grid - Noughts - Crosses» is the same set as the right answer, but it has 11 elements, not 13.` }
];
ICT.forEach((q) => { if (q.marks == null) q.marks = 10; q.orig = !/s$/.test(q.b); });
