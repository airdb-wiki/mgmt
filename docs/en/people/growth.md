---
description: "Use a filename bug to practice regression testing or coordinate a cross-platform retest with teammates."
---

# From contributing to leading a team

Once you solve a problem, you might want to dig into why it happened. You might be more interested in making the path easier for the next contributor. Both interests are worth pursuing. Choose any of the exercises below. You can focus on technical work over the long term or try coordinating a small task and adjust your commitment as you go.

## Explore the same problem in two ways

Suppose an open-source tool fails to read a sample file with a space in its name. You have posted the failure details, and a maintainer has reproduced the problem. Start with whatever makes you curious.

**To deepen your technical skills**, narrow the example down to a single difference. Use identical content and test filenames with and without a space. Record the tool version, expected behavior, and actual results. Once the problem is fixed, keep both cases as regression tests. Ask a reviewer what other input might challenge your assumptions.

**To practice coordination**, ask which operating systems people are willing to retest on. List the combinations tested and still untested in the original issue. Agree on how to compare versions if results differ. Once the feedback is in, ask someone else to use the notes alone to explain which environments people verified. See what you left out.

## Try leading a single round of retesting

Agree with a maintainer on which decisions you can make, then invite others. Here is an invitation you can adapt.

> I can gather the results for this round of testing. A maintainer will decide on merging and release. Could anyone run these two examples on another operating system? Even one example would help. Please include the version. I’ll list any gaps separately.

If nobody can test on another system, record the gap and ask the maintainer whether to narrow the claims you make about the fix. As you wrap up, [acknowledge everyone’s contributions](recognition.md). Ask a teammate, “Which step could I explain more clearly so you could take it on independently next time?”

## Decide what to learn next

Look back at a moment when you changed your mind. Choose one skill you would like to practice again. Explore [technical roles in a project](../roles/index.md) for ideas or discuss [a decision you would like to take on independently](../team/team_mgmt.md) with a mentor. After leading a round of retesting, agree together on whether you want to keep coordinating future rounds.
