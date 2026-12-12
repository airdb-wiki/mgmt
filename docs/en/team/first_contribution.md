---
description: "Pick up a documentation issue, submit a small change, and ask a teammate to test it independently."
---

# Your first contribution

Start with something you just found difficult. If you had to reread a sentence in the quickstart several times, that experience might be exactly what a maintainer needs to hear about. This fictional example takes you from asking a question to delivering a change. Check the project’s own contribution guidelines first, as they vary across repositories.

## Check the scope with a teammate

Search the project’s GitHub issues using relevant keywords. If someone has reported the same problem, add your observations there. Otherwise, follow the project’s process for opening an issue. You can adapt this message.

> Hi, I’m Lin, a first-time contributor. On Linux, I saw two warnings at step three of the Chinese quickstart. I couldn’t tell whether the command had succeeded. The English guide shows sample output at that step. I’d like to compare the two versions and add a short explanation in Chinese. Is anyone already working on this? Could someone help me confirm the expected result?

Once a maintainer explains the differences between versions, agree on how much time you can give, who can retest, and what to leave unchanged for now. While waiting for a reply, organize the evidence you have already checked. See [Supporting each other remotely](remote.md) for ways to follow up.

## Make your change easy to review

1. **Reproduce the problem.** Record the project version, operating system, and the first output that confused you. Remove personal paths, account details, credentials, and internal addresses before sharing.
2. **Check the facts.** Compare what each language version covers. Ask someone familiar with the software which output indicates success and which warnings require action. Leave any unresolved questions visible.
3. **Submit your change.** Update the instructions in your copy of the project. Save the change in a Git commit, then open a pull request (PR) following the repository’s guidelines. Link it to the original issue.
4. **Invite an independent test.** Ask someone who did not write the instructions to start from the same point. Let them explain how they judged the result before you share your reasoning, so they have a chance to notice issues on their own.

You can copy these prompts into your pull request.

```text
Who is this change for, and where did they get stuck?
Which issue and version does it address?
What changed, and what did I leave alone?
Where did I test it, and what did I observe?
Which step would I especially like someone to check?
```

## Join your first weekly meeting

If you need help coordinating a test, try the following request. If you cannot attend, post it in the original issue or the meeting notes beforehand.

> I added the expected output to the Chinese guide and tried it on Linux. I’m still unsure whether macOS shows the same messages. Could someone try the new instructions? If everyone’s busy this week, I can label the environment I’ve verified and wait for the maintainer to confirm the next step.

Once someone agrees, set a time and specify the time zone. If you need to stop, give [the next contributor](standards.md) the version you tested and a list of results still missing. When someone suggests a change, feel free to ask why, offer a different view, or request a demonstration.

## Follow up on the result

Return to the original issue to thank everyone who helped. Explain whether readers can now judge the result independently and which platforms still need testing. After the maintainer merges the change, ask the first person who uses the revised guide, “Is there a step you’re still unsure about?” Record what you learn for the next update.

If you want to keep contributing, try testing another new contributor’s change or see [Join us](join_us.md) for the nomination process.

Still looking for an issue? Use the [contact guide](contact.md) to find a discussion, share your interests and availability, and invite a buddy to join you.
