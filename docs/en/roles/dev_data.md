---
description: "Agree on counting rules and reconcile registration totals after cancellations and duplicate requests."
---

# Data engineering

Agree with the event organizer on how to count confirmed registrations, cancellations, and people on the waitlist. Specify the reporting period.

## Example task for event registration

Three people register. One cancels and another clicks Register twice. The final confirmed count should be two.

## What to hand over and how to verify it

- Share a data dictionary, deduplication rules, synthetic examples, and reconciled totals.
- Ask a teammate to verify the result independently. Feed the same events into the system in different orders. After reconciling updates by record version, check that the confirmed count is the same every time.
- If the outcome differs from the agreement, record the inputs, expected and actual results, and the decision you need in the original issue.

[How the six roles work together](index.md) · [Handoff template](../team/standards.md)
