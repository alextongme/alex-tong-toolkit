---
title: What
kind: skill
---

## What it does

It answers two questions in a long conversation: what is this for, and where are we in the plan?

```
/what
  -> says the conversation's main goal in a sentence or two
  -> finds the plan you agreed to, or your requests in order
  -> marks each step done, in progress, not started or blocked, from what actually happened
  -> lists anything waiting on you
```

```
🎯 Goal: Add a skill that shows where a long conversation stands.

📍 You are here: writing the skill file

✅ 1. Check for existing skills
🔄 2. Write the skill
⬜ 3. Test it once

⏳ Waiting on you:
- Commit it to a branch?
```

In Codex, type `$what`. In the ChatGPT desktop app, type `@` and pick it.

## When to reach for it

- Deep into a long session, when the plan has scrolled out of sight.
- When you run several sessions side by side and come back to one.
- After a compaction, to see what the summary kept.

## What it touches

- **Reads** your conversation. Nothing else.
- **Changes nothing.** In Claude Code the file-changing tools (Edit, Write, MultiEdit, NotebookEdit) and the shell (Bash) are blocked, and the skill is told to use no other tools. It writes no files and sends nothing anywhere.

## It's working if

- The first line says what the conversation is for, in words you'd use yourself.
- The next line says where you are.
- A step is only marked done when something in the conversation shows it finished.
- Questions you have not answered show up under "Waiting on you".
- It stops after the report instead of carrying on with the work.
- It never says whether it's safe to close the conversation; it can't see uncommitted work or running processes.

## References

The idea is mine, from the same problem as /done: with six sessions open, I lose track of what each one is doing. This skill does a similar job:

- wkentaro/agent-skills session-status, since removed from [its repo](https://github.com/wkentaro/agent-skills): a similar read-only status report built only from the conversation.
