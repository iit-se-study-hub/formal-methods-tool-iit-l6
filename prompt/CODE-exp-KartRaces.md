## Practice machines (Read the code)

### KartRaces.mch

```b
/* KartRaces: a practice machine for the "Read the code" tab.
 * 6 drivers are split into 2 garages of 3. Races are planned between
 * drivers from different garages, then run in the order they were planned.
 * The driver with the faster kart (lower speed number) always wins.
 */
MACHINE
    KartRaces

SETS
    DRIVERS = {Ana, Ben, Cara, Dev, Ema, Finn};
    GARAGES = {red, blue};
    STAGES = {signUp, planning, racing};
    MESSAGES = {ok, garagesFull, failure, notNow, notThreeDrivers, sameGarage, raceExists}

CONSTANTS
    speed

PROPERTIES
    speed : DRIVERS >->> 1..6 &
    speed = {Ana |-> 1, Ben |-> 2, Cara |-> 3, Dev |-> 4, Ema |-> 5, Finn |-> 6}

DEFINITIONS
    crewOf(gg) == garageOf~[{gg}];
    racesOf(dd) == card({ii | ii : dom(races) & races(ii) : ({dd} * DRIVERS) \/ (DRIVERS * {dd})})

VARIABLES
    stage, garageOf, races, wins, garageWins

INVARIANT
    stage : STAGES &
    garageOf : DRIVERS +-> GARAGES &
    races : seq(DRIVERS * DRIVERS) &
    wins : DRIVERS --> 0..3 &
    garageWins : GARAGES --> 0..9 &
    !(gg).(gg : GARAGES => card(crewOf(gg)) <= 3) &
    ran(races) <: {d1, d2 | d1 : dom(garageOf) & d2 : dom(garageOf) & garageOf(d1) /= garageOf(d2)} &
    !(dd).(dd : DRIVERS => racesOf(dd) <= 3) &
    (stage /= signUp => dom(garageOf) = DRIVERS)

INITIALISATION
    stage := signUp ||
    garageOf := {} ||
    races := [] ||
    wins := DRIVERS * {0} ||
    garageWins := GARAGES * {0}

OPERATIONS
    msg <-- signDrivers(gg, crew) =
    PRE
        gg : GARAGES & crew : POW(DRIVERS)
    THEN
        IF stage /= signUp THEN
            msg := notNow
        ELSIF card(crew) /= 3 THEN
            msg := notThreeDrivers
        ELSE
            garageOf := (crew * {gg}) \/ ((DRIVERS - crew) * (GARAGES - {gg})) ||
            stage := planning ||
            msg := garagesFull
        END
    END;

    msg <-- addRace(d1, d2) =
    PRE
        d1 : DRIVERS & d2 : DRIVERS
    THEN
        IF stage /= planning THEN
            msg := notNow
        ELSIF garageOf(d1) = garageOf(d2) THEN
            msg := sameGarage
        ELSIF (d1 |-> d2) : ran(races) or (d2 |-> d1) : ran(races) THEN
            msg := raceExists
        ELSE
            races := races <- (d1 |-> d2) ||
            msg := ok
        END
    END;

    msg <-- dropRace =
    BEGIN
        IF stage /= planning THEN
            msg := notNow
        ELSIF races = [] THEN
            msg := failure
        ELSE
            races := front(races) ||
            msg := ok
        END
    END;

    msg <-- startRacing =
    BEGIN
        IF stage /= planning THEN
            msg := notNow
        ELSIF size(races) = 9 THEN
            stage := racing ||
            msg := ok
        ELSE
            msg := failure
        END
    END;

    msg <-- runRace =
    BEGIN
        IF stage /= racing or races = [] THEN
            msg := failure
        ELSE
            LET d1, d2 BE
                d1 = prj1(DRIVERS, DRIVERS)(first(races)) &
                d2 = prj2(DRIVERS, DRIVERS)(first(races))
            IN
                IF speed(d1) < speed(d2) THEN
                    wins(d1) := wins(d1) + 1 ||
                    garageWins(garageOf(d1)) := garageWins(garageOf(d1)) + 1
                ELSE
                    wins(d2) := wins(d2) + 1 ||
                    garageWins(garageOf(d2)) := garageWins(garageOf(d2)) + 1
                END ||
                races := tail(races) ||
                msg := ok
            END
        END
    END;

    newSeason =
    PRE
        stage = racing & races = []
    THEN
        stage := signUp ||
        garageOf := {} ||
        wins := DRIVERS * {0} ||
        garageWins := GARAGES * {0}
    END;

    results <-- garageResults(gg) =
    PRE
        gg : GARAGES
    THEN
        results := crewOf(gg) <| wins
    END
END
```

