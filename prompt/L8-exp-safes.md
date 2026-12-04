## Lecture 8 · Structuring B specifications

### Example: the bank safes (4 machines)

**Key idea:** Doors records open/closed, Keys records which keys are in, Locks (INCLUDES Doors) records locked/unlocked, and Safes (INCLUDES Locks, Keys) adds the key-to-door bijection unlocks. The invariants chain: open ⊆ unlocked ⊆ doors whose key is in.

*Picture:* A bank vault of safes: a key must be in the lock before the door unlocks, and only an unlocked door can open.

**Symbols / words:** `Doors`, `Keys`, `Locks`, `Safes`, `unlocks`, `~[ ]`

**Slides:** L8-26, L8-27, L8-29, L8-30, L8-31, L8-32, L8-33, L8-34, L8-35, L8-36, L8-37, L8-39

- Four machines: **Doors** (open/closed), **Keys** (which keys are in a door), **Locks** (locked/unlocked, `INCLUDES Doors`), **Safes** (`INCLUDES Locks, Keys`, `PROMOTES opendoor, lockdoor, closedoor`, plus which key opens which door). `[Simple/Lecture/Exam]` _(source: L8-26, L8-27, L8-39)_
  - *Figure:* Safes contains Keys (keys_in, with hidden operations insertkey and removekey) and Locks (lock_status, with opendoor and lockdoor promoted and unlockdoor hidden). Locks contains Doors (door_position, with opening hidden and closedoor promoted twice). Safes' own operations are insert, extract, unlock and quicklock. Safes' interface has 7 operations. — Safes includes Locks and Keys; Locks includes Doors. Green operations are callable from outside Safes.
- **Doors**: `SETS DOOR; POSITION = {open, closed}`, `door_position : DOOR --> POSITION`, initially `DOOR * {closed}`. Operations `opening(dd0)` and `closedoor(dd0)`. **Keys**: `SETS KEY`, `keys_in <: KEY`, initially `{}`. Operations `insertkey(kk0)` (add with `\/`) and `removekey(kk0)` (remove with `-`). `[Simple/Lecture/Exam]` _(source: L8-29, L8-30, L8-31)_
- **Locks**: `STATUS = {locked, unlocked}`, `lock_status : DOOR --> STATUS`, all locked at the start. Its invariant `door_position~[{open}] <: lock_status~[{unlocked}]` says the open doors are among the unlocked doors: **only an unlocked door can be open**. It uses Doors' `DOOR` and `door_position` because it includes Doors. `[Simple/Lecture/Exam]` _(source: L8-32, L8-33)_
  - *Figure:* Left, a valid state: d1 open and unlocked, d2 closed and unlocked, d3 closed and locked. The open doors {d1} are a subset of the unlocked doors {d1, d2}. Right, not allowed: d3 is open but locked, so the open doors {d1, d3} are not a subset of {d1, d2}. — door_position~[{open}] <: lock_status~[{unlocked}]: every open door is unlocked.
- Locks' operations: `opendoor(dd1)` needs `lock_status(dd1) = unlocked` and calls `opening(dd1)`; `unlockdoor(dd1)` sets unlocked; `lockdoor(dd1)` needs `door_position(dd1) = closed` and sets locked. `closedoor` is promoted from Doors. `[Simple/Lecture/Exam]` _(source: L8-34)_
- **Safes**: `CONSTANTS unlocks`, `PROPERTIES unlocks : KEY >->> DOOR` (a bijection: one key per door). Invariant `lock_status~[{unlocked}] <: unlocks[keys_in]`: every unlocked door has **its key inserted**. `[Simple/Lecture/Exam]` _(source: L8-35)_
  - *Figure:* unlocks maps k1 to d1, k2 to d2 and k3 to d3, a bijection. With keys_in = {k1, k2}, unlocks[keys_in] = {d1, d2}. The unlocked doors are {d1}, and {d1} is a subset of {d1, d2}. Trying unlock(d3) fails because its precondition needs unlocks~(d3) = k3 in keys_in. — A door can be unlocked only while its own key is in: lock_status~[{unlocked}] <: unlocks[keys_in].
- Safes' own operations: `insert(kk, dd)` (needs `unlocks(kk) = dd`, calls `insertkey`); `extract(kk, dd)` (also needs the door **locked**, calls `removekey`); `unlock(dd)` (needs `unlocks~(dd) : keys_in`, calls `unlockdoor`); `quicklock(dd)` (needs the door closed, does `lockdoor(dd) || removekey(unlocks~(dd))`). `[Simple/Lecture/Exam]` _(source: L8-36, L8-37)_
  - *Figure:* A whiteboard trace for door d1 and key k1. Start: closed, locked, keys_in {}. insert(k1, d1): keys_in becomes {k1}. unlock(d1): lock_status becomes unlocked. opendoor(d1): door becomes open. closedoor(d1): door becomes closed. quicklock(d1): lock_status becomes locked and keys_in becomes {}. Each row shows why its precondition holds. — Each Safes operation changes one part of the state, and its precondition keeps both invariants true.
- Why does `extract` need the door locked? If you could pull the key out of an unlocked door, that door would be unlocked without its key in, breaking Safes' invariant. `[Exam]` _(source: L8-36)_
- **Slide check:** Slide check: slides 32–33 say Locks does not promote Doors' `opendoor`. Doors has no `opendoor`; its operation is `opening`. `opendoor` is Locks' own operation. `[Lecture/Exam]` _(source: L8-32, L8-33)_
- **Check yourself `[Simple/Lecture/Exam]`:** State: d1 closed and unlocked, keys_in = {k1}, unlocks(k1) = d1. Can extract(k1, d1) run?
  - **Answer:** No. `extract` needs `lock_status(d1) = locked`. Lock it first (`lockdoor` or `quicklock`, which also removes the key). _(source: L8-36)_
