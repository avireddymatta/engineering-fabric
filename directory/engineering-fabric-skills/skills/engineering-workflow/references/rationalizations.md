# Rationalizations

Read this when a thought is pushing you to skip a level-2 step, or to add process a level-0 change does not need. Both cost: the first ships a defect, the second spends the user's time on nothing.

## Thoughts that skip a needed level-2 step

| the thought | what is true |
|---|---|
| "It is a one-line change." | Line count measures the diff, not the risk. One line in an access check is R2. |
| "The tests pass." | They prove what they test. The level-2 step is the negative test that shows the refusal. |
| "I reviewed it myself." | The author reads their intent. An independent reviewer reads the artifact against the contract. |
| "The rollback is obvious." | Then writing it takes one line. If writing it is hard, it was not obvious. |
| "I will ask if it turns out to matter." | Once live data has moved or a message is sent, asking is too late. V2 questions are settled first. |
| "Same pattern as the last one." | The sibling may carry the same defect. Look for the family before trusting the copy. |
| "Re-assessing upward now wastes the work so far." | The work is kept. Only the proof grows. |
| "The check is slow; the change is safe." | Safety is the claim under test. Run the narrowest check that can fail, not none. |

## Thoughts that over-process a trivial change

| the thought | what is true |
|---|---|
| "Better safe: write a plan first." | A plan for a T0 change is reading cost with nothing to decide. |
| "Let me confirm with the user." | A question about a clear, reversible change buys nothing. Assume and state it. |
| "Spawn a reviewer to be thorough." | A fresh reviewer for a typo costs a cold start. The narrowest check is the proof. |
| "Run the full suite to be safe." | Run what the change can break; the card names the gates. |
| "It touched a sensitive file, so T3." | Score what changed. A floor in the card is the only thing that lifts it by path. |
| "We already started the heavy process." | Spent ceremony is sunk. De-escalate in one line and continue lightly. |
