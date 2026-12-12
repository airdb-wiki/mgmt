---
description: "Choose quarterly priorities by matching contributor needs to available review and maintenance time."
---

# Strategy and quarterly priorities

The hardest part of a quarterly plan is deciding what to set aside. Open-source teams can start by identifying who can reliably review and maintain the work before choosing how many projects to take on. AI can speed up drafting, but each draft still takes time to verify.

## Identify the people behind the requests

Suppose an open-source command-line tool receives 18 installation reports. Ask AI to read only public issues, group them by operating system, version, and first failing step, and link each conclusion to its source. A maintainer finds that 6 reports are follow-up questions about the same problem. Of the remaining 12 distinct cases, 7 involve missing dependencies, 3 involve incorrect configuration paths, and 2 have unknown causes.

These numbers can guide the next experiment. People who never filed an issue are missing from this sample, so 7/12 cannot tell us the failure rate for all new users. Invite a separate group of first-time contributors to establish a baseline.

## Budget the scarcest resource

Suppose two maintainers can provide 24 hours of review time this quarter. Reserve 6 hours for release fixes and unexpected work, leaving 18 hours. The estimates below are for discussion.

| Candidate project | Review time | Question to test | Decision this round |
| --- | --- | --- | --- |
| Add dependency checks and clearer errors | 10 hours | Can new contributors complete initial verification independently? | Start here |
| Add configuration path examples | 8 hours | Do fewer people look in the wrong location? | Decide after the first trial |
| Develop a graphical installation wizard | 30 hours | Do users need an alternative way to start installation? | Defer until a long-term maintainer is available |

One maintainer cannot allocate the same 8 hours to two projects. If the first estimate rises to 14 hours, narrow the second project to one verified instruction or defer it to the next round.

## Agree on what would change the decision

After the first round, invite new contributors to try the process from an empty directory. Record how many finish independently and how often they ask for help. If dependency problems disappear and configuration paths become the main obstacle, start the second project. If people still get stuck installing the tool, inspect the failing environments before deciding whether to change the tool itself. See the [OKR example for onboarding new contributors](../ways/okr/practice.md) for a way to review progress.

## Quarterly decision record

```text
People and problems to prioritize this quarter
Supporting evidence, counterexamples, and unknowns
Available review time, reserved time, and maintainers
What to do now, what to defer, and why
Review date, owner, and conditions for changing the decision
```

Once priorities are set, follow [the project lifecycle](projects.md) to break the first project into verifiable deliverables.
