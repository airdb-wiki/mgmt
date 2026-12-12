---
description: "Keep instructions, search results, and AI summaries in sync when project documentation changes."
---

# Keeping documentation current and retiring outdated guidance

A new contributor follows a build command in an old community post and runs into a dependency the project has removed. Even with an accurate new guide, search and AI assistants may still recommend the old post. Maintenance should cover the text, links to it, search indexes, and summaries already generated.

## Keep one verifiable answer for common questions

For routine tasks such as installation, releases, and access requests, choose a primary guide. Other pages can link to its steps instead of duplicating whole command sequences. A short note at the top of the guide can identify its scope.

| Field | Example |
| --- | --- |
| Applies to | Community documentation sites using the shared build engine |
| Maintenance role | Documentation maintainer on duty |
| Last verification | Completed a build from a fresh checkout of the example repository |
| Review triggers | Changes to the build workflow, runtime environment, or preview command |

In a working guide, include the verification date, version, and a link to the build log. Keep the existing verification date when making formatting changes alone.

## How to handle outdated material

1. **Confirm the impact.** Collect the link the user followed, the version they used, and the step that failed. Mark the content “pending verification” before attempting reproduction. Temporarily exclude potentially harmful steps from automated answers.
2. **Choose how to handle the old version.** If people still use it, keep the corresponding guide and label the version clearly. Archive retired procedures and leave a link to their replacement and migration instructions at the original address.
3. **Correct the guidance.** Ask someone familiar with the current environment to run the new steps. AI can identify articles that mention the old command and list differences. A maintainer checks the list and decides which pages need updates.
4. **Check where the change appears.** Refresh the retrieval index and clear affected caches and derived summaries. Search using the old command, the user's original wording, and the new terms. Confirm the results point to the appropriate version and that citations in AI answers support the specific steps.

## When to close the issue

Ask a contributor who took no part in the revision to complete the task using only the guide. Add any missing prerequisites that still require a verbal explanation. If similar problems recur, use the [project retrospective](review.md) to discuss adding documentation checks to the [release review](engineering.md).
