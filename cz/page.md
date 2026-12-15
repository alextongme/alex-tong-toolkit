---
title: cz
kind: script
---

## What it does

It turns two steps into one. Instead of typing a long `cd` path and then `claude`, you type a few letters of the folder name, pick the folder from a short list, and press Enter:

```
cz brain                       pick from the folders matching "brain", start Claude there
cz                             pick from all your folders, start Claude there
cz site -w fix-nav             pick, then start Claude in a new git worktree called fix-nav
cz site -- "fix the nav bar"   pick, then start Claude with that as the first prompt
```

Finding the folder is done by [zoxide](https://github.com/ajeetdsouza/zoxide). It remembers every folder you visit and ranks them by how often and how recently you go there, so the folder you want is usually at the top. The list always opens, even with one match, so you see where Claude is about to start. Words before the first option are the folder search; everything from the first option on goes to `claude`, and `--` marks the start of a first prompt.

## When to reach for it

Every time you start Claude Code. Claude takes its `CLAUDE.md`, its skills and its project settings from the folder you start it in. Start it in one repo and then point it at another, and it is still working by the first repo's rules. Starting in the right folder is what gets you the right context, and `cz` makes that the fast path.

If you already have your own wrapper around `claude`, set `CZ_CMD` to its name in your shell config and `cz` starts that instead:

```
export CZ_CMD=my-claude-wrapper
```

If you already use a command called `cz`, such as the one commitizen installs, give this one another name. Put `CZ_NAME` on the line before the one that loads it, and `cx` starts the picker while `cz` stays commitizen's:

```
CZ_NAME=cx
```

## What it touches

- **Writes** one file: at every session start, a hook copies the script to `~/.claude/plugins/data/cz-alex-tong-toolkit/cz.sh`. That folder survives plugin updates, which is how an update reaches your shell.
- **Changes** nothing in your shell config. You add the one line that loads it yourself (see Install below). Loading it defines one alias, `cz` (or your `CZ_NAME`), which replaces any alias you had with that name.
- **Reads** zoxide's list of folders you have visited, through zoxide itself.
- **Runs** `cd` into the folder you picked, then `claude` (or your `CZ_CMD`) with the rest of what you typed.
- No network calls.

## Install

1. Install zoxide and fzf, and turn zoxide on in your shell. On a Mac: `brew install zoxide fzf`, then add `eval "$(zoxide init zsh)"` to `~/.zshrc`. Other systems: [zoxide install guide](https://github.com/ajeetdsouza/zoxide#installation).
2. Inside Claude Code: `/plugin marketplace add alextongme/alex-tong-toolkit`, then `/plugin install cz@alex-tong-toolkit`. Start a new Claude Code session once so the hook copies the script.
3. Add this line to `~/.zshrc` (or `~/.bashrc`), then open a new terminal:

```
[ -f ~/.claude/plugins/data/cz-alex-tong-toolkit/cz.sh ] && . ~/.claude/plugins/data/cz-alex-tong-toolkit/cz.sh
```

zoxide only knows folders you have visited since you turned it on, so `cd` into your projects once and they become reachable with `cz`.

## It's working if

- `cz` with nothing after it opens a list of your folders, and picking one starts Claude there.
- `cz` and part of a folder name you have visited opens the same list, cut down to the folders that match, and Enter starts Claude in the one you picked.
- Pressing Esc in the list, or a name with no match, starts nothing.
- `cz` prints `cz: needs zoxide` when zoxide is not turned on in your shell.

## References

The idea is mine. I used zoxide's `zi` to jump between repos, and noticed I only ever jumped somewhere to start Claude, so `cz` does both in one command. It is a thin layer over two tools that do the hard parts:

- [zoxide](https://github.com/ajeetdsouza/zoxide): does all of the folder finding and ranking. Its `--cmd` option, which renames its own command, is where the `CZ_NAME` idea came from.
- [fzf](https://github.com/junegunn/fzf): draws the picker every time `cz` runs.
