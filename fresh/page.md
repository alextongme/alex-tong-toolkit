---
title: Fresh
kind: skill
---

## What it does

- **`/fresh`** saves your progress and gives you one line to paste after `/clear`.
- **`/fresh-recall`** is for when you lost that line. It lists your saved prompts, so you can pick one and keep going.

It's the restart for when context is running low, has gone polluted, or the session went completely sideways. `/fresh` first finds a good pausing point: if Claude is in the middle of a change, it finishes that change and commits the work, so nothing is lost. Then it saves a short resume prompt, built from the conversation *and* the live git state, and prints one line that points at it. You start over clean: `/clear`, paste the line, keep going.

```
/fresh
  -> finishes the step it is on, so nothing is left half done
  -> commits the files this session changed, on your current branch
  -> reads pwd, branch, git status, last 8 commits, worktree list, stashes
  -> writes a short resume prompt, never printed
  -> saves it to ~/.claude/fresh/<date-time>.md
  -> more than one task left: saves every task, with its detail, to a plan file
  -> prints one line: "Read ~/.claude/fresh/<date-time>.md and continue from it."
  -> copies that line to your clipboard
/clear <name>, then paste, then Enter
  -> the old conversation keeps that name in /resume
  -> the new session reads the file and checks git against it
  -> nothing moved: it starts on the next step, without the history
  -> the work moved on: it says what changed and asks first
```

Pass an argument to steer the next session: `/fresh finish the tests then merge`.

If another command or skill is also named `fresh`, type the full name, `/fresh:fresh`.

In Codex, type its full name, `$fresh:fresh`, with the same optional text after it. In the ChatGPT desktop app, type `@` and pick it. Codex never starts it on its own, because it commits your work. It saves to the same folder, `~/.claude/fresh/`, and `/clear` starts the new chat there too, with no name after it. Codex keeps `.git` and every folder outside your project read-only unless you approve, so it asks before the commit and before the save. Turn down the commit and your files stay uncommitted, and the prompt names them. The clipboard copy does not work inside Codex's sandbox, so copy the line from the receipt.

### What the prompt contains

It opens by telling the next session to compare the folder, branch, `git status` and last commit with Where you are, and to ask before acting if any of them changed. Then the same sections, in the same order, every time. A section with nothing in it is left out.

1. Where you are: worktree, branch, last commit, dirty files and stashes, read from `git`, not from memory
2. What we're doing
3. Decided, do not reopen
4. Corrected, rewritten as rules
5. Next: the first task only, then one line naming the rest and the plan file that holds them
6. Files to read first
7. Skills to invoke

Only what the session checked is written as fact. A claim it never checked, such as "tests pass", is marked `(not checked)` or left out, so the next session doesn't start from a guess.

There is no list of what got done. Finished work only comes forward when the next step builds on it, so the next task starts small. Each thing is said once: when a file already holds a spec or a plan, the prompt names the file instead of copying it.

### The plan file

Keeping the prompt short never squeezes out a task. When more than one is left, `/fresh` writes every task still to do into a plan file, each with the detail it needs: the files, the exact wording you asked for, the decisions that apply only to it. The prompt names only the first task, so the next session starts on one thing and reads the rest when it gets there. Your next `/fresh` updates that same plan, marking what got done and adding anything new, so one plan carries the work across every restart. If your repo already has a plan file for the work, it updates that one instead, before the commit.

## If you lose the line

Every prompt `/fresh` saves stays in `~/.claude/fresh/`, and `/clear` does not touch it. If you cleared before copying the line, or copied something else over it, run `/fresh-recall`, or say "I lost my fresh prompt".

```
1. Login form · Today 2:50 PM · my-app
   Next: finish the error messages
2. Pricing page copy · Today 2:49 PM · my-site
   Next: rewrite the second section
3. Flaky checkout test · Yesterday 6:12 PM · my-app
   Next: run it 20 times
...
Reply with a number, a word to search for, or "more".
```

It lists the ten newest and always asks, because two sessions often save within a minute of each other and the newest prompt is not always the one you lost. Reply "more" for the ten before those, or a word from the one you want, such as `checkout`. You can also pass the word at the start: `/fresh-recall checkout`. Once you pick, it compares the prompt with git. If nothing moved, it starts on the next step. If the work moved on, it says what changed and asks first.

Claude Code gives you a second way back. The receipt has you type `/clear` with a short name for the work, such as `/clear login-form`, and that name stays on the conversation you left. `/resume` lists it under that name for as long as Claude Code keeps old conversations, 30 days by default.

In Codex, type `$fresh:fresh-recall`.

## When to reach for it

`/compact` is good. It summarizes the session into nine sections, including errors and fixes, what you told Claude to do differently, and every message you typed, and you can steer it: `/compact keep the decisions about the schema`. **If the session is going well and you just ran out of room, use `/compact`.** It keeps more, in one command.

`/fresh` is for the other cases, where keeping more is the problem:

- **Context is running low** and you want the next stretch to start small, not start as a long summary.
- **The context is polluted.** Dead ends, abandoned approaches, a direction you dropped. `/compact` faithfully carries those forward. `/fresh` leaves them behind.
- **The session went sideways** and you want to restart from what's true now, not from how you got here.

What it gives you that a summary inside the session doesn't:

