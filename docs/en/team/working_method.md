---
description: "Use six practical methods to diagnose a problem, agree on a goal, and test an improvement."
---

# Six ways to approach a task

Start by finding out where the team is stuck. If the goal is unclear, define the outcome first. If the cause is unclear, gather evidence. We’ll look at six methods through the same example of helping new contributors get started on an open-source project.

| Method | Question it helps answer | What you leave the discussion with |
| --- | --- | --- |
| 5W2H | Who does what, when, where, and why? How will they do it, and how much will it take? | A one-page project proposal |
| SWOT | What are our internal strengths and weaknesses? What external opportunities and threats do we face? | Priorities for this cycle and reasons to defer other work |
| SMART | Is the goal specific, measurable, achievable, relevant, and time-bound? | Completion criteria you can verify |
| 5M1E | What might we have missed about people, machines, materials, methods, environment, or measurement? | Factors to check |
| Fishbone diagram | Which possible causes could explain the same observation? | Hypotheses grouped by category, with supporting evidence |
| PDCA | How can we use Plan, Do, Check, Act to shape the next round of improvements? | Retest results and follow-up actions |

## Turn a complaint into an experiment

“The documentation is hard to use” is difficult to test directly. Ask the 5W2H questions and you discover that several new contributors got stuck at installation when building from an empty directory. With only one maintainer familiar with the build, the team can start by comparing the cost of improving the instructions with the cost of developing an automated installer. See [SMART and SWOT](../ways/okr/method.md).

Write “First build incomplete” at the right end of a fishbone diagram. Explore possible causes in six categories. Keep hypotheses separate from confirmed findings as you discuss them.

| Category | Hypothesis | How to check |
| --- | --- | --- |
| People | Readers are unfamiliar with the terminology | Ask a new contributor to restate the first step |
| Machines | Local tool versions differ | Compare version output |
| Materials | The release package lacks a sample | Check the list of files in the package |
| Methods | Commands appear in the wrong order | Follow the instructions step by step from an empty directory |
| Environment | The dependency source was unavailable | Check availability records for the same period |
| Measurement | Someone mistook a success message for a failure | Compare the exit status and actual build artifacts |

If testing points to the last item, start by documenting the success message. Run a small PDCA experiment and count how many people finish independently before and after the change. Use the results to decide whether to keep, adjust, or undo the change. See the [sample onboarding objective](../ways/okr/practice.md).

The original notes reference [the PDCA cycle](https://zhuanlan.zhihu.com/p/371864945).
