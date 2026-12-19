# Fresh

**Version 2.4.0** · a skill for Claude Code and Codex · commits your work, writes a prompt and a plan file · MIT

The restart for when context is running low, has gone polluted, or the session went sideways. It finishes the step it is on and commits the session's work, then saves a short resume prompt that carries only what the next step needs, prints one line to continue from it, and copies that line to your clipboard. You type `/clear` and paste.

**How it works, what it touches, and how to tell it's working:** [alextong.me/toolkit/fresh](https://alextong.me/toolkit/fresh?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body)

**Install:** inside Claude Code, run `/plugin marketplace add alextongme/alex-tong-toolkit`, then `/plugin install fresh@alex-tong-toolkit`. Update with `claude plugin update fresh@alex-tong-toolkit` in a terminal, or from `/plugin`. In Codex or the ChatGPT desktop app, run `codex plugin marketplace add alextongme/alex-tong-toolkit` in a terminal, then `codex plugin add fresh@alex-tong-toolkit`, and start it with its full name, `$fresh:fresh` (in the desktop app, type `@` and pick it). Update there with `codex plugin marketplace upgrade alex-tong-toolkit`, then the add command again. Questions or bugs: [open an issue](https://github.com/alextongme/alex-tong-toolkit/issues).

Everything it runs is in this folder, so you can read every line before you install it.

## Credits

The idea is mine, from my own work at The New York Times. Before every /clear I asked Claude for a prompt to carry on from, so I made that step a skill. The first link is a similar skill I looked at while building this one, to see what to improve. The three GitHub issues are requests to let a skill run /clear for you, which is why you still type it yourself.

- [Matt Pocock's /handoff](https://github.com/mattpocock/skills/tree/main/skills/productivity/handoff): a similar skill, which writes a handoff document to your temp folder for another agent to pick up. Fresh also commits the session's files, saves its resume prompt in `~/.claude/fresh/`, and you type /clear yourself
- [anthropics/claude-code#20267](https://github.com/anthropics/claude-code/issues/20267): request to let a skill trigger /clear, since closed as a duplicate, so you still type it
- [anthropics/claude-code#35150](https://github.com/anthropics/claude-code/issues/35150): request to let a skill trigger /clear, since closed as not planned
- [anthropics/claude-code#37307](https://github.com/anthropics/claude-code/issues/37307): request to let a skill trigger /clear, since closed as not planned

## Versions

- **2.4.0** (2026-12-18) — For Codex: it never starts on its own there either. A new `skills/fresh/agents/openai.yaml` keeps it out of the list Codex's model picks from, the way `disable-model-invocation` does in Claude Code, so it runs only when you type its full name, `$fresh:fresh` (a bare `$fresh` is not found once the model's list leaves it out). It saves to the same folder in Codex, `~/.claude/fresh/`, never `~/.codex/`; Codex asks you to approve that save and the commit, and its sandbox blocks the clipboard copy, so the line is only printed there. The prompt's Skills section names each skill the way the next session starts it, `/name` in Claude Code or `$name` in Codex. Nothing changes in Claude Code.
- **2.3.0** (2026-12-17) — No task gets squeezed out by the word limit. When more than one task is left, every one goes in a plan file with the detail it needs, and the prompt's `## Next` holds only the first task plus one line naming the rest and pointing at the plan. The next `/fresh` updates that same plan, marking finished tasks done and adding new ones, so one plan carries the work across any number of restarts. A plan file already in the repo is updated in place, before the commit.
- **2.2.0** (2026-12-16) — Shorter prompts: 400 words at most, down from 600. Each thing is said once: the prompt never copies what a file it points to already says, and never repeats one section in another, which was most of the extra length in real prompts. Over the limit, it cuts repeats first and keeps short warnings (a stale build, a port that is not yours) until last. A section with nothing in it is left out instead of saying "none". `## Next` names the plan file when one holds the rest of the work; when the plan lives only in the conversation, it lists every step left, so a long plan survives several restarts.
- **2.1.2** (2026-12-10) — The continue line goes on your clipboard as well as in the receipt, so after `/clear` you only paste. It uses whichever of `pbcopy`, `wl-copy`, `xclip` or `clip.exe` you have; with none, the line is only printed. Only the one line is copied, never the prompt.
- **2.1.1** (2026-12-10) — In the receipt, `/clear` is printed bold and in code color, so it stands apart from the line you copy.
- **2.1.0** (2026-12-10) — Finds a good pausing point before writing the prompt. If Claude is mid-change, it finishes that change, or stops at the last clean point when the change is too big to finish well, then commits the files the session changed on the current branch. It never pushes. Earlier versions wrote the prompt wherever the session happened to be, so half-done work could be left uncommitted. The prompt no longer goes on your clipboard: each run saves its own file in `~/.claude/fresh/`, so two sessions never overwrite each other's, and prints one line to paste after `/clear`. The Done this session section is gone, so finished work only comes forward when the next step builds on it.
- **2.0.0** (2026-09-22) — Renamed from `handoff` to `fresh`, with the file moved to `~/.claude/fresh/last.md`. The description is corrected: earlier versions said `/compact` cannot capture your corrections or decisions and summarises "at its dullest." Both were wrong — `/compact` does ask for your feedback and corrections, and this skill runs with the same full context it does. The honest difference is how much comes forward, and it is now described that way.
- **1.1.0** (2026-09-22) — No hook. The prompt goes on your clipboard; you type `/clear` and paste it. Earlier versions injected the prompt through a `SessionStart` hook, which also fired on a fresh launch or a bare `/clear` and could drop a leftover prompt into a conversation that had nothing to do with it.
- **1.0.2** (2026-09-22) — The hook accepts a seed written from a folder inside the session's directory, so a `cd` into a worktree or a subfolder during the session no longer makes `/clear` skip it silently.
- **1.0.1** (2026-09-22) — The skill no longer types `/clear` into iTerm2; you type it. Same behavior in every terminal and permission mode.
- **1.0.0** (2026-09-22) — First release.
