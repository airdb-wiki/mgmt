---
description: "Limit what an agent can read, change, and publish. Learn when to pause, renew approval, or revoke access."
---

# Permissions, approvals, and revocation

Start with the specific action when deciding whether human confirmation is appropriate. Reading a public changelog, editing an internal document, and sending a user announcement have different consequences. The table suggests defaults to discuss. The permissions configured for the project determine what people and agents can actually do.

| Action | Suggested default scope | Who confirms |
| --- | --- | --- |
| Read | Only snapshots authorized for the current task | Source owner sets visibility |
| Draft | A separate workspace that can be cleared | Task owner reviews the result |
| Edit shared content | Prepare a proposed change for review | Maintainer checks the diff and decides whether to merge |
| Publish externally | A specific version, site, language, and audience | An authorized publisher confirms this particular action |
| Expand access | Pause the current action | Resource owner evaluates the request separately |

## What does one approval cover?

Suppose a maintainer approves publishing Chinese draft v3 to a test site visible only to the project team. The approval record should include the task ID, content version, destination, audience, approver, expiration time, and execution status. It excludes the English draft, the public site, and email notifications.

If the page selects “Notify all subscribers” by default after approval, stop before submitting. Report the change to the maintainer, restore the agreed scope, and seek confirmation again. A generic “Continue” button makes it easy for a reviewer to miss this change.

## Three states that are easy to confuse

- **Authorized** means an identity has permission to act. Check that the current assignment also covers the action.
- **Approved** means someone has confirmed a specific piece of content and its destination. Whether the change took effect remains a separate question.
- **Completed** requires a receipt from the destination or an independently verifiable result. If the connection drops after submission, check the current state before retrying to avoid publishing twice.

## Revoking access

When the owner cancels a task, pause queued actions, revoke temporary access, and check the outcome of actions already in progress. Decide separately whether to withdraw or correct published material, and record who was affected. Before the next run, verify that the old approval cannot be reused.

For implementation guidance, see the [AI agent approval contract](https://airdb.wiki/agent/security/approval/). The workflow document records the agreement. The system still needs to enforce it.
