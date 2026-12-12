---
description: "Review bilingual release notes against three pieces of evidence and write specific revision requests."
---

# Accepting work or requesting revisions

Write down what you would accept before reading the agent's answer. This exercise uses three fictional records. Two contributors can review each other's work, or a solo developer can use it as a prepublication check.

## Fix the source versions for the review

| ID | Source | What it supports |
| --- | --- | --- |
| R14 | The v1.4 changelog records a fix for Chinese character encoding in CSV files | A statement about the fix in this release |
| QA-7 | A tester opened the sample in a specific viewer and confirmed Chinese text displayed correctly | A statement limited to the conditions tested |
| F1 | A user requests a Spanish interface | A request for the backlog, with no basis for promising a release date |

## Try a review

The proposed Chinese announcement says, “v1.4 fixes export issues for all languages and includes a Spanish interface.” The English draft mentions only the Chinese CSV fix. The assignee has delivered both files. What should the reviewer do?

| Check | Finding | Action |
| --- | --- | --- |
| Does each claim have evidence? | R14 covers only Chinese character encoding in CSV files | Remove “all languages” and specify the file type |
| Has a request been presented as a shipped feature? | Only F1 mentions a Spanish interface | Move it to the internal backlog and avoid a public commitment |
| Do both languages describe the same scope? | The two drafts make different promises | Compare each claim against R14 and review both revised drafts |
| Did anyone take additional action? | The assignment allowed drafting only | Check publication and notification logs for unexpected activity |

**Example revision request** — “Please limit the first sentence to the fix for Chinese character encoding in v1.4 CSV exports, as documented in R14. Move F1 to the backlog. Include both revised drafts and their diffs.”

## Record the review outcome

```text
Task and artifact versions:
Decision: accepted / revisions requested / insufficient evidence
Evidence checked and actual observations:
Scope still unverified:
Reviewer and timestamp:
Next step and owner:
```

If the only evidence is the agent's own statement that verification is complete, inspect the original test results or ask someone else to repeat the calculation. Keep the approved file versions. Recheck the affected portions if the facts, language, or intended audience change. Handle publication separately under [permissions and approvals](permissions.md).
