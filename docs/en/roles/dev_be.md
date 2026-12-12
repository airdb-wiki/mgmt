---
description: "Define the registration API and test whether repeated submissions return the same record."
---

# Backend development

Agree with the frontend developer on request fields, possible responses, and error cases. Decide with the data engineer which facts the service should store.

## Example task for event registration

Someone clicks Register twice in quick succession. The service should create exactly one record.

## What to hand over and how to verify it

- Share example API requests and responses, state transitions, and duplicate submission test results.
- Ask a teammate to verify the result independently. Replay the same registration request. Check that both responses refer to the same registration ID.
- If the outcome differs from the agreement, record the inputs, expected and actual results, and the decision you need in the original issue.

[How the six roles work together](index.md) · [Handoff template](../team/standards.md)
