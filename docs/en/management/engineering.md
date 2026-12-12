---
description: "Compare technical options, review a proposed change, and plan how to recover from a failed release."
---

# Engineering management and technical decisions

Open-source contributors often work across time zones. At every stage from proposal to release, the next person needs to understand why a change was made, who reviewed it, and how to recover if it goes wrong. Put those three details in one shared record before deciding whether a meeting is necessary.

## Define the scope of the change

Suppose a community wants to add AI answers to its documentation site so visitors can find configuration instructions directly. The maintainers propose using only published, public documents for the first release. In a GitHub issue, contributors compare two options and agree to use the same questions to test answers and citations.

| Option | Benefit | Trade-off |
| --- | --- | --- |
| Return only matching passages | Sources are easy to identify and verify | Readers have to combine information from several documents |
| Generate answers with citations | Readers can follow steps drawn from multiple chapters | The team needs to verify citations and handle model outages |

If the team chooses the second option, record why, who owns the decision, and when to reconsider it. For example, if citations repeatedly fail, switch back to showing passages and then check the index version.

## Use Git to coordinate work and review

1. Create a short-lived branch from the current main branch and link it to the issue. Separate retrieval scope, the answer interface, and the release toggle into independently testable commits so problems are easier to isolate.
2. Explain the behavior change in the pull request. Include test inputs, observed results, and rollback steps. AI can draft the summary. The author checks each claim against the diff and removes unverified conclusions.
3. Ask the reviewer to try one question the sources answer and one they cannot answer. Add a mock unpublished document and verify that it appears nowhere in search results, answers, or citations. Repeat the checks if the indexing scope expands after approval.

## Release and rollback

Confirm the version on a preview site before inviting a small pilot group. If unpublished content appears, immediately disable the question interface, pause the affected retrieval path, and retain redacted records. If only citations fail, restore previously verified versions of the index and interface. Rerun the same tests after recovery and check what users actually see.

Include the issue, commits, release version, and verification records in the handoff. Take longer-term follow-ups to the [project retrospective](review.md) and update the [knowledge base](knowledge.md) when procedures change.
