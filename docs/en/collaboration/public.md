---
description: "Turn a screenshot containing personal details into a safe public example and follow up if information was shared by mistake."
---

# What to share in an open-source project

A user sends you a screenshot privately. Part of a button is hidden, but the user’s email address and company name are visible in the upper right. You want to bring the problem to a public repository and ask a teammate to reproduce it. Would cropping the image be enough?

Try a short exercise. Assume anyone can read, search, or copy the issue. What information would they actually need to reproduce the problem?

## Reproduce the issue with fictional data

Try to reproduce the behavior with your own test account and fictional content. Check the browser window, file names, and image description for clues to a person’s identity or an internal project. If text will do, you could share a report like this one.

> In the demo, set the page width to 320 pixels, choose English, and use the sample name “Sample Team.” The last two letters on the submit button are cut off. The full label should be visible on a narrow screen. Could someone try this in another browser?

If you can’t reproduce it independently, tell the user what you would like to share, where it would appear, and who could see it. Wait for explicit permission, then handle the approved material according to the project’s practices. If the user declines, you can continue troubleshooting privately.

## Bring the findings back to the public discussion

| Suitable for a public issue | Keep in authorized channels |
| --- | --- |
| A public version number, steps to reproduce the issue, and sample data | Original screenshots, private messages, and user identities |
| The fix, the reasons for the choice, and what still needs testing | Logs with personal paths or credentials, and internal links |
| The public credit each contributor approved | Links between real identities and handles, and recordings without permission to share |

## If something has already gone public by mistake

Stop forwarding it, restrict access to the original content as soon as you can, and contact a maintainer who can manage that channel. Tell the people affected privately what you have done and what you still don’t know about how far it spread. Email notifications or saved copies may survive an edit to the original post. Avoid promising that every copy is gone.

If you need help, see [How to give feedback](../team/feedback.md) and explain what happened in an appropriate channel without posting the original material again.
