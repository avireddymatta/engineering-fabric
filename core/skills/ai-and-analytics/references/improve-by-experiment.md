# Improve by experiment

For making a prompt, retrieval, model choice, forecast or matching rule better, when "better" can be measured. Not for a clear defect: fix that.

1. **Fix the measure first.** One main number, plus limits that may not get worse (cost, time, refusals, critical cases). Fix the cases and the budget per try. While experimenting, do not edit the cases, the scoring or the checks.
2. **Keep some cases aside.** Use them once, at the end, to see whether the gain is real or only fits the cases you tuned on.
3. **Record the starting point.** Run the unchanged version two or three times. The difference between those runs is the noise.
4. **Change one thing per try.** Write down the idea and what it should improve before running.
5. **Keep or revert.** Keep only a gain larger than the noise with every limit respected. No measurable change means revert. If two versions score the same, the simpler one wins.
6. **Log every try, also the reverted ones:** idea, result, kept or not, why. Read the log before the next idea.
7. **Stop** at the agreed budget, at the target, or after several tries without a gain. Report the final result on the cases kept aside.

Agree the number of tries and the cost with the user before a run that calls a paid model. Work on a branch or a copy, never on live data or live prompts.
