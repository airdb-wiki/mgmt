---
description: "See how six project roles work together on an event registration feature and decide who checks each outcome."
---

# How project roles work together

Imagine a team building a registration form for an open-source community event. Here are six ways to look at the same feature. One contributor can cover several roles. Use this example to discuss where responsibilities meet, then agree on the actual assignments with your teammates.

| Role | Main concern | What a reviewer can check |
| --- | --- | --- |
| [Backend development](dev_be.md) | API behavior and registration status | Sample requests, state transitions, and duplicate submission tests |
| [Frontend development](dev_fe.md) | Interface states and feedback | A list of states, an interaction demo, and keyboard test results |
| [Data engineering](dev_data.md) | Counting rules and reconciliation | A data dictionary, deduplication rules, synthetic data, and reconciled totals |
| [Security engineering](dev_sec.md) | Access and information protection | A permissions matrix, redacted examples, and tests for allowed and denied requests |
| [Business rules](dev_strategy.md) | Policies and exceptions | Versioned rules, boundary cases, exception handling, and rollback criteria |
| [Site reliability engineering (SRE)](sre.md) | Service health and recovery | End-to-end checks, alert guidance, rollback steps, and drill results |

## Who confirms that a registration succeeded?

The backend supplies a registration ID and status. The frontend shows the result. The contributor responsible for business rules explains when a person moves off the waitlist, and the data engineer checks the confirmed count. The security engineer verifies who can see registration details. The SRE checks whether someone can actually complete the registration flow.

During integration testing, use one set of synthetic data for registration, duplicate requests, cancellations, and promotions from the waitlist. If the page shows success but there is no record, compare the registration ID, the service response, and the screen in that order.

## Where an AI agent can help

A data engineer might ask an agent to build duplicate submission examples from synthetic records, then check the counting rules personally. Use an [agent role description](../ai/roles.md) to name the permitted inputs, the deliverable, and the reviewer. Check [access permissions](../ai/permissions.md) separately before using actual registration data.
