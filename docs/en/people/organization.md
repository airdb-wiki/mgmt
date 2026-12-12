---
description: "See how contributors, mentors, maintainers, interest groups, and core members handle a change across two projects."
---

# Team structure and roles

“My mentor has reviewed my changes. Can I merge them now?” To answer that, find out who is helping you learn, who is responsible for the change, and who can make decisions in this repository. One person may hold several roles. The terminology exercise below illustrates how to divide the work. Check the project’s contribution guidelines and list of maintainers for actual responsibilities.

## Who might be involved in changing a term?

Suppose two open-source tools use different English translations of the Chinese term for “workspace.” Someone following the guide for one tool cannot find the corresponding button in the other.

| Role | How they might help in this example |
| --- | --- |
| Contributor | Compare both versions, record the exact button labels and the difficulty readers encountered, propose a change, and invite readers to try it. |
| Mentor | Help you tell a difference in wording from a difference in meaning, give feedback on your draft, and suggest a reviewer. |
| Maintainer | Check compatibility requirements for their project and decide whether to accept, merge, and schedule the change for release within their authority. |
| Special interest group (SIG) | If a relevant group exists, gather examples across projects and draft a shared glossary for discussion. |
| Core team members | When several projects need ongoing coordination, help connect project leads, coordinate resources, and identify decisions that still need joint discussion. |

If the problem affects a single page, deal with it in that project. If the same problem keeps appearing across projects, consider [proposing a special interest group](../team/sig/index.md). Even with broad support for a glossary, each project still needs to decide whether to adopt it.

## When opinions differ, ask what the decision covers

Your mentor suggests using one English term throughout. A maintainer worries that people using older versions will struggle to find the button. You could ask in the original issue.

> Could we keep the wording people see in the interface and add a comparison of the two terms to the guide for now? I can ask someone using an older version to check. Who can approve the change in this repository? I’ll ask the other project separately.

While you wait, keep separate notes on what people have agreed to, what is still in dispute, and whose input you need next. If the project does not list a contact, see [How to contact the team](../team/contact.md). For guidance on which decisions you can make independently on a task, see [Developing contributors and delegating decisions](../team/team_mgmt.md).
