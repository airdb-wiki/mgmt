---
description: "Split work between agents, reconcile different versions, and keep duplicate outputs out of the final release."
---

# Parallel work and handoffs between agents

When two assistants edit the same announcement at once, the last one to finish may overwrite verified content. Before running them in parallel, divide the work into independently reviewable outputs and decide who can merge them.

## One fact sheet, two workstreams

Using R14 and QA-7 from the [review exercise](acceptance.md), the owner prepares version three of the v1.4 public fact sheet, labeled F3. Feedback F1 stays in the backlog. The Chinese and English workstreams read the same version and write to separate draft directories. The coordinator matches claims by fact ID. Neither workstream can edit the other's draft.

| Workstream | May read | Delivers | Outside its remit |
| --- | --- | --- | --- |
| Chinese drafting | F3 and Chinese terminology | Chinese draft with fact IDs | Sending email or publishing |
| English drafting | F3 and English terminology | English draft with fact IDs | Adding marketing promises independently |
| Combined review | Both drafts and F3 | Omissions, conflicts, and items awaiting review | Approving on the owner's behalf |

## Simulate four handoffs

1. Chinese draft zh-2 arrives based on F3. Record “Chinese delivered, English pending” and keep the task open.
2. English draft en-1 arrives based on the older F2. Keep it for comparison, mark it obsolete, and request a new draft based on F3.
3. English draft en-2 arrives twice. Compare task, language, fact sheet version, and artifact digest to identify duplicates. Include it once. If the same ID refers to different content, pause and check the source.
4. The coordinator finds an extra claim of Spanish support in the English draft. Send that sentence back for revision. Adding the claim to the Chinese draft would spread the error. Submit both drafts for human review only when they agree with F3.

If the verified facts change to F4, flag affected entries and recheck the relevant language versions. Approval for F3 does not carry over to F4.

## When one person can do the job more efficiently

Suppose only six calls remain. Reserve two for each language and two for coordination and revisions. No workstream can increase its own budget. If the source is just one sentence, splitting and reconciling the work may take longer than writing it directly. Try the single-person workflow first, then compare [total costs](costs.md).

For implementation details, see [delegating work across AI agents](https://airdb.wiki/agent/runtime/delegation/). For handoffs between people, see [asynchronous work across time zones](../management/global.md).
