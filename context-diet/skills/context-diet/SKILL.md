---
name: context-diet
description: Alex Tong's context-diet — measures what a new Claude Code session loads before you type anything (system prompt, tools, MCP servers, plugins, skills, agents, CLAUDE.md and memory files), ranks it by token cost next to how often you used each item, and turns the big unused ones into a cut list you choose from. It never changes your setup; it hands you each command to run. Best run as the first thing in a new session.
argument-hint: "(optional) what to focus on: mcp, skills, plugins, or claude.md"
disable-model-invocation: true
model: inherit
disallowed-tools: ["Edit", "Write", "MultiEdit", "NotebookEdit"]
---

# /context-diet

> From **Alex Tong's Toolkit** by [Alex Tong](https://alextong.me/?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body) — updates and new skills at [github.com/alextongme/alex-tong-toolkit](https://github.com/alextongme/alex-tong-toolkit)

Every Claude Code session starts with a fixed load: the system prompt, tool definitions, MCP server instructions, the list of skills and agents, and the CLAUDE.md and memory files. It is sent again with every request, so a token there is paid on every turn of every session. Measure it, show what is biggest, and help the user cut what they do not use.

If `$ARGUMENTS` names a focus, measure everything anyway and report only that part in detail.

**If the user asks why the context percentage is blank in a new session:** Claude Code fills it in from the token count that comes back with each reply, so there is nothing to show before the first reply. The load itself is fixed when the session starts, which is why `/context` works as the very first input, with no message sent.

## Rules

- **You never change the user's setup.** No edits, no `claude plugin disable`, no `claude mcp remove`, no moving files. You hand over the command and the user runs it. In Claude Code, a line that starts with `!` runs in this session.
- Bash is for the three measuring commands below and for `claude plugin list`, `claude plugin details`, `claude mcp list` and `wc -c`. Nothing else.
- Never print a file that can hold secrets: `settings.json`, `~/.claude.json`, `.mcp.json`, any `.env`. Take MCP server names from the measurements or from `claude mcp list`, never from a config file.
- Every number in the report comes from a measurement below, and the report says which one. Never estimate a number the measurements did not give you.

## Step 1 — Measure (no questions)

Run A, B and C before you say anything.

**A. The real number.** The first reply of a session reads the whole startup load plus the first message, and Claude Code records that count in its own transcripts. It is the number the context meter showed after the first message.

```bash
P="$HOME/.claude/projects/$(pwd | sed 's/[^A-Za-z0-9]/-/g')"
ls -t "$P" 2>/dev/null | grep '\.jsonl$' | head -12 | while read -r f; do
  jq -r 'select(.type=="assistant" and .message.usage != null and .isSidechain != true) | [.timestamp[0:16], .message.model, (.message.usage.input_tokens + (.message.usage.cache_creation_input_tokens // 0) + (.message.usage.cache_read_input_tokens // 0))] | @tsv' "$P/$f" 2>/dev/null | head -1
done | head -5
```

Each row is one session in this folder: start time (UTC), model, tokens. A row from the last few minutes is this session, and its number includes this skill's own text, so leave it out. The next row is **the real startup number**. Say that it includes that session's first message. If the rows differ a lot, show them all. No rows (a folder with no earlier sessions, or no `jq`): say so and carry on with B.

**B. The breakdown.** If the user typed `/context` in this session before running you, its output is already in the conversation. Use it; it is the complete list. Otherwise start one headless session, which runs `/context` and makes no model reply. Add `--model <model from the real row>` after `"/context"` when you have a row, so the window size matches.

```bash
claude -p "/context" 2>&1 | awk -F'|' '
  /^### /{ sec=$0 }
  sec=="### MCP Tools" {
    if (NF>4 && $2 !~ /^ *(Tool|-)/) { v=$4; gsub(/[ ~]/,"",v); m=1; if (v ~ /k$/) { m=1000; sub(/k$/,"",v) }; n[$3]++; t[$3]+=v*m }
    next
  }
  { print }
  END { print "\n### MCP servers"; print "| Server | Tools | Tokens if every schema loaded |"; for (k in n) printf "|%s| %d | %d |\n", k, n[k], t[k] }'
```

How to read it:

- **Loaded at startup:** System prompt, System tools, MCP tools, MCP server instructions, Custom agents, Memory files, Skills.
- **Not loaded:** the two `(deferred)` rows, Free space and Autocompact buffer. Deferred tools cost about one line each until they are used. Never present these as something to cut.
- The MCP servers table at the end is the per-tool table added up by server. Its last column is the cost only if deferred loading is off.

**C. What actually got used.** Skip this if `rg` is not available, and say usage is unknown.

