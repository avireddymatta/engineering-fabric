# Real users: who they are, and agents that play them

The setup is done once for each repository, new or existing. Agents play people after larger work. Neither for a small fix.

## Once for each repository

1. **Look for what is there:** people cards, a testing skill, rules on helpers, questions and test data. What exists stays and wins; point to it and do not copy it. A new repository has only the owner's description: start with the people it names and complete the file as roles are built.
2. **Write the crew file** (below) if there is none.
3. **Add to the project's instruction file** (`CLAUDE.md`, `AGENTS.md`) only the lines below that nothing there says yet, filled in. Often one line is enough.

   ```
   - People who use this: `docs/crew.md`. Plans and briefs name one to three of them; the same people test it.
   - Open points: walk a real case, decide, note it in <decision record>. Ask only what cannot be undone and only the owner knows.
   - Large change: one lead, helpers with their own files; the lead runs what they return. Small change: none of this.
   - Standing yes: <such as agents playing the users>. Ask first: installing, paying, publishing.
   - Test copy: <how to start it, accounts>. Never shared or live data.
   - Must pass: <command>.
   ```
4. **Say in one line what you added.** Ask first if the project's rules want that. Do not touch a file somebody else is changing.

Keep both true as work goes on: a new role or a new standing wish changes the file in the same change.

## The crew file

One page, `docs/crew.md` unless the project has its own place, from the roles in the code. For each person:

- role, and the test account that has it;
- background, language level, the tool they use today;
- what they want on an ordinary day, and when they are finished;
- what would send them back to the old tool.

Add the people who are easily forgotten: the sender who gets it back, the receiver who did not ask, the newcomer, the one who may only look, keyboard only, a phone with a bad line. Write at the top that these characters are invented until a real person has confirmed them.

Name one to three of them, with their moment, in every plan and brief. The same people test it.

## Playing them

1. **Agree the cost first,** unless there is a standing yes. One tester has cost 150,000 to 300,000 tokens and up to 50 minutes. At most one tester for each part of the application.
2. **Brief each tester** with people, goals and rules, not with your conclusions. Give the address, accounts, when that copy was last started, and records of their own on a separate copy or local throwaway data. They change no code and do not clean up shared data.
3. **Mix three things:** skill (struggles, average, expert), behaviour (sensible, careless, cuts corners, tries to break it) and the day (interrupted, signed out, no signal, a right taken away, forty waiting).
4. **Judge by person.** The one who struggles finishes or is told the next step. For the careless nothing is lost or doubled. The one who cuts corners may go on, but the approver and the history show it. The hostile one is refused and disturbs nobody. The expert is not slowed.
5. **A finding is something seen,** with steps. Impressions in a person's voice are kept apart, as opinion.

**An assistant in the product:** one agent plays the person and asks, in good and in poor language, about older records, "why?", with a false premise, and for something it must refuse. A second agent with read-only access checks each claim against the records. A script keeps the conversation; nobody retells it. "Not checked" counts as a failure.

## Two rounds

The lead checks each finding, fixes the cause, looks for the same mistake elsewhere and adds a test. Then the same people try again. After this second round stop searching, not repairing: known faults are still repaired and checked, small ones too. Only new wishes and matters of taste are written down. Tell the user this line before you start: a good tester always finds more.
