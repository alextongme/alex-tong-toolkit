---
title: Progress
kind: skill
---

## What it does

It answers one question in a long conversation: where are we in the plan?

```
/progress
  -> finds the plan you agreed to, or your requests in order
  -> marks each step done, in progress, not started or blocked, from what actually happened
  -> lists anything waiting on you
```

```
📍 You are here: writing the skill file

✅ 1. Check for existing skills
🔄 2. Write the skill
⬜ 3. Test it once

⏳ Waiting on you:
- Commit it to a branch?
```

## When to reach for it

- Deep into a long session, when the plan has scrolled out of sight.
- When you run several sessions side by side and come back to one.
- After a compaction, to see what the summary kept.

## What it touches

- **Reads** your conversation. Nothing else.
- **Calls no tools,** writes no files and sends nothing anywhere.

## It's working if

- The first line says where you are.
- A step is only marked done when something in the conversation shows it finished.
- Questions you have not answered show up under "Waiting on you".
- It stops after the report instead of carrying on with the work.

## References

- [wkentaro/agent-skills session-status](https://skills.sh/wkentaro/agent-skills/session-status): a similar read-only, conversation-only status report.
