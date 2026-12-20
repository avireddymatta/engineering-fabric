# Ideation: widen, then narrow, then write it down

Use only when the user asked for options or ideas, or the idea is too loose for any question to have a useful answer. Otherwise their scope stands: note a limit or an extension in one line and build what they asked.

## 1. Restate and sharpen

Restate the idea as one problem sentence ("How might <who> <do what> when <situation>?"). Ask at most three sharpening questions, through the interview form: who it is for, what success looks like, what was tried. Do not generate variations before you know who it is for.

## 2. Widen: a few real variations

Produce 4 to 6 variations, each with one line on why it exists. Draw on the lenses that fit; never run all of them:

| lens | question |
|---|---|
| simplest | what is the version a tenth the size that still solves the real problem? |
| inversion | what if we did the opposite (pull instead of push, remove instead of add)? |
| constraint removed | what if time, budget or the current platform were not limits? |
| another user | what if this were for the person downstream of the requester? |
| combination | what adjacent thing, merged with this, removes a step? |
| at scale | what breaks at ten or a hundred times the volume? |
| expert eye | what would someone who does this work daily find obvious? |

In a code base, ground each variation in what exists: name the module, pattern or data it builds on, and say where existing structure makes one variation cheap or expensive.

## 3. Narrow: two or three directions, judged

Cluster the variations the user reacted to into 2 or 3 directions that differ in substance, not wording. Judge each:

- **Value:** who benefits, how often, and what they do today instead (today's workaround is the real competitor).
- **Feasibility:** the hardest part; dependencies you do not control; the smallest version that delivers value.
- **Difference:** what this does that the current workaround does not.

Then list assumptions in three tiers:

| tier | meaning | before building |
|---|---|---|
| must be true | if wrong, the direction dies | test it first (data, a probe, a prototype, a question to a user) |
| should be true | if wrong, the approach changes | note how you would notice |
| might be true | secondary | ignore until the core is proven |

Be honest, not supportive. If a direction is weak, say why in one line.

## 4. Write it down

Recommend one direction and say why. Then produce the written intent (`intent-template.md` in this folder), adding two parts:

- **Assumptions to test**, the must-be-true tier, each with how to test it;
- **Not doing**, each with the reason. This list is the most useful part: it is where focus is decided.

Stop there. Planning and building are separate steps, started when the user says so.

## Limits

- 4 to 6 variations; more is noise.
- One round of widening and one of narrowing. A second widening round means the problem statement was wrong: go back to step 1.
- No persuasion: present the trade-offs, recommend, let the user choose.
