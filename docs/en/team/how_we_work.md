---
description: "Follow a quickstart improvement from the initial question to a team decision and an independent check."
---

# How the team works

People at Airdb work together on open source and technology for the public good. Some maintain projects over the long term. Others have one evening a week. Start with a problem you care about and agree on a goal, responsibilities, and handoffs with people who want to help.

Suppose you try an open-source project and notice that the Chinese quickstart leaves out the expected output. Once you raise the issue, how does the team decide whether to work on it? Who can make that call? How will you know whether it helped? We’ll use this example to walk through a few practices in the handbook. Check with your project for the actual division of responsibilities.

## How we choose a direction

Start by identifying who you want to help. Adding a screenshot is one option. The outcome we want is for first-time users to tell on their own whether the program ran successfully. Maintainers and contributors can compare the effort involved in writing an explanation, adding a screenshot, or changing the program’s messages before agreeing on the scope.

For goals that span several people or planning cycles, consider using objectives and key results (OKRs). Invite people new to the project to follow the instructions. Observe how many finish independently and where they need help. For a small change, you can describe how to verify it directly in an issue. See the [sample onboarding objective](../ways/okr/practice.md).

## How we share the work

| What you want to know | Who to ask | How it works in this example |
| --- | --- | --- |
| Is someone already working on this? | People in the issue or a project maintainer | Check versions and existing plans so two people do not make the same change |
| What can I take on? | The person coordinating the task | You reproduce the problem and add an explanation while a teammate tries another environment |
| Which option should we choose? | The project lead or a maintainer with authority to decide | Compare maintenance effort and reader needs, then record the reasons for the choice |
| Who checks whether the result works? | The teammate who agreed to retest and the maintainer | The teammate provides an independent result and the maintainer decides whether to merge |
| What if I run out of time? | People waiting on you and the task lead | Discuss a delay, reduce the scope, or find someone to take over before the deadline |

One person can take on several roles. If you share a lasting interest, you can start a [special interest group](sig/index.md). Early notes proposed rotating responsibilities within groups. See [Roles, communication, and records](rules.md) for relevant details. When joining a project, ask who currently coordinates the work and who can review yours.

## How we stay in touch across locations

We track progress in GitHub issues or project boards so another contributor can pick up the work in their own time. We use Feishu for internal communication, Tencent Meeting for external meetings, and Discord for the international community. Record any scope changes agreed in chat in the original issue. Check who may see personal or internal information before sharing it.

When people disagree, ask each person to write down their reasons. One contributor may want a screenshot while another worries about keeping language versions in sync. Ask a new contributor to try the text alone and see whether they can identify success. Then decide whether to add an image. Giving everyone a fair say includes making room for people working in another language to [contribute asynchronously](inclusion.md).

## What weekly meetings are for

Weekly meetings help coordinate work that one person cannot finish alone. For instance, “The Chinese guide is ready. Could someone who hasn’t read the old version try it before next week’s meeting?” If you cannot attend, write down the request in advance. Check the invitation for the time and time zone. See the [weekly meeting plan](../weekly/index.md) for a sample agenda.

Agree on who will take the task and when to check back. The rotating note-taker records the decision in the [weekly notes](../weekly/idea.md). At the next meeting, hear the result from that person first. If nobody has time, decide together whether to narrow the scope or postpone the work so it does not sit indefinitely with one person.

## How to tell whether your work helped

Ask another person to use only the new instructions and decide independently whether the program ran successfully. If they still need the author to explain it, find out which sentence caused confusion and add the missing information. Report back to the person who raised the issue. Thank the people who translated, retested, and helped coordinate.

An Agent can compare language versions and help draft text. Authorized team members still decide whether the material can go to that tool, whether the wording is accurate, and whether to merge or publish. See [How people and Agents share work](../ai/index.md).

Ready to try it yourself? Start with [Your first contribution](first_contribution.md).

If ownership is unclear, check [how groups divide responsibilities](../people/organization.md). When options differ, use the [decision process](../management/decisions.md) to agree on who decides and when to revisit it.
