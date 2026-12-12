---
description: "Work through community triage and decide which steps belong to a script, an AI assistant, or a human reviewer."
---

# Designing work for an AI-native team

A community wants people asking their first question to get a useful response sooner. Previously, whoever had time would check new issues, look for similar reports, and decide whether to involve a maintainer. If every contributor now asks an AI assistant to scan the same issues, the team still duplicates work.

Here, “AI-native” describes a way to design work. Start with the outcome the user needs, then decide which steps belong to people, software, and AI. The following example describes a hypothetical trial for a community support rotation.

## Compare one shift

| Stage | Previous approach | Approach to try |
| --- | --- | --- |
| Find questions | Contributors refresh the page individually | A script lists unanswered public issues and removes duplicates by issue number |
| Gather clues | Search past discussions one at a time | An assistant suggests similar cases, linking the originals and noting differences |
| Set priorities | Whoever sees the message decides on the spot | The contributor on duty checks the impact and asks the relevant maintainer to handle blockers |
| Hand over | The next person rereads the chat history | The incoming contributor reviews open issues, available evidence, and next steps |

## Give a new contributor one complete task

Suppose two users both report that “installation failed.” One is missing a dependency. The other installed the tool successfully but cannot start it. The assistant groups the reports together. A new contributor reads the original descriptions, identifies the first failing step in each, and drafts two follow-up questions. A mentor checks the drafts, the person on duty replies, and the maintainer decides whether to merge the issues. The assistant suggests categories and leaves both discussions open.

If the person on duty steps away, the next person should be able to find both records immediately. Keep one current owner and one backup in the shared queue. When people disagree, the maintainer records the decision.

## Decide after a week whether to continue

Define a useful response before the trial. In this example, it gives a next step the user can reproduce or identifies a specific piece of missing information. An automated thank-you does not count. Compare wait times, incorrect merges, and review effort before and during the trial using the same definitions. If replies get faster but incorrect merges become frequent, disable merge suggestions while keeping the search for similar issues.

```text
User experience to improve and how to observe it
Steps assigned to people, software, and the assistant
Decision maker, backup, and location of open work
Evidence for continuing, narrowing, or ending the trial
```

See [roles and responsibilities](roles.md) and [costs and productivity](costs.md).
