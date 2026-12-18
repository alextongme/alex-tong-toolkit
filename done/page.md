---
title: Done
kind: skill
---

## What it does

It answers one question before you close a conversation: is anything lost or left half done?

```
"can I close this?"
  -> lists every folder this session changed
  -> asks git, not memory: not committed? not pushed? not merged? worktrees left?
  -> checks for anything still running and anything promised but not done
  -> one verdict line, then one line per problem
```

When everything is saved:

```
✅ Yes, close it. Everything from this session is committed, pushed and merged.
📝 Note: notes-app has no remote, so its commits stay on this computer by design.
```

Anything worth knowing that does not block closing gets its own line, marked 📝. Worktrees and branches that another session owns are left out.

When it is not:

```
❌ Not yet. 2 things would be left behind:
1. my-app: 3 files changed but not committed (app.ts, styles.css, README.md)
2. website: 1 commit not pushed, so it is only on this computer

Want me to commit and push both? (recommended)
```

Say yes and it does that fix, following the repo's own rules, then checks again. Say no and nothing changes.

In Claude Code, type `/done`. In Codex, type `$done`. In the ChatGPT desktop app, type `@` and pick it.

## When to reach for it

- At the end of any session where Claude changed files, before you close the window.
- After a long session or a compaction, when you no longer remember which repos were touched.
- When a session used worktrees or branches, which are the easiest work to leave behind.

You do not need the full command. Asking "can I close this?" or "is everything merged?" starts it.

## What it touches

- **Reads** your conversation, to list the folders this session changed.
- **Reads** git state in those folders: status, commits no remote has yet, commits not on the default branch, worktrees.
- **Calls GitHub** through your own `gh` login only when a branch looks unmerged and may have been merged by a pull request. Nothing else leaves your machine.
- **Writes nothing** until you say yes to the fix it offers. Then it commits, pushes or merges only what it named, in the repos it named.

## It's working if

- The first line is a verdict: yes or not yet.
- Each problem names the repo and the files, and says what the state means in plain words.
- It never commits or pushes before you say yes.
- It says nothing about worktrees or branches that another session owns.
- After a fix, it runs the check again and the verdict turns to yes.

## References

The idea is mine. I run six Claude Code sessions at once and lose track of which ones still have work in them, so /done tells me when a session is safe to clear. After the first version I read similar end-of-session checks to find what mine got wrong, and the 1.0.3 fix came from that:

- [git log](https://git-scm.com/docs/git-log): `--branches --not --remotes` is the manual's own way to list commits no remote has, and it is the "not pushed" check since 1.0.3
- [ikuwow/dotfiles wrap-up](https://github.com/ikuwow/dotfiles/blob/main/claude/skills/wrap-up/SKILL.md): a similar end-of-session skill that already ran that check
