---
description: "Reconstruct a search indexing failure and give each follow-up action an owner, a deadline, and a test."
---

# Project retrospectives and tracking improvements

A community documentation site rolls out a new search feature. Pages load normally, but readers can't find newly published articles. The team needs to identify what went wrong and how to catch it earlier.

## Reconstruct events from evidence

This is a simulated incident. The person taking notes puts events in one time zone and links each observation to a build record, user report, or retest. AI can help organize the timeline after personal information has been removed. Participants verify any conclusions about cause and effect.

| Time | Verifiable observation | Still to check |
| --- | --- | --- |
| 10:00 | A direct link opens the new article | Does the index contain it? |
| 10:15 | Two contributors find no results when searching by title | Is only one language affected? |
| 10:25 | The index generation record predates the article build | How do the deployment jobs depend on each other? |
| 10:40 | Rebuilding the index makes the original query succeed | Can the next release detect this automatically? |

Timing alone cannot establish the cause. Keep the preview content fixed and compare query results with the old and new indexes. If the problem remains hard to reproduce, record the explanations still in play and what evidence to collect next time.

## Turn findings into tasks with acceptance criteria

Suppose retesting confirms that a stale index caused the missing results. Assign each improvement an owner, a deadline, and evidence that shows when the work is complete.

| Improvement | Owner and deadline | Evidence of completion |
| --- | --- | --- |
| Make indexing wait for the article build | Release maintainer, before the next release | Pipeline records show the expected job order and matching versions |
| Add a search check for new articles | Test maintainer, before the next preview | The check fails with the old index and passes with the new one |
| Document troubleshooting steps | Documentation owner, this week | A new contributor repeats the test independently using the guide |

## Who closes the issue?

After the next release, the person taking over the on-call shift checks live queries and pipeline records. If the check works only in preview, leave the issue open and adjust the plan. Follow the [knowledge maintenance guide](knowledge.md) to update troubleshooting documentation and capture the trade-offs in the [engineering decision record](engineering.md).
