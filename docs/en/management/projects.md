---
description: "Take a proposed dependency check from a reproducible problem to an independent test and a project review."
---

# From project proposal to retrospective

Frame a project as a question the team can answer with evidence. For example, an open-source command-line tool team wants to know whether checking dependencies before installation and explaining what's missing will help new contributors complete their first build independently.

## Define the scope at kickoff

This iteration covers the two development environments the project already supports. The tool can identify missing dependencies, list applicable versions, and point to installation instructions. Leave automatic installation, changes to user configuration, and new platform support for separate discussions. The owner first reproduces the problem on the original version and saves the error output with personal paths removed. If reproduction fails, narrow the task to collecting environment details.

## Break the work into three independently verifiable deliverables

| Deliverable | How AI can help | Who verifies it |
| --- | --- | --- |
| Failing example | Extract environment differences and reproduction steps from public issues | A contributor reproduces the original error in a clean environment |
| Dependency checks | Draft a minimal patch and list potential test gaps | A maintainer checks scope, return values, and compatibility |
| User instructions | Draft troubleshooting steps based on actual output | Someone outside the development team retries the task using the instructions |

Consider submitting a failing test first, then the patch. Ask an independent tester to apply the patch to the original code so tools already installed on the developer's machine cannot hide the problem.

## Compare three cases before release

1. With all dependencies present, the build completes and existing automation scripts still work.
2. With one required dependency missing, the tool stops before the build, identifies the missing item, and explains how to proceed.
3. When the checker cannot determine a version, it explains why and provides a manual check. An unknown version should not be reported as a missing dependency.

If nobody can retest the second environment, flag that platform as unverified. The maintainer can delay the release or narrow its scope. If a release blocks a previously working environment, restore the verified version first and then investigate the condition that triggered the block.

## Report only changes the evidence supports

Suppose every trial participant understood the error message but three still didn't know how to install the dependency. The feature may pass its tests while the onboarding goal still needs work. Link the follow-up to the installation section for that platform and record who will retest it and when.

```text
Original hypothesis and baseline
Version delivered, applicable environments, and evidence links
Actual results, deviations, and unverified scope
Reasons to continue, adjust, or stop
Next owner, review date, and rollback method
```

Use the [proposal and handoff template](../team/standards.md) and [weekly meeting decisions](../weekly/idea.md) to document the outcome.
