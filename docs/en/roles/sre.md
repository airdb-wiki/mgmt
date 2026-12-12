---
description: "Check that people can register for an event even when service health checks alone might miss a problem."
---

# Site reliability engineering (SRE)

Agree with developers on the requests that matter to users, how much failure the service can tolerate, how to release changes, and when to roll back.

## Example task for event registration

The service health check passes while the registration endpoint keeps returning errors. The on-call engineer needs to know that people cannot register.

## What to hand over and how to verify it

- Share end-to-end checks, notes on interpreting alerts, rollback steps, and records of recovery drills.
- Ask a teammate to verify the result independently. Simulate an endpoint failure in a test environment. Check that the on-call engineer can identify the affected version and complete a registration after recovery.
- If the outcome differs from the agreement, record the inputs, expected and actual results, and the decision you need in the original issue.

[How the six roles work together](index.md) · [Handoff template](../team/standards.md)
