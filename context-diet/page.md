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
  -> counts how often you called each skill, MCP server and agent, and says how much history that rests on
  -> reports the biggest items next to how often you used them
  -> asks one question: which of the recommended cuts do you want?
  -> hands you one command per cut, with how to undo it
you run the commands, then say done
  -> measures again and shows before and after
```

It is a skill you start yourself. Claude cannot start it, so its own description adds nothing to your startup load.

It works in Claude Code only. It is built on `/context` and the `claude` command, and Codex has neither.

For the most complete list, open a new session, type `/context` first, then `/context-diet`. It reads the `/context` output that is already in the conversation.

### Why the percentage is blank in a new session

Claude Code fills in the context percentage from the token count that comes back with each reply. Before the first reply there is no count to show. The load itself is fixed when the session starts, which is why `/context` works as your very first input, with no message sent.

## When to reach for it

- A new session already shows 20% or 30% of the window used after one message, and you want to know where it went.
- You have installed plugins, MCP servers and skills over months and no longer know which ones you use.
- Before you blame a long session for running out of room. If the starting load is big, every session is short.

It measures cost, not quality. For a line by line review of what your CLAUDE.md says, use [claude-md-audit](../claude-md-audit/README.md).

### When a built-in is the better tool

Claude Code now ships two commands that overlap with this one. `/doctor` checks your whole setup, lists skills, MCP servers and plugins you have not used, and applies fixes after you confirm. `/skill-doctor` shows what each skill costs next to how often it ran. Use them if you want Claude to make the changes for you, or if you only care about skills.

Reach for `/context-diet` when you want the one real startup number, everything in a single ranked list (skills, plugins, MCP servers, agents and memory files), a before and after, and nothing changed unless you run the command yourself.

## What it touches

- **Reads** Claude Code's own session transcripts in `~/.claude/projects/`, for two things only: the token count of each recent session's first reply, and the names of the skills, MCP servers and agents that were called. It also counts the transcript files, to say how much history the use counts rest on. It does not read or print what you or Claude wrote.
- **Runs** `claude -p "/context"` once per measurement. That starts one headless Claude Code session in your folder. It makes no model reply. Like any session, it runs your hooks and connects every MCP server and connector you have set up, and Claude Code saves a small transcript for it in `~/.claude/projects/` as it does for every session.
- **Runs** `claude plugin list`, `claude plugin details` and `claude mcp list` to name what it found.
- **Changes nothing.** The edit and write tools are blocked. It still has the shell, which it needs for the commands above, and its instructions limit it to those. It never disables a plugin, removes an MCP server or moves a skill. It hands you each command and you run it.
- **Never prints** `settings.json`, `~/.claude.json`, `.mcp.json` or any other file that can hold a key.
- **Network:** none of its own. The headless session is Claude Code starting up as usual: it connects to the provider you already use and to the MCP servers and connectors you already have.

It uses `jq` for the real number and `rg` for the usage counts. Without `jq` it reports the item by item list only. Without `rg` it ranks by size and says so.

## It's working if

- The report opens with a real number and names where it came from: the first reply of your last session in this folder.
- Every item in the list has a token count, and a use count when `rg` is there.
- An MCP server you never called shows 0 calls, even if its tools were listed in every session.
- With only a few days of history, it says the history is too short and recommends no cut based on use.
- Deferred tools, free space and the autocompact buffer are never offered as cuts, because they are not loaded.
- Nothing in your setup changed until you ran a command yourself.
- After your changes, the second measurement shows a smaller number in the categories you cut.

## If something goes wrong

- **The two numbers disagree.** The headless list can come to half of the real number, because an interactive session loads more. Type `/context` first in a new session, then `/context-diet`, for the complete list.
- **No real number.** Either there is no earlier session in this folder yet, or `jq` is not installed. For the first, send one message in a new session and run it again. For the second, install `jq`, then run it again.
- **A cut broke something.** Every command it hands you comes with its undo. Run that.
- **It says the run was bare.** Claude Code's headless mode skipped your skills and CLAUDE.md. Type `/context` yourself in a new session, then `/context-diet`.
- **You turned a server off and it is still on elsewhere.** `/mcp disable` is saved per project. Run it in each folder, or remove the server.

## References

The idea is mine, and it started in my work at The New York Times: put what a session loads at startup next to how often you use it. The method is not mine alone. The first link also reads the startup number from the first assistant response in the session transcript, and one rule came from it.

- [claude-context-optimizer](https://github.com/egorfedorov/claude-context-optimizer) by Egor Fedorov: its overhead audit reads a session's startup size from the first assistant response in the transcript, as this skill does. It also refuses to call an MCP server unused without enough history, which is where the evidence floor came from.
- [Claude Code docs, plugin usage](https://code.claude.com/docs/en/plugins/measure.md): the 14 days and 10 sessions bar.
