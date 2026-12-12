---
description: "Define an agent’s role, name the person responsible, and plan how to continue work if the agent is unavailable."
---

# AI agent roles and accountability

Calling an AI agent a “release manager” tells you little about its permissions. A short description of each recurring assignment helps the next maintainer understand what the agent delivers, where people need to exercise judgment, and how to continue if the agent is unavailable.

## Example role for a release notes assistant

| Field | Example agreement |
| --- | --- |
| Accountable owner | The release maintainer decides which changes can be made public |
| Start condition | The maintainer selects a fixed version of the release checklist |
| Inputs | Versioned public changes, redacted feedback, and a glossary |
| Outputs | Chinese and English drafts, supporting evidence for each claim, and unresolved questions |
| Permissions | Read assigned materials and write to a private draft area. No access to customer contacts or publishing credentials |
| When to pause | Pause the task if versions conflict or additional permissions are needed. Set aside individual claims that lack evidence |
| Reviewer | A maintainer familiar with the changes, with help from a reader of the target language where needed |
| Fallback | The maintainer writes the notes from the original checklist and template, retaining verified entries |

## Assign responsibility for specific actions

The **requester** states the goal, selects materials, and sets a deadline. The **assistant** drafts the text and flags uncertainty. The **reviewer** checks the result against the original sources. The **publisher** confirms the site, language, visibility, and final version and obtains a receipt. On a small team, one person can fill several roles. Record when drafting finished, when the work passed review, and when publication occurred as three distinct events.

If a maintainer steps away temporarily, the backup first checks unfinished tasks and pending approvals, then pauses automated calls initiated under the previous identity. Resume only after checking authorization and versions again. Personal credentials stay with the departing contributor.

## When to change or retire a role

Review the role when the work changes, the model is upgraded, a tool gains access, or someone else takes over. Examine recent revision requests and distinguish factual errors from unclear instructions and tool failures. If the assistant repeatedly makes unsupported promises, limit it to listing evidence while a person writes the release notes. Rerun the failed examples before restoring the original duties.

Adapt the [contributor handoff process](../management/people.md) and [permissions and approvals table](permissions.md) as needed.
