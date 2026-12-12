---
description: "Use the project proposal and handoff templates to describe the goal, the work so far, and who can take it forward."
---

# Project proposal and handoff templates

Volunteers often contribute at different times. A handoff should let the next contributor carry on while the previous person is offline. See [Roles, communication, and records](rules.md) for group assignments and rotating responsibilities.

## Propose a project

| Proposal item | Questions to answer |
| --- | --- |
| People affected and their difficulty | Who gets stuck, and at which step? Is there an example you can reproduce? |
| Scope | What will you deliver this cycle? What will you explicitly leave for later? |
| Lead and collaborators | Who decides, who implements, and who verifies independently? |
| Completion criteria | Who will check which result, and in what environment? |
| Options | What alternatives are available? Why do you recommend this one? |
| Funding and people | What budget, roles, and time commitments do you need? |
| Risks and dependencies | What permissions or outside confirmations do you still need? |

## Hand work over asynchronously

```text
Goal and completion criteria for this cycle
Changes already made and links to them
Last version tested and the results
Open issues and causes already ruled out
First step the next contributor can take immediately
Who needs to confirm what, and by when
```

## Example

“Getting started guide updated, awaiting verification” gives the next contributor little to go on. Try this instead.

“I split the Linux installation instructions into three steps. The local build passed. We still need a macOS check. Please start from an empty directory and run the first two steps. If a command fails, record the first failing command and environment version in the original issue. If both steps pass, ask the maintainer to review.”

Check the contents of links before sharing them publicly. Keep private member information and access credentials in authorized channels.

Project leads can follow a [complete example from proposal to retrospective](../management/projects.md). When handing work across time zones, specify [when and how to confirm the handoff](../management/global.md). For work you delegate to an Agent, copy the scope and completion criteria into the [task brief](../ai/delegation.md).
