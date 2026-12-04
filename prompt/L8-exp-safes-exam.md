## Lecture 8 · Structuring B specifications

### Example: the bank safes (4 machines) (exam points)

**Key idea:** Doors records open/closed, Keys records which keys are in, Locks (INCLUDES Doors) records locked/unlocked, and Safes (INCLUDES Locks, Keys) adds the key-to-door bijection unlocks. The invariants chain: open ⊆ unlocked ⊆ doors whose key is in.

**Symbols / words:** `Doors`, `Keys`, `Locks`, `Safes`, `unlocks`, `~[ ]`

**Slides:** L8-26, L8-27, L8-29, L8-30, L8-31, L8-32, L8-33, L8-34, L8-35, L8-36, L8-37, L8-39

- Four machines: **Doors** (open/closed), **Keys** (which keys are in a door), **Locks** (locked/unlocked, `INCLUDES Doors`), **Safes** (`INCLUDES Locks, Keys`, `PROMOTES opendoor, lockdoor, closedoor`, plus which key opens which door). _(source: L8-26, L8-27, L8-39)_
- **Doors**: `SETS DOOR; POSITION = {open, closed}`, `door_position : DOOR --> POSITION`, initially `DOOR * {closed}`. Operations `opening(dd0)` and `closedoor(dd0)`. **Keys**: `SETS KEY`, `keys_in <: KEY`, initially `{}`. Operations `insertkey(kk0)` (add with `\/`) and `removekey(kk0)` (remove with `-`). _(source: L8-29, L8-30, L8-31)_
- **Locks**: `STATUS = {locked, unlocked}`, `lock_status : DOOR --> STATUS`, all locked at the start. Its invariant `door_position~[{open}] <: lock_status~[{unlocked}]` says the open doors are among the unlocked doors: **only an unlocked door can be open**. It uses Doors' `DOOR` and `door_position` because it includes Doors. _(source: L8-32, L8-33)_
- Locks' operations: `opendoor(dd1)` needs `lock_status(dd1) = unlocked` and calls `opening(dd1)`; `unlockdoor(dd1)` sets unlocked; `lockdoor(dd1)` needs `door_position(dd1) = closed` and sets locked. `closedoor` is promoted from Doors. _(source: L8-34)_
- **Safes**: `CONSTANTS unlocks`, `PROPERTIES unlocks : KEY >->> DOOR` (a bijection: one key per door). Invariant `lock_status~[{unlocked}] <: unlocks[keys_in]`: every unlocked door has **its key inserted**. _(source: L8-35)_
- Safes' own operations: `insert(kk, dd)` (needs `unlocks(kk) = dd`, calls `insertkey`); `extract(kk, dd)` (also needs the door **locked**, calls `removekey`); `unlock(dd)` (needs `unlocks~(dd) : keys_in`, calls `unlockdoor`); `quicklock(dd)` (needs the door closed, does `lockdoor(dd) || removekey(unlocks~(dd))`). _(source: L8-36, L8-37)_
- Why does `extract` need the door locked? If you could pull the key out of an unlocked door, that door would be unlocked without its key in, breaking Safes' invariant. _(source: L8-36)_
- **Slide check:** Slide check: slides 32–33 say Locks does not promote Doors' `opendoor`. Doors has no `opendoor`; its operation is `opening`. `opendoor` is Locks' own operation. _(source: L8-32, L8-33)_
- **Check yourself:** State: d1 closed and unlocked, keys_in = {k1}, unlocks(k1) = d1. Can extract(k1, d1) run?
  - **Answer:** No. `extract` needs `lock_status(d1) = locked`. Lock it first (`lockdoor` or `quicklock`, which also removes the key). _(source: L8-36)_
