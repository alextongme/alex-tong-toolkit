---
title: Context Diet
kind: skill
---

## What it does

Every Claude Code session starts with a load you never typed: the system prompt, tool definitions, MCP server instructions, the list of your skills and agents, and your CLAUDE.md and memory files. It is sent again with every request, so you pay for it on every turn of every session. `/context-diet` measures that load, shows what is biggest, and helps you cut what you do not use.

```
/context-diet
  -> reads the real number: the token count of your last session's first reply
  -> starts one headless session that runs /context, for the item by item list
  -> counts how often you used each skill, MCP server and agent
  -> reports the biggest items next to how often you used them
  -> asks one question: which of the recommended cuts do you want?
  -> hands you one command per cut, with how to undo it
you run the commands, then say done
  -> measures again and shows before and after
```

It is a skill you start yourself. Claude cannot start it, so its own description adds nothing to your startup load.

For the most complete list, open a new session, type `/context` first, then `/context-diet`. It reads the `/context` output that is already in the conversation.

### Why the percentage is blank in a new session

Claude Code fills in the context percentage from the token count that comes back with each reply. Before the first reply there is no count to show. The load itself is fixed when the session starts, which is why `/context` works as your very first input, with no message sent.

## When to reach for it

- A new session already shows 20% or 30% of the window used after one message, and you want to know where it went.
- You have installed plugins, MCP servers and skills over months and no longer know which ones you use.
- Before you blame a long session for running out of room. If the starting load is big, every session is short.

It measures cost, not quality. For a line by line review of what your CLAUDE.md says, use [claude-md-audit](../claude-md-audit/README.md).

## What it touches

- **Reads** Claude Code's own session transcripts in `~/.claude/projects/`, for two things only: the token count of each recent session's first reply, and the names of the skills, MCP servers and agents that were used. It does not read or print what you or Claude wrote.
- **Runs** `claude -p "/context"` once per measurement. That starts one headless Claude Code session in your folder. It makes no model reply, your SessionStart hooks run as they do for any session, and Claude Code saves a small transcript for it in `~/.claude/projects/` as it does for every session.
- **Runs** `claude plugin list`, `claude plugin details` and `claude mcp list` to name what it found.
- **Changes nothing.** It cannot edit or write files, and it never disables a plugin, removes an MCP server or moves a skill. It hands you each command and you run it.
- **Never prints** `settings.json`, `~/.claude.json`, `.mcp.json` or any other file that can hold a key.
- **Network:** none of its own. The headless session is Claude Code talking to the provider you already use.

It uses `jq` for the real number and `rg` for the usage counts. Without `jq` it reports the item by item list only. Without `rg` it ranks by size and says so.

## It's working if

- The report opens with a real number and names where it came from: the first reply of your last session in this folder.
- Every item in the list has a token count, and a use count when `rg` is there.
- Deferred tools, free space and the autocompact buffer are never offered as cuts, because they are not loaded.
- Nothing in your setup changed until you ran a command yourself.
- After your changes, the second measurement shows a smaller number in the categories you cut.

## If something goes wrong

- **The two numbers disagree.** The headless list can come to half of the real number, because an interactive session loads more. Type `/context` first in a new session, then `/context-diet`, for the complete list.
- **No real number.** There is no earlier session in this folder yet, or `jq` is not installed. Send one message in a new session and run it again.
- **A cut broke something.** Every command it hands you comes with its undo. Run that.
