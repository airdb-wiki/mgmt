---
description: "Test whether new contributors can finish an initial check without live guidance from a maintainer."
---

# Turning onboarding goals into measurable results

The numbers in this exercise are illustrative. Imagine an open-source project wants to make a first contribution easier. The project lead suggests rewriting ten guides. Before you start, ask how you will know whether new contributors actually find it easier to get started.

## Define the outcome

The objective is for new contributors to complete their first local check independently, without live guidance from a maintainer.

| Key result | Baseline | Target for this cycle | Evidence |
| --- | --- | --- | --- |
| Share of new contributors who complete the first check independently | 4/10 | At least 8/10 | Completion records for ten first-time contributors attempting the same task from an empty directory |
| Requests for help requiring a maintainer’s attention | 12 in total | No more than 4 | Count each distinct request for help once, using the same observation period |

## Agree on how to count

For this exercise, give each of ten first-time contributors 30 minutes from the start of their first attempt. Use the same rules for the baseline and follow-up. Record a participant ID, the first step that blocked progress, the time of each request, and the final result.

- **Independent completion.** A participant who gets the expected output within the time limit using the published guide and local tools counts once. Retries are allowed. Anyone who receives a person’s specific instructions for the problem or hands over the task no longer qualifies as independent, even if the check succeeds. Keep all ten participants in the denominator, including those who run out of time.
- **Requests for help.** Count one event per participant and unresolved obstacle that needs a maintainer’s attention. Repeating the same question in chat and an issue, or following up several times before resolution, still counts once. A new obstacle after resolution starts another event. Count two people with the same obstacle separately.

For example, A asks twice in chat about a missing dependency and adds a comment to the issue. Once that is resolved, A needs help locating the configuration file. That makes two events. B and C each need help once. The three people account for four events in total. If a person asks but solves the problem independently before anyone provides guidance, keep the request in the count and record the independent result separately.

## Choose actions

1. Find the first step where people run into trouble. Use that information to put the environment requirements before the installation instructions.
2. Show the expected output for each command and give one troubleshooting tip in case it fails.
3. Ask people who did not write the guide to try it independently. Record how long it takes and where they need help.

## Review the cycle

Suppose seven of the ten people completed the check independently and the other three needed guidance on four distinct occasions in total. The first result reached 70%, one person short of the 80% target. The second result met its target. Keep both findings in the review, check where the three people got stuck, and decide which step to improve first in the next cycle.

If the participants, platforms, or task versions change, record those differences. A change in the sample can look like an improvement. You can capture the conclusions in the [weekly meeting decisions](../../weekly/idea.md).
