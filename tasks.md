# tasks.md: small steps in order

- [x] Task 1 (R1): Create clinic with token counter starting at 1. Check: first booking returns token 1, second returns token 2 (T1, T2).
- [x] Task 2 (R2): Reject booking when the same phone already has a waiting token. Check: second booking with same phone is refused (T3).
- [x] Task 3 (R3): Enforce daily limit of 20 counted patients; cancelled tokens don't count, called ones do. Check: with limit 3, fourth booking is refused (T4).
- [x] Task 4 (R4): Cancel a waiting token; never reuse its number; reject cancelling non-waiting tokens. Check: token 2 cancelled, next booking gets token 4 not 2 (T5, T6).
- [x] Task 5 (R5): Call next picks the lowest waiting token and marks it called. Check: callNext returns the lowest waiting token (T7).
- [x] Task 6 (R6): Return clear error message when refused or nobody waiting; nothing changes. Check: callNext with nobody waiting gives clear message (T8).
- [x] Task 7 (R7): Persist data to localStorage and reload on refresh. Check: tokens survive a page refresh.
- [x] Task 8: Print token ticket. Check: print button opens print dialog with token number, name, phone for a booked token.