**Line by line:**

- `wins := DRIVERS * {0}` (INITIALISATION) — Every driver's wins become 0: DRIVERS * {0} is {Ana↦0, Ben↦0, …, Finn↦0}.
  - `wins` = how many races each driver has won: a function from drivers to numbers; `:=` = becomes. This CHANGES the variable (one = would only ask a question); `DRIVERS` = the set of all 6 drivers; `*` = Cartesian product: pair everything on the left with everything on the right. Not multiplication here; `{0}` = a set with just the number 0 in it
- `results := crewOf(gg) <| wins` (garageResults) — The output becomes the wins of only the drivers in garage gg, e.g. {Ana↦3, Cara↦2, Ema↦1} for red.
  - `results` = the operation's output; `:=` = becomes (the output is set); `crewOf(gg)` = a definition: the drivers in garage gg; `<|` = domain restriction: keep only the pairs whose INPUT (left side) is in this set; `wins` = every driver's wins, e.g. {Ana↦3, Ben↦2, …}
- `PRE stage = racing & races = []` (newSeason) — newSeason can only be used while racing AND when no races are left.
  - `PRE` = the rule for when this operation is allowed. If the rule is false, the operation can't be used at all; `stage = racing` = is the stage 'racing' right now? (= only asks a question; it doesn't change anything); `&` = and: both parts must be true; `races = []` = is the race list empty? [] is an empty list, so every race has been run
