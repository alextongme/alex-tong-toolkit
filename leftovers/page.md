---
title: Leftovers
kind: skill
---

## What it does

It answers one question: is there work anywhere on this computer that exists only here, or that was left half done? It checks every repo Claude Code or Codex has worked in, and every worktree of each one, for five kinds of work that can be lost:

- files changed and never committed
- commits that no remote has
- stashes never brought back
- a rebase, merge or cherry-pick that was started and never finished
- commits made on no branch

It also names the clutter: worktrees whose work is already merged, and worktrees whose folder is gone. Then it asks which item you want to look at first, with a recommendation, and shows what is in it.

```
🧺 3 repos have work that exists only on this computer.
1. my-app (worktree fix-nav): 3 files changed but not committed, last changed 2 hours ago
2. website: 4 commits on branch redesign that no remote has, newest 3 days ago
3. notes: a rebase was started and never finished
📝 Note: 2 worktrees are merged and can be removed.

Want me to open 1 (my-app, fix-nav) and show what's in it? (recommended)
```

In Claude Code, type `/leftovers`. In Codex, type `$leftovers`. In the ChatGPT desktop app, type `@` and pick it.

## When to reach for it

When you run several Claude Code or Codex sessions at once, or close them quickly. Each session can leave a worktree, a branch or a stash behind, and the next session does not know about it. `/done` checks the session you are in before you close it. This checks all of them, whichever session left the work.

Also before you wipe, replace or hand back a computer.

## What it touches

- **Reads** the folder each past Claude Code session started in, from the first lines of the sessions saved in `~/.claude/projects/`. Nothing else from your conversations.
- **Reads** the folder each past Codex session started in, from the folder column of Codex's own session index (`~/.codex/state_<n>.sqlite`, opened read-only with `sqlite3`, which every Mac has), and from the first line of each recent session file in `~/.codex/sessions/` and `~/.codex/archived_sessions/`. It reads only that one field, and nothing else from your conversations. Without `sqlite3` it reads the first line of every session file instead; Codex compresses older ones, so those also need `zstd`, and the summary says how many it could not read.
- **Reads** git state in the repos it finds there, in the repos inside those folders, and in the repos next to each one: status, branches, stashes and worktrees. It skips temp folders, the trash, `~/Library`, `~/Pictures` and the plugin copies Claude Code and Codex manage.
- **Writes** nothing, and never runs `git fetch`.
- **Closes** the three known ways a repo's own git config can make git run a program. A repo's config can tell git to run one on every status (`core.fsmonitor`), on its files (a filter driver), or when it lists commits (`log.showSignature` with its own `gpg.program`), and a folder unpacked from an archive can carry that config. The sweep switches the first and the third off for every git call, and does not run `git status` at all in a repo whose own config sets a filter. It lists that repo as not checked.
- **Shows** file names and line counts, never what changed inside a file, unless you ask for one.
- No network calls.

## It's working if

- The first line is a verdict, and every item names a repo, what is left in it, and how old it is.
- Work you know you left somewhere shows up, including work in a worktree another session made.
- A repo you pushed and merged does not show up.
- It asks which item to open before it shows any detail, and it never commits, pushes or deletes anything.

## References

The idea came out of research for /done, not from me. /done checks only the session you are in, and a report on similar tools suggested a separate sweep of every repo, so I built it from there. It borrows from these:

- [multi-git-status](https://github.com/fboender/multi-git-status): checks many repos at once for unpushed, uncommitted and stashed work; the per-repo list here follows the same idea.
- [git-prompt.sh](https://github.com/git/git/blob/master/contrib/completion/git-prompt.sh): git's own list of the files that mark a rebase, merge or cherry-pick in progress.
- [git log](https://git-scm.com/docs/git-log): `--branches --not --remotes` is the manual's own way to list what you have that no remote has.
