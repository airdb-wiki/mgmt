---
description: "Coordinate a multilingual release across Singapore, Berlin, and San Francisco with explicit handoff times."
---

# Asynchronous collaboration across time zones

The scope of a decision can easily get lost across time zones. “Good to go tomorrow morning” could mean ready for review, ready to merge, or approved for release. Keep pending actions in one issue with an exact date, time zone, action, and owner.

## A handoff across three regions

Imagine three contributors in Singapore, Berlin, and San Francisco reviewing Chinese and English release notes for an open-source tool. This winter exercise lists events in UTC order. For other dates, check each location's actual time zone and recalculate the local times.

| UTC | Owner's local time | Deliverable and scope |
| --- | --- | --- |
| Jan 12, 09:00 | Singapore, 17:00 | Submit the v1.4 Chinese draft and changelog for verification |
| Jan 12, 15:00 | Berlin, 16:00 | Complete the first English draft and flag an unverified platform support claim |
| Jan 12, 20:00 | San Francisco, 12:00 | Check the build records, remove the unsupported claim, and request review |
| Jan 13, 01:00 | Singapore, 09:00 | The maintainer compares the two drafts and decides whether to start the release process |

At each handoff, add the latest version and next step to the original issue. If someone updates the Chinese draft in the meantime, the English reviewer should identify the source version and recheck new or changed paragraphs.

## Preserve meaning in translation

Ask AI to draft translations from the confirmed changelog, preserving product names, version numbers, negations, and conditions. Translating “verified on Linux” as “supported on all platforms” expands the commitment. Reviewers compare each claim with the source and its evidence, paying particular attention to the difference between “released,” “planned,” and “still in testing.”

## What if the next person doesn't reply in time?

Once the agreed time passes, contributors can still organize links and proofread text. Publishing externally or changing user permissions should wait for confirmation from someone with the authority to decide. If several exchanges fail to clarify a disagreement, arrange a short call and record the outcome in the same issue. Rotate meeting times across regions and leave room for absent contributors to respond asynchronously.

```text
Issue and current version
Verified items, evidence links, and unresolved questions
Next owner, allowed actions, and deadline with time zone
Work that can continue after the deadline and decisions that must wait
```

Further reading — [Productivity and handoffs](../efficiency.md) · [Weekly meeting decisions and follow-up](../weekly/idea.md).
