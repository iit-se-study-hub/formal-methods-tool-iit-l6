## Tutorial machines explained

### Sets (Tutorials and Exercises/Week 2 - Sets.mch)

A tiny machine showing the two kinds of declared set side by side. _(source: L2-04)_

```b
SETS DAYS={Mon, Tue, Wed, Thu, Fri, Sat, Sun};// Enumerated set. Elements of set are known when declared
    COURSE// Deffered Set- when elements are not known
```

`DAYS` is **enumerated** (we list every element). `COURSE` is **deferred** (just a name for now). _(source: L2-05, L2-06)_

```b
CONSTANTS
    weekday, weekend, SE, CS
PROPERTIES
    weekday<: DAYS & weekend <: DAYS & weekday ={Mon, Tue, Wed, Thu, Fri} & weekend= {Sat, Sun}
    & SE: COURSE & CS: COURSE
```

`weekday` and `weekend` are **derived sets** (subsets of DAYS). `SE` and `CS` are constants that live in the deferred set, so we know at least these two courses exist. Nothing says SE ≠ CS, so they could be equal. _(source: L2-07, L2-09)_
