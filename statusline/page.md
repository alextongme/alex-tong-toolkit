---
title: Status Line
kind: script
video: https://youtu.be/YD4PVx3ygDQ
video_title: Your auto-generated CLAUDE.md is worse than no file at all
---

## What it does

It adds two short lines at the bottom of Claude Code, in a row of their own above Claude Code's built-in footer. If you already set a status line of your own, this one takes its place:

![The status line in a worktree session: 34% left in amber and the branch in purple, above Claude Code's own mode line](statusline.png)

- **Line 1** is the model, the effort level, the project folder and the git branch. When you're in a worktree, the branch turns purple with a `⌥` in front of it, so you always know which copy of the repo you're editing.
- **Line 2** is how much of the context window is left, what the session has cost so far, and how long it's been running.

The context number changes color as it drops: green above 50%, amber above 20%, red below that. Each piece only shows up once Claude Code reports it, so a fresh session stays quiet.

It works in Claude Code only: this is a shell script for Claude Code's `statusLine` setting. Codex has its own custom status line, built a different way (an MCP provider), so this script does not run there.

## When to reach for it

The context number is the reason it exists. When you know you're at 12% before Claude starts forgetting what you told it forty messages ago, you get to compact or restart on purpose instead of getting compacted by surprise. When it goes red, that's the moment to run [/fresh](https://alextong.me/toolkit/fresh).

The branch is the other reason. If you run more than one session, or work in worktrees, one glance tells you which tree this session is changing.

## What it touches

- **Reads** the session state Claude Code pipes in on every render, and your git branch in the current folder.
- **Reads** the end of the session's own transcript file, only when Claude Code doesn't report the effort level directly.
- **Writes** one file: at every session start, a hook copies the script to `~/.claude/plugins/data/statusline-alex-tong-toolkit/statusline-command.sh`. That folder survives plugin updates, which is how an update reaches your status line. The hook never touches your `settings.json`. No network calls.
- **Needs** bash and `jq`. Recent macOS already ships `jq`.
- **Changes** one key in `~/.claude/settings.json`, `statusLine`, and only when you run `/statusline:setup` and say yes. A plugin can't set your status line itself, so this command does it. It first saves a dated backup beside the file, `settings.json.bak-statusline-<date-time>`, and never prints the file. `/statusline:setup remove` takes the key out again and saves its own backup, so an earlier one is never overwritten.
- It's one bash script with the colors in a block at the top, so every color, threshold and piece of it is yours to change. Change a copy, not the plugin's file: the hook overwrites that one at every session start. Copy it to `~/.claude/statusline-command.sh`, point the `statusLine` command at your copy, and edit that. Your copy won't get plugin updates.

## Install

1. Inside Claude Code: `/plugin marketplace add alextongme/alex-tong-toolkit`, then `/plugin install statusline@alex-tong-toolkit`.
2. Run `/statusline:setup` and say yes. Nothing shows until you do, because a plugin can't set your status line itself.

## It's working if

- Two lines show at the bottom of Claude Code a few seconds after `/statusline:setup` finishes.
- The context percentage drops as the session goes on, and changes color at 50% and 20%.
- You see the folder and branch but no model and an empty second line: that means `jq` is missing.

## References

The first idea came from a tip by Boris Cherny, who created Claude Code: add a status line. I saw it on How Boris Uses Claude Code, a fan-made site that collects his tips and is run by someone else. I built mine at The New York Times. After I shared it on an internal Slack channel, other engineers at the Times started using it. I kept making it my own from there, adding the effort level and more. The first link is where I saw the tip. The rest is what it is built on.

- [How Boris Uses Claude Code](https://howborisusesclaudecode.com): a fan-made collection of Boris Cherny's tips, by carolinacherry on GitHub and not affiliated with Anthropic, where I saw the status line tip
- [Claude Code's status line docs](https://code.claude.com/docs/en/statusline): the session data Claude Code hands the script on every refresh, where every number on both lines comes from
- [jq](https://github.com/jqlang/jq): reads that data
