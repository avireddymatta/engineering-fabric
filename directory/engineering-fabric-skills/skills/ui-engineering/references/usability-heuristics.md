# Usability heuristics for work screens

For screens people use to get a job done: forms, queues, dashboards, records with a lifecycle. Based on Nielsen's ten usability heuristics, the WCAG 2.2 guidelines and common state-design practice.

1. **Start from the job.** Write who uses the screen, what they came to decide or finish, and the one primary action. Put what decides it beside that action; move the rest below or behind a disclosure.
2. **Show system status** (Nielsen 1): loading, saving, saved, failed, last updated. Say what is happening, not only that something is.
3. **Match the user's words** (2): use the terms of the work, not field names or internal states.
4. **Give control and undo** (3): confirm only what cannot be undone, and then state the cost ("Archive 42 records") rather than "Confirm".
5. **Be consistent** (4): one word and one colour per state across lists, details and exports; one convention for actions a person may not take (hidden, or shown disabled with the reason).
6. **Prevent errors** (5): constrain inputs, default sensibly, validate where the person is looking.
7. **Recognise rather than recall** (6): show options, recent items and context; keep a count linked to the items it counts.
8. **Support experts** (7): shortcuts, bulk actions, saved filters, keyboard access.
9. **Keep it minimal** (8): every extra element competes with the one that matters.
10. **Make errors helpful** (9): say what went wrong in this case and the next move. "No orders match 'overdue'. Clear the filter." beats "No data".
11. **Numbers need context**: give a comparison (prior period, target) and a way to open what makes the number up.
12. **Accessibility is part of done**: contrast, focus order, labels, keyboard operation, no information by colour alone (WCAG 2.2); see `accessibility.md`.

A screen is unfinished if a count cannot be opened, a destructive control does not state its consequence, or an error message is true in general but wrong for this case.
