---
description: "Invite a new contributor to try a small task, support their learning, and plan for breaks or departures."
---

# Recruiting, mentoring, and handing over work

Some volunteers can contribute only an hour each week. Others may take a break after one release. Start with a task they can finish independently or hand off at any point. That makes their contribution visible and helps maintainers see what support to provide.

## Describe the first assignment when recruiting

Here is a sample invitation for someone to verify an open-source project's documentation.

> We're looking for a macOS user to try the quickstart build from an empty directory. Allow about 45 minutes. If you reproduce a problem, record the version, the step that failed, and the output with personal file paths removed. Please share the results even if everything works. We can start in a public issue. No production access is needed.

Explain who can answer questions, which expenses or environments the project cannot cover, and when the contributor can hand the task back. Contributors can browse the [role descriptions](../roles/index.md) for work they'd like to try. See [Join us](../team/join_us.md) for how to get involved.

## How mentors can step back gradually

On the first attempt, the mentor demonstrates how to document a failure and the new contributor repeats the exercise in their own environment. On the second, the contributor proposes a documentation change and the mentor checks only the key assumptions. On the third, ask the contributor to help someone else retest. Observe whether they can explain when the steps apply, identify gaps, and recognize when to ask for help.

AI can turn public reproduction steps into a checklist. The new contributor checks each item and removes commands they did not actually run. Mentors can give specific feedback on the results and the quality of communication. Commit counts, time online, and AI-generated personal scores are each insufficient on their own to assess ability. Confirm the purpose and duration of any additional repository access separately.

## When is a handoff complete?

Suppose the original owner verified macOS but Linux remains untested. The next contributor should use the record to locate the right version, restate the remaining scope, and perform the first check independently. If nobody takes over, the maintainer can mark the task available and record the verified scope so release notes don't claim all platforms passed.

During the handoff, the maintainer checks task ownership, scheduled jobs, and which permissions are still needed. Revoke temporary access when it expires and authorize the next contributor through project channels. Leave personal tokens, private conversations, and reasons for leaving out of the public record.

```text
Verified versions, environments, and evidence
Remaining tasks and the first action someone can take now
Next owner, mentor, and next check-in time
Jobs to transfer, who will verify access revocation, and the result
```