- `IF speed(d1) < speed(d2) THEN` (runRace) — If d1's speed number is smaller than d2's (so d1's kart is faster), then d1 wins.
  - `IF` = if the condition is true, run the THEN part, otherwise the ELSE part; `speed(d1)` = d1's speed number (Ana = 1 is the fastest … Finn = 6); `<` = less than; `speed(d2)` = d2's speed number; `THEN` = what to do when the condition is true
- `wins(d1) := wins(d1) + 1 ||` (runRace) — d1's wins go up by 1, at the same time as the next line runs.
  - `wins(d1)` = d1's entry in the wins function; `:=` = becomes; `wins(d1) + 1` = d1's old wins plus one; `||` = parallel: this and the next assignment happen at the same moment, both using the old values
- `garageWins(garageOf(d1)) := garageWins(garageOf(d1)) + 1` (runRace) — The winner's garage gets one more win. For Ana: garageWins(red) goes up by 1.
  - `garageWins` = each garage's total wins; `(garageOf(d1))` = look up d1's garage first (e.g. garageOf(Ana) = red), then use it as the input; `:=` = becomes; `garageWins(garageOf(d1)) + 1` = that garage's old total plus one
- `races := races <- (d1 |-> d2)` (addRace) — The new race d1 ↦ d2 is added to the end of the list, so the newest race is always last.
  - `races` = the sequence of planned races; `:=` = becomes; `races` = the old sequence; `<-` = append: add an element to the END of a sequence; `(d1 |-> d2)` = the pair d1 ↦ d2: one race
- `races := front(races)` (dropRace) — The newest race (the last one) is removed.
  - `races` = the sequence of planned races; `:=` = becomes; `front` = the sequence WITHOUT its last element; `(races)` = applied to the current list of races
- `races := tail(races)` (runRace) — The race that was just run (the first one) is removed.
  - `races` = the sequence of planned races; `:=` = becomes; `tail` = the sequence WITHOUT its first element; `(races)` = applied to the current list of races
- `ELSIF card(crew) /= 3 THEN` (signDrivers) — If the number of drivers given isn't exactly 3, report notThreeDrivers.
  - `ELSIF` = else, if this next condition is true; `card(crew)` = cardinality: how many drivers are in the set; `/=` = is not equal to; `3` = three; `THEN` = then report notThreeDrivers
- `garageOf := (crew * {gg}) \/ ((DRIVERS - crew) * (GARAGES - {gg}))` (signDrivers) — The crew joins garage gg, and every other driver joins the other garage, both in one step.
  - `garageOf` = which garage each driver is in; `:=` = becomes; `(crew * {gg})` = pair each driver in crew with garage gg; `\/` = union: put both sets of pairs together; `(DRIVERS - crew)` = set difference: the drivers NOT in crew; `*` = pair each of them with …; `(GARAGES - {gg})` = … the garage that isn't gg (the other one)
- `ELSIF (d1 |-> d2) : ran(races) or (d2 |-> d1) : ran(races) THEN` (addRace) — If these two drivers already have a race, in either order, report raceExists.
  - `ELSIF` = otherwise, if this is true …; `(d1 |-> d2)` = the race 'd1 against d2', written as a pair; `: ran(races)` = is it one of the races already in the list? (ran(races) = every pair stored in the list); `or` = or: one side being true is enough; `(d2 |-> d1) : ran(races)` = the same two drivers the other way round: is d2 ↦ d1 already in the list?; `THEN` = … then the message is raceExists
- `crewOf(gg) == garageOf~[{gg}]` (DEFINITIONS) — crewOf(gg) is a shortcut for: all the drivers whose garage is gg.
  - `crewOf(gg)` = the nickname being made. gg is the garage you give it, e.g. crewOf(red); `==` = means: wherever you write the nickname on the left, B uses the formula on the right; `garageOf~` = garageOf flipped round. garageOf goes driver → garage; the flipped table goes garage → driver; `[{gg}]` = look up garage gg in the flipped table and collect every driver listed under it
- `garageOf : DRIVERS +-> GARAGES` (INVARIANT) — Each driver is in at most one garage, and before sign-up a driver may have none.
  - `garageOf` = which garage each driver is in; `:` = is an element of (has the type); `DRIVERS` = inputs: drivers; `+->` = partial function: each input has at most one output, and some inputs may have none; `GARAGES` = outputs: garages
- `speed : DRIVERS >->> 1..6` (PROPERTIES) — Every driver has their own speed number from 1 to 6, with no two drivers sharing one.
  - `speed` = the kart ranking constant; `:` = has the type; `DRIVERS` = inputs: the 6 drivers; `>->>` = bijection: every driver gets exactly one number, and every number is used exactly once; `1..6` = the numbers 1 to 6
- `!(dd).(dd : DRIVERS => racesOf(dd) <= 3)` (INVARIANT) — Every driver is in at most 3 races, in every state.
  - `!(dd).(dd : DRIVERS =>` = for every driver dd (any of the 6), it must be true that …; `racesOf(dd)` = … the number of races dd is in (a nickname from DEFINITIONS) …; `<= 3)` = … is at most 3
- `d1 = prj1(DRIVERS, DRIVERS)(first(races))` (runRace) — d1 is the first driver of the first planned race. For Ana ↦ Ben, d1 = Ana.
  - `d1` = a local name, made by LET; `=` = is defined to be; `prj1(DRIVERS, DRIVERS)` = first projection: takes a pair and gives its first part; `(first(races))` = applied to the first race in the list
- `ELSIF size(races) = 9 THEN` (startRacing) — If all 9 possible races are planned, start racing. (No pair can be added twice, so 9 means every pair.)
  - `ELSIF` = else, if this next condition is true; `size(races)` = the length of the sequence: how many races are planned; `=` = is equal to?; `9` = 3 drivers × 3 drivers in the other garage; `THEN` = then move to the racing stage

**Worked run (state after each call):**

- **signDrivers(red, {Ana, Cara, Ema})** — before: Nobody has a garage yet. stage = signUp.
- **addRace(Ana, Dev)** — before: Garages are full. stage = planning. races = [Ana ↦ Ben].
- **dropRace** — before: stage = planning. races = [Ana ↦ Ben, Ana ↦ Dev].
- **startRacing** — before: stage = planning. All 9 races are planned: each red driver against each blue driver.
- **runRace** — before: stage = racing. first(races) = Ana ↦ Ben. Ana (speed 1, red) and Ben (speed 2, blue) both have 0 wins.
- **runRace** — before: Ana has won her 3 races. first(races) = Cara ↦ Ben. Cara (speed 3, red) and Ben (speed 2, blue) both have 0 wins. red 3, blue 0.
- **newSeason** — before: stage = racing. All 9 races have been run, so races = []. Wins: Ana 3, Cara 2, Ema 1, Ben 2, Dev 1, Finn 0.
- **garageResults(red)** — before: All 9 races have been run: Ana 3, Cara 2, Ema 1 (red); Ben 2, Dev 1, Finn 0 (blue).
