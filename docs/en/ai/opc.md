---
description: "Follow a solo developer preparing, checking, and publishing release notes with the help of an AI agent."
---

# Running a release with an AI agent in a one-person company

Here, OPC means One Person Company. Imagine a developer who maintains a software product alone and needs to organize feedback, write release notes in two languages, and decide whether to publish. This is one way to do it without a teammate.

## Morning — Separate the inputs into three groups

| Material | What the assistant can use | What the owner keeps |
| --- | --- | --- |
| Feedback | A summary of requests with personal details removed | Contact details, original conversations, and customer lists |
| Product facts | The v1.4 release checklist and test findings | Unconfirmed launch dates |
| Public copy | Verified terminology and previous release notes | Publishing accounts, notification lists, and the final decision |

The developer keeps “Please add Spanish” in the backlog and asks the assistant to draft the announcement using only verified changes. For a first trial, copy the [task brief](delegation.md).

## Afternoon — Review from a fresh perspective

Set the drafts aside and write down what the release checklist supports announcing. Then compare the Chinese and English versions sentence by sentence. Watch words like “all,” “supported,” and “released” that can change the scope of a commitment. If you have no second reviewer, use a fixed checklist and independent test records to catch omissions. A second pass by the same assistant can supplement those checks.

Two acceptable drafts for this exercise can be as short as these.

> v1.4 修复了导出 CSV 文件时的中文编码问题。
>
> Version 1.4 fixes a character encoding issue affecting Chinese text in CSV exports.

Send the English draft back if it promises support for all languages. If you cannot verify a translation yourself, hold that language version or ask someone who knows the language to review it.

## Publication — Take only the confirmed action

The owner checks the actual site, audience, and both file versions before deciding whether to publish. Confirm a site announcement and a mass email separately. Inspect the live page after publication and verify the version, language, and links. If publication times out, check the site and deployment record before deciding whether to retry.

**Before going offline** — Even if no one takes over, leave a note for tomorrow. For example, “Chinese is live. English awaits proofreading. Spanish is still a request. No email went out. Start by checking the wording of the CSV fix in English.” Pause tasks that no longer need to run and withdraw temporary access.

At the retrospective, record your actual review time and [cost per accepted deliverable](costs.md) to decide what to delegate next time.
