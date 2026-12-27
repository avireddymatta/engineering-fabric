# Capabilities

Engineering Fabric 0.3 is one plugin with 14 skills, 1 reviewer agent and a short guidance text. A **skill** is a page of expert advice that the agent reads when the work needs it. Nothing runs in the background, and nothing else is downloaded.

You ask for work as usual and name no skill. A small change loads nothing; a refund loads `business-rules-and-transactions`; a supplier approval may load three or four. How the choice is made: [How skills are chosen](ORCHESTRATION.md). What works in which tool: [Compatibility](COMPATIBILITY.md).

| part | how many | who starts it |
|---|---|---|
| [Skills for risks](#skills-for-risks), written for Fabric | 5 | the agent, or you by name |
| [Skills for special work](#skills-for-special-work), adapted from other projects | 8 | the agent, or you by name |
| [Reviewer](#reviewer-and-setup) | 1 | you, or the agent once after large, risky work |
| [Setup](#reviewer-and-setup), Claude Code only | 1 | only you |

To name a skill yourself, say "use the security skill". In Claude Code you can also type `/engineering-fabric:security`; in Copilot type `/` and choose it.

## Skills for risks

### Security · `security`

Asks who may see or do what, on every way to the same data. Finds the export, list or error message that gives away another person's record.

- **Say, for example:** "Let area managers see the orders of their depots"
- **Starts:** by itself, or when you name it
- **From:** Fabric, with ideas from several projects
- **Needs:** nothing
- **Limits:** no certification and no replacement for a security review; a clear gain was measured for refusing foreign records, in 0.2 and 0.3.0-rc.7

### Business rules and transactions · `business-rules-and-transactions`

Keeps rules true while records change: limits, balances, stock, hours, seats, approvals. Stops doing something twice, passing a limit or approving your own request.

- **Say, for example:** "A changed leave request must be approved again"
- **Starts:** by itself, or when you name it
- **From:** Fabric
- **Needs:** nothing
- **Limits:** does not replace database constraints and tests; it does not know your rules, so it asks or labels an assumption

### Database change · `database-change`

Plans a change to tables or stored data so that existing rows survive, a live table is not blocked and the way back is written down.

- **Say, for example:** "Make the customer email unique"
- **Starts:** by itself, or when you name it
- **From:** Fabric, two SQL examples by Affaan Mustafa
- **Needs:** nothing; its optional scripts need PostgreSQL
- **Limits:** examples are for PostgreSQL; gain measured on one task

### AI and analytics · `ai-and-analytics`

For AI features and figures inside your application: numbers come from code, the model proposes and code checks, and the page still works when the AI service does not.

- **Say, for example:** "Add an assistant that answers questions about stock"
- **Starts:** by itself, or when you name it
- **From:** Fabric, with ideas from several projects
- **Needs:** nothing; two optional checks need Node 18
- **Limits:** clear gain measured for AI features, none for metrics

### Discover requirements · `discover-requirements`

Learns a business area before building: looks at what exists, walks through real cases, decides what can be changed later and asks only what cannot be undone. Before work on a screen it writes down once who uses the project (`docs/crew.md`), so that agents can later play these people.

- **Say, for example:** "We need permits for welding on site"
- **Starts:** by itself, or when you name it
- **From:** Fabric, with ideas from Addy Osmani, Matt Pocock and Superpowers
- **Needs:** nothing
- **Limits:** it does not know the law or your company's rules; few test runs

## Skills for special work

Adapted from other open-source projects.

### Diagnosing bugs · `diagnosing-bugs`

Finds the cause before changing code: first a reliable way to reproduce the fault, then one tested idea at a time.

- **Say, for example:** "Totals are sometimes wrong after a cancel. Find the cause first"
- **Starts:** by itself, or when you name it
- **From:** Matt Pocock, with techniques from Superpowers (Jesse Vincent)
- **Needs:** nothing; two optional scripts need Bash
- **Limits:** not for a bug whose cause is plain; no gain measured

### Receiving code review · `receiving-code-review`

Checks each review comment before acting on it, fixes one thing at a time and disagrees with evidence where the comment is wrong.

- **Say, for example:** "Here are the review comments, please deal with them"
- **Starts:** by itself, or when you name it
- **From:** Superpowers (Jesse Vincent), rewritten shorter
- **Needs:** nothing
- **Limits:** it does not do a review; no gain measured

### Performance optimization · `performance-optimization`

Measures first, then changes the part that is really slow, then measures again.

- **Say, for example:** "The order list takes eight seconds"
- **Starts:** by itself, or when you name it
- **From:** Addy Osmani
- **Needs:** nothing
- **Limits:** not for tidying code that is fast enough; no gain measured

### API and interface design · `api-and-interface-design`

Designs and changes interfaces that others depend on without breaking them, with clear errors and safe repeats.

- **Say, for example:** "Offer our suppliers an API for delivery dates"
- **Starts:** by itself, or when you name it
- **From:** Addy Osmani
- **Needs:** nothing
- **Limits:** not for an ordinary internal endpoint; no gain measured

### Accessibility engineering · `accessibility-engineering`

Checks and repairs keyboard use, focus, contrast, labels and screen reader output of a screen.

- **Say, for example:** "Check whether the booking form can be used with the keyboard"
- **Starts:** by itself, or when you name it
- **From:** Addy Osmani
- **Needs:** nothing; its optional script needs Bash and npx and downloads two npm tools
- **Limits:** does not choose a design; people with assistive tools still have to try it; no gain measured

### Observability and instrumentation · `observability-and-instrumentation`

Adds the logs, metrics and alerts that let you see what a background job or integration did in production.

- **Say, for example:** "Send invoices every night, and tell us when it fails"
- **Starts:** by itself, or when you name it
- **From:** Addy Osmani
- **Needs:** nothing; a monitoring service is your choice
- **Limits:** not for finding a bug that is happening now; no gain measured

### CrewAI · `crewai`

Leads the agent to the right one of 15 official guides for building with the CrewAI framework.

- **Say, for example:** "Build this research crew with CrewAI"
- **Starts:** by itself, or when you name it
- **From:** CrewAI
- **Needs:** CrewAI, Python and model access in **your** project; none is included
- **Limits:** only for projects that use CrewAI; no gain measured

### Claude cookbooks · `claude-cookbooks`

Offers 17 worked examples for features on the Claude API: search in documents, tool use, structured answers, tests, cost.

- **Say, for example:** "Classify support mails with the Claude API"
- **Starts:** by itself, or when you name it
- **From:** Anthropic
- **Needs:** access to the Claude API in **your** project; the examples are in Python
- **Limits:** not for other AI providers or for using Claude Code; the examples were read, not run

## Reviewer and setup

### QA reviewer · `qa-reviewer`

A second agent that did not write the code. It starts from your request and the business rules, uses the screen like a person, runs its own hostile tests, and returns only defects and missing steps it can show.

- **Say, for example:** "Have this independently tested"
- **Starts:** when you ask, or once by itself after large work that moves money or stock, decides access or approvals, deletes data or lets a model act
- **From:** Fabric, with ideas from Matt Pocock and Superpowers
- **Needs:** an agent that can start other agents: Claude Code and GitHub Copilot
- **Limits:** uses the same kind of model as the builder and [costs extra](EVIDENCE.md#what-an-independent-review-costs). It is told not to change your files, but nothing locks them. Starting by itself was seen in Claude Code, not yet in Copilot

### Setup · `setup`

Looks for conflicts in Claude Code, shows saved wishes that do not reach the work, offers to prepare a repository, and removes the `CLAUDE.md` block of version 0.1 or 0.2 after your yes.

- **Say, for example:** `/engineering-fabric:setup`
- **Starts:** **only when you type it**
- **From:** Fabric
- **Needs:** Claude Code and Node 18
- **Limits:** not useful in other tools; not needed for a new installation

## How other projects are included

**You install Fabric only.** The eight adapted skills are copies inside this plugin, taken at a fixed version. You do not install Superpowers, the CrewAI skills or any other collection.

- **We took single skills, not whole collections.** Many collections bring their own coordinator that wants to lead every task. Several of them compete, so none is included.
- **We changed them where they conflicted:** narrower descriptions, so that they start only for their own work, and your project's rules come first. Each skill's `SOURCES.md` lists the origin and the changes.
- **Licences stay with them,** in the skill's folder and in the [notices](../THIRD_PARTY_NOTICES.md).
- **Improvements are taken over on purpose,** after reading them, never by an automatic download: [Sources and updates](UPSTREAM.md).
- **The products themselves are not included:** no CrewAI, no Python, no API key, no database.

If you already use one of these collections, both can be installed. The agent then sees two similar descriptions; keep the one you prefer.

## Left to others

Planning and general code review are built into the coding agents. How screens look is decided by your project's design system. Your project's own skills and instructions always win.

## What the tests showed

Versions 0.2 and 0.3.0-rc.7 were compared with plain Claude in small tests.

| part | result |
|---|---|
| `security`, `business-rules-and-transactions` | clear gain in refusing what must be refused (0.3.0-rc.7: 8 of 9, plain 0 of 9); the other rules were not tested alone |
| `database-change` | gain on one task, in both versions |
| `ai-and-analytics` | clear gain for AI features, in both versions; none shown for metrics |
| `discover-requirements` | likely gain in 0.2, few runs; not repeated |
| `qa-reviewer` | found real faults on two large builds; no gain shown on small ones. Its 0.3 text was tried twice: no false defects, and two real faults in a small application in Copilot. In 0.3.0-rc.4 old and new wording found the same four planted faults; in 0.3.0-rc.5 the new wording also found a false message after a lost answer (2 of 2, old 0 of 2). In 0.3.0-rc.6 its second look at repairs also reports small and still open defects; not tested |
| the eight adapted skills | chosen for their content; **no gain measured** |

Details and limits: [EVIDENCE.md](EVIDENCE.md). What earlier versions had: [Upgrade and go back](MIGRATION.md#what-was-removed-in-03-and-how-to-get-it-back).
