---
description: "Use a fictional release to decide what agents can draft, what scripts can check, and which decisions need a person."
---

# Dividing work between people and AI agents

A developer is writing release notes for international users. An AI agent reads a support ticket requesting Spanish and writes “Spanish is now supported” in the English announcement. The copy reads well, but the feature doesn't exist. Who should catch that before publication?

This chapter uses a fictional set of v1.4 release materials to explore that question. Teams can try the practices below and adapt them to the risks and the people available.

## Decide which steps are worth delegating

| Work | Suggested owner | Why |
| --- | --- | --- |
| Verify version numbers and count entries | A script | The rules are clear and the results can be reproduced exactly |
| Find duplicate feedback and draft notes in several languages | An AI agent | Wording varies, so grouping similar items before spot checks can help |
| Decide whether to make a public commitment about a feature | Product owner | Someone needs to take responsibility for user expectations and future maintenance |
| Publish an approved version to a specific site | An authorized publisher or controlled workflow | Publication affects users and calls for a destination check and a record of the result |

For each assignment, identify the person accountable for the result, the materials the agent can access, and the criteria for completion. If any answer is unclear, narrow the scope. For example, ask the agent to list differences between two public documents.

## A weekly meeting exercise

1. **Make independent judgments.** Give two people the same materials. The release checklist mentions only a fix for Chinese character encoding in CSV exports. A ticket requests Spanish support. Ask each person to mark what can be announced.
2. **Exchange task briefs.** One person takes the assignment and the other restates the scope. If either assumes they can publish directly, add that restriction to the [task brief](delegation.md).
3. **Review a deliberately flawed draft.** Use the [review exercise](acceptance.md) to decide which sentences to send back. Cite the evidence and identify where to make each change.
4. **Decide whether to continue.** Compare the total time people spend working alone and with an agent. If checking the sources takes longer than writing by hand, simplify the inputs before expanding the trial.

## Who handles exceptions?

Ask the release owner if a planned feature is hard to distinguish from a shipped one. If a tool requests more access, consult the resource owner. When two contributors disagree, the designated delivery owner records the decision and trade-offs. If that person is offline, save the draft and open questions. Silence does not imply approval.

**Next steps** — Solo developers can start with the [one-person company example](opc.md). Teams working in parallel can assign [roles and responsibilities](roles.md) before [coordinating multiple agents](coordination.md).

Before bringing an agent into a project, see [how responsibilities change](operating_model.md), [how to choose a tool](tools.md), and [how to check quality](quality.md).