```bash
command -v rg >/dev/null && rg -oINe '"skill":"[^"]+"|<command-name>/[^<]+</command-name>|"name":"mcp__[a-zA-Z0-9_-]+|"subagent_type":"[^"]+"' -g '*.jsonl' "$HOME/.claude/projects" 2>/dev/null \
  | sed -E 's/^"skill":"([^"]+)"$/skill \1/; s#^<command-name>/([^<]+)</command-name>$#skill \1#; s/^"name":"mcp__(.+)__.*$/mcp \1/; s/^"subagent_type":"([^"]+)"$/agent \1/' \
  | sort | uniq -c | sort -rn | head -80
```

Each row counts uses of a skill, an MCP server or an agent type in the transcripts still on disk (Claude Code keeps about 30 days unless the user changed that). An installed item with no row was not used in that time. Built-in commands such as `clear` show up as skills; ignore them.

**The gap.** The headless run in B leaves out part of what an interactive session loads, and can come to half of the real number. If A minus B's total is more than a tenth of A, say so in the report, and say that typing `/context` first in a new session and then `/context-diet` gives the complete list. Do not invent a breakdown of the gap. You may name things you can see in your own context that B does not list, such as an MCP server whose instructions you were given, marked "seen in this session, not measured".

For each enabled plugin that shows up in the Skills or Custom Agents tables, `claude plugin details <plugin>@<marketplace>` gives one "Always-on" number for the whole plugin. Get ids from `claude plugin list`. Check the five biggest at most.

## Step 2 — Report

Short, biggest first. No preamble.

```
Startup context: <A> tokens, <A / window>% of the <window> window
  (first reply of your last session here, <model>, includes your first message)
Measured item by item: <B total> tokens  [gap of <A - B>: see note]

By category        tokens   share
Memory files       10.8k    35%
Skills             10k      32%
...

Biggest items                                tokens   used (30 days)
1. ~/CLAUDE.md                               8.3k     every session
2. plugin some-plugin (11 skills, 7 agents)  2.2k     0 uses
3. MCP server some-server (24 tools)         <n>      12 uses
...

Recommended cuts: saves about <N> tokens (<P>% of startup)
- <item>: <tokens>, <uses>, <the one-line way to cut it>
Keep: <the big items that are in use, one line>
Fixed, nothing to cut: System prompt, System tools
```

Recommend cutting an item only when it is both big enough to matter and unused or nearly unused in C. Group a plugin's skills and agents under the plugin. Something the user uses stays under Keep however big it is. If C was skipped, rank by size and say the list is size-only.

## Step 3 — One question

Ask once which cuts to make, with your recommended set as the first choice, then "let me pick", then "none, I only wanted the numbers". Their answer is the cut list. Do not ask anything you could have measured.

## Step 4 — Hand over the commands

For each item they chose, give one command or one edit, what it saves, and how to undo it. Use the way that is easiest to undo.

- **A plugin:** `claude plugin disable <plugin>@<marketplace>`. Undo with `claude plugin enable`. Its skills, agents, hooks and MCP servers all go with it.
- **An MCP server they added:** disable it in `/mcp`. `claude mcp remove <name>` is permanent, so say they would need the original add command to get it back.
- **An MCP server that came with a plugin:** disable the plugin.
- **A claude.ai connector** (server names starting `claude_ai_`): disable it in `/mcp`, or disconnect it in claude.ai's connector settings, which also removes it from Claude on the web.
- **Their own skill that only they ever start:** add `disable-model-invocation: true` to its front matter. Its description leaves the startup list, typing `/name` still works, and Claude can no longer start it by itself. Say that last part.
- **Their own skill they never use:** `mkdir -p ~/.claude/skills-off && mv ~/.claude/skills/<name> ~/.claude/skills-off/`. Undo by moving it back.
- **A skill inside a plugin:** it cannot be edited, because an update overwrites it. Disable the plugin or leave it.
- **A skill synced from claude.ai** (source "claude.ai sync"): turn it off in claude.ai's skill settings.
- **An agent:** disable its plugin, or move its file out of `~/.claude/agents/`.
- **CLAUDE.md and memory files:** name the sections that only matter for some tasks and suggest moving each into a skill, which loads when used, or into a `.claude/rules/` file with a `paths:` field, which loads only when Claude works on matching files. Do not rewrite the file. For a line-by-line quality review, point to `claude-md-audit` in this toolkit.

Give the commands as one copyable block, one per line.

## Step 5 — Measure again

When the user says the changes are made, run B again and show before and after by category. Then say how to see the real number: open a new session, send one message, and read the meter, or run `/context-diet` there and compare A.
