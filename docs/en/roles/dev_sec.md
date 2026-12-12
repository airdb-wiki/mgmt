---
description: "Verify that attendees see only their own records and that public pages and logs protect contact details."
---

# Security engineering

Ask the event organizer which fields each role needs to see. Check with backend developers which permissions apply to queries, exports, and logs.

## Example task for event registration

Attendees can see only their own registration status. Contact details stay off the public event page.

## What to hand over and how to verify it

- Share a role and permission matrix, redacted examples, and test cases for both allowed and denied requests.
- Ask a teammate to verify the result independently. Use two synthetic accounts. Verify that each sees only the information it is allowed to access and that public logs contain no contact details.
- If the outcome differs from the agreement, record the inputs, expected and actual results, and the decision you need in the original issue.

[How the six roles work together](index.md) · [Handoff template](../team/standards.md)
