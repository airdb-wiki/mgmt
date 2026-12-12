---
description: "Trace a file compatibility decision from discussion to documentation and distinguish the original record from AI summaries."
---

# Team knowledge and organizational memory

A new contributor asks why the project still supports an old file format. Search results show someone proposing removal and another person suggesting a discussion next release. An AI summary says, “Deprecation has been decided.” When the maintainer is offline, where can the team reconstruct what was actually decided and why?

## Separate different kinds of material

| Material | Question it can answer | Suggested record |
| --- | --- | --- |
| Discussion | Which options came up? | Links to issues and objections within the permitted access scope |
| Decision record | Who chose which option, and under what conditions? | Applicable versions, rationale, and conditions for revisiting the decision |
| Operating guide | What should users do today? | Verified instructions and scope of support |
| AI summary | Where should someone start looking? | Sources and generation time so readers can return to the originals |

## Test the record with a handoff

Suppose maintainers of an open-source tool decide that v2 will continue reading the old format because two community plugins have yet to migrate. A contributor drafts a record comparing immediate removal with retaining read support. Once the maintainer confirms the decision, the contributor links it to the compatibility guide. Writing the old format never came up, so the record lists write support as unknown.

Ask a new contributor who missed the discussion to answer three questions using only the knowledge base. Can v2 read old files? Why was that capability retained? When should the team reconsider it? If the contributor finds the decision but cannot explain it, add the missing rationale. If they assume old-format writes are supported, describe reading and writing separately.

## Preserve the history when things change

Once both plugins migrate, the owner reassesses the decision. That milestone triggers a discussion. It does not automatically end support for the old format. If the decision changes, specify the version where it takes effect, mark the previous record as superseded, and link the two in both directions. Follow the [knowledge maintenance process](../management/knowledge.md) to update search results and derived summaries.

```text
User question, decision ID, and applicable versions
Choice, rationale, alternatives declined, and remaining objections
Evidence location, visibility, and person confirming the decision
Unknowns, conditions for reconsideration, successor, and follow-up records
```

Public records can include verified technical reasons. Keep private conversations and personal reasons for leaving out of the public handoff.
