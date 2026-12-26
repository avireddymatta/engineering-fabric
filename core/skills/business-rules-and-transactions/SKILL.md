---
name: business-rules-and-transactions
description: Use when a change must keep business rules true while records change, such as limits, balances and counts (money, stock, hours, seats), approvals and status steps, cancellations, or a request that can arrive twice. Not for only displaying a stored value or simple field validation.
---

# Business rules and transactions: the cases that go wrong

1. Whole minor units or exact decimals; one rounding rule; the remainder is assigned, not lost.
2. A limit is checked against what has already happened, not only against this request.
3. The same request twice has one effect. Two at the same time cannot both pass the check.
4. Settle who may not do both, such as request and approve, or change the bank details and release the payment; check it on the server. An approval stops counting when what was approved changes. A proposal that was replaced, withdrawn or outdated cannot be confirmed. Current state is checked again at the moment of the action.
5. Every move that is not allowed is refused and changes nothing. A failure half way leaves no partial change. If an act has two steps and the second can fail, such as make then send, the half-done state is stored and shown everywhere, also after a reload.
6. When something is cancelled or amended, follow it to everything that counted on it: lines, schedules, reservations, reports, notifications.
7. One place calculates each figure; screens, reports and exports call it.
8. A record that belongs to somebody else is refused exactly like a missing one: same error, message and status. If the lookup you reuse tells them apart, look the record up by its owner in the new code.

Test the limit just below, at and just above it, the repeat, one refused move, and somebody else's record against a missing one. Then break the main guard once, see a test fail, and restore it.