- **Short on purpose.** Each thing said once, and only what the next step needs.
- **Facts from `git`, not memory.** Branch, dirty files, stashes, recent commits, and a warning if you're in a worktree.
- **You can read and edit it before it lands.** It's a file, not something that happens to the session.
- **It outlives the session.** The file stays, so you can paste the line tomorrow, or hand the file to another tool. The next session checks git against it first, and if the work has moved since, it tells you what changed and asks before acting.

One honest limit: the same session writes the prompt, so it carries the same assumptions `/compact` would. What changes is how much of the old conversation comes with it, not who wrote the summary. If the session got something wrong, correct it before you run `/fresh`, and the correction lands in the prompt as a rule.

## What it touches

- **Writes** one prompt per run in `~/.claude/fresh/`, named by date and time, with `chmod 600`. The folder itself is `chmod 700`, so other users on the computer can't list it. Each run gets its own name, so two sessions never overwrite each other's prompt. When more than one task is left, it also writes a plan file there, `<date-time>-plan.md`, or rewrites the plan the session was resumed from.
- **Edits** a plan file in your repo, only when one already holds the work, to mark what got done.
- **Copies** the one continue line to your clipboard, replacing what was there, with whichever of `pbcopy`, `wl-copy`, `xclip` or `clip.exe` you have. If none is there, the line is only printed.
- **Reads** your conversation and the git state of the folder you're in.
- **Commits** the files this session changed, staged by name, on your current branch, with a message that says if the work is partial. It never pushes, merges or switches branches, never stages a file that looks like a secret, and never skips a hook. If your repo's instructions say not to commit, it leaves the files and lists them in the prompt.
- **`/fresh-recall` only reads** until you pick a prompt: the saved prompts in `~/.claude/fresh/`, then the git state of the folder the picked one names. After that it is a normal session doing the work the prompt describes.
- **Nothing else.** No hook, no network calls. Nothing leaves your machine.

You type `/clear` and paste the line yourself. The new session may ask your permission to read the file, because it sits outside your project. The skill never sends keystrokes to your terminal and installs no hook, so nothing on disk can land in a conversation you didn't paste it into. Apart from the clipboard copy, which uses whichever clipboard tool your system has, it behaves the same in every terminal and on every OS. Your permission mode still applies. In a mode that asks, you approve the commit and the save. In plan mode, or in `dontAsk` mode without rules that allow them, Claude Code can block the commit or the save. If the prompt did not save, the skill prints the error and does not tell you to clear.

## It's working if

- The session's work is committed before the prompt is written: `git log` shows the commit, and the prompt names it under Where you are.
- The receipt prints one line naming a file in `~/.claude/fresh/`, the same line is on your clipboard, and that file holds the sections above.
- The prompt names your real branch, your real dirty files and any stashes, because it read them from `git`.
- With more than one task left, `## Next` holds one task and a line naming the rest, and the plan file it points to lists every one of them.
- In Claude Code, the receipt says `/clear` with a short name for the work. After you run it, `/resume` lists the old conversation under that name.
- After `/clear` and the paste, the new session reads the file and then starts on the next step on the list, not a question about where you left off.
- If the work moved on before you pasted (a new commit, another branch), the new session says what changed in one line and asks before it acts. It does not switch branches to match the prompt.
- `/fresh-recall` lists your ten newest saved prompts and does nothing else until you pick one.

## If something goes wrong

- **Pasted, and the context looks wrong.** Tell Claude what to fix. The prompt is the file the line names, if you want to read it.
- **Changed your mind before `/clear`.** Do nothing. Nothing reads the file but you.
- **You lost the line.** Run `/fresh-recall` and pick the prompt.
- **A secret ended up in the prompt.** Rotate it. The file is `chmod 600` and never left your machine, but treat it as exposed.

## References

I had the idea and built a version of it while I was at The New York Times: a skill that had Claude write a prompt to carry on from before every /clear. After I left and started this toolkit, I found Matt Pocock's /handoff and adopted its conventions: date the prompt and warn it may be stale, point to files instead of copying them, name the skills to use next, redact secrets, and take an optional focus. Fresh was called handoff until version 2.0.0. The commit step, the plan file that carries across restarts, the word cap and the paste line are Fresh's own. The three GitHub issues are requests to let a skill run /clear for you, which is why you still type it yourself.

- [Matt Pocock's /handoff](https://github.com/mattpocock/skills/tree/main/skills/productivity/handoff): Fresh does everything his skill asks for, except where it saves the file.
- [junwang-swe/claude-handoff-skill](https://github.com/junwang-swe/claude-handoff-skill): lists `git stash` work, which Fresh added in 2.6.0
- [dongshuyan/compass-skills](https://github.com/dongshuyan/compass-skills/tree/master/skills/session-handoff-prompt): labels each claim verified or unverified, the idea behind marking unchecked claims in 2.6.0
- [anthropics/claude-code#20267](https://github.com/anthropics/claude-code/issues/20267): request to let a skill trigger /clear, since closed as a duplicate, so you still type it
- [anthropics/claude-code#35150](https://github.com/anthropics/claude-code/issues/35150): request to let a skill trigger /clear, since closed as not planned
- [anthropics/claude-code#37307](https://github.com/anthropics/claude-code/issues/37307): request to let a skill trigger /clear, since closed as not planned
