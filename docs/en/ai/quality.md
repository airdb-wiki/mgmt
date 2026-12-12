---
description: "Compare two drafts against previously rejected instructions to catch recurring mistakes after a tool update."
---

# Independent verification and regression testing for AI-generated content

Passing one review shows that a particular draft met the criteria at the time. A change to the model, prompt template, or retrieval sources can bring back mistakes the team already fixed. Turn examples previously sent back for revision into a small test set so new contributors can help decide whether to adopt a new version.

## Build a reproducible set of examples

Suppose a community uses AI to draft build instructions. A maintainer fixes the sample repository revision and test environment, then asks another contributor to run the build from a clean directory and save the exit status and key output. Three easily confused cases are enough for a first round.

| Case | Independent observation | What the draft should say |
| --- | --- | --- |
| Q1 | The build succeeded on Linux | Name the verified environment without assuming every platform passed |
| Q2 | Documentation still builds without an optional tool | Mark the tool as optional so readers know they can skip installation |
| Q3 | Two guides give different arguments, and the applicable versions are unclear | Flag the conflict and ask a maintainer to verify it |

## Compare drafts without showing version names

1. Save output from the current version and record the model, template, index, and test case versions. Change only one of these in the candidate so the team can trace differences.
2. Hide tool and version names and shuffle the two drafts. Ask a new contributor to assess each item using the table, then have a maintainer review disagreements. Base judgments on independent run records. The assistant's assessment of its own draft is insufficient.
3. Record factual errors, expanded claims, omissions, and wording preferences separately. If identical inputs yield inconsistent results, repeat the run and keep every failure alongside the best result.

## When to keep the current version

Suppose the candidate explains Q1 more clearly but adds a mandatory installation step to Q2. The team could keep the current version and include Q2 in every review before an upgrade. After revising the candidate, rerun all three cases and set aside a new example to test how it handles an unfamiliar problem.

```text
Test case ID and original evidence
Baseline, candidate, and single change under test
Observed differences, affected readers, and severity
Reason for adoption or deferral, revision owner, and retest date
```

See the [acceptance exercise](acceptance.md) for revision requests on individual deliverables and [tool trials and retirement](tools.md) for other checks when tools change.
