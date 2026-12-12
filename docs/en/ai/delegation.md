---
description: "Copy a task brief that names permitted inputs, the reviewer, the budget, and when an agent should stop."
---

# Task briefs and stopping conditions

“Help me launch this release internationally” covers research, writing, publishing, and contacting customers. Each activity has different inputs, permissions, and risks. For a first trial, delegate one deliverable you can evaluate on its own.

## Reusable task brief

```text
Task ID, owner, and backup:
Target users and verifiable outcome:
Permitted sources and versions:
Allowed tools and locations for writing files:
Prohibited actions and data that must stay out of scope:
Deliverable format, reviewer, and evidence for review:
Total budget, deadline, and time zone:
When to pause and whom to contact:
What to retain and what to clean up afterward:
```

## Worked example

**Task REL-14-DRAFT** — The release maintainer needs Chinese and English release notes for v1.4 users. Use changelog R14, test summary QA-7, and redacted feedback F1. Write files only to this task's draft directory. Do not upload original tickets, send messages, or publish web pages.

Deliver both drafts and a table linking each claim to its evidence. Keep the version number and scope of impact in both languages. List unimplemented requests separately. The maintainer uses the [review checklist](acceptance.md) to check accuracy without requiring a word-for-word match.

This exercise allows up to six model calls and two rounds of revisions, with a deadline of 16:00 (UTC+8) on the example release date. Return the work to the maintainer as soon as any limit is reached. If the maintainer is away, hand it to the designated backup. If there is no backup, save the drafts and wait for confirmation. Keep the drafts, evidence, and unresolved questions. Remove temporary copies.

## When to pause

| Observation | What the assignee can do | Who decides what happens next |
| --- | --- | --- |
| F1 mentions a new language that R14 omits | Record it as a request and continue with supported items | Release maintainer verifies its status |
| R14 and the test summary cover different versions | Stop preparing a release candidate and flag the mismatch | Test owner provides the matching record |
| A tool requests access to customer email addresses | Keep the current draft without requesting unrelated permissions | Task owner reviews the scope |
| The deadline has passed | Return completed work and list items awaiting review | Requester decides whether to extend the deadline or narrow the goal |

Before resuming, check the source versions, remaining budget, and authorization again. Moving from drafting to publishing requires a separate decision about the destination and approver. The original assignment covers drafting only.
