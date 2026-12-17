---
title: Shell shortcuts
kind: script
---

## What it does

It adds eight short commands, and one key trick, to the terminal you run Claude Code in:

```
c                 start claude
c -w fix-nav      start claude in a new git worktree called fix-nav
wt                pick a worktree of this repo and cd into it
wt nav            same, with the list cut down to the ones matching "nav"
ports             show what is listening on TCP ports
killports 3000    kill whatever is listening on port 3000
killports         list your listening processes, ask, then kill them
caf               keep the Mac awake until you press Ctrl+C
clr               clear the screen
sz                reload ~/.zshrc
cheatsheet        print the shortcuts that are on
Ctrl+C Ctrl+C     clear the screen (zsh)
```

Everything after `c` goes to `claude` as it is, so `c --resume` and `c "fix the nav bar"` work too. The worktree picker uses [fzf](https://github.com/junegunn/fzf) and lists the extra worktrees, not the main checkout.

`killports` with no port is the one that asks first. It shows every process of yours that is listening, and that list can include things you want to keep, such as Claude Code itself. It kills them only after you type `y`. In my own setup it killed without asking; the shared version asks, because it runs on machines I have never seen.

To jump to a project folder and start Claude there in one step, see [cz](../cz). It is a separate install because it needs zoxide.

## When to reach for it

Every day you work with Claude Code in a terminal. A few of these exist because of how Claude works:

- `c -w` gives each experiment its own git worktree, so two sessions never edit the same files.
- `wt` gets you back into one of those worktrees without typing its path.
- `ports` and `killports` free a port that a dev server is still holding, for example one a Claude session started and left running.
- `caf` keeps the Mac from going to sleep during a long run while you are away from it.

## Turn some off

All of them are on by default. To leave some out, list their names before the line that loads the file. The double Ctrl+C is called `ctrlc` here:

```
SHORTCUTS_SKIP="clr ctrlc"
```

`c` is also left off on its own if you already have a command, alias or function called `c` when the file loads, since one-letter names clash. `cheatsheet` lists only the shortcuts that are on and says when `c` was left off.

It is plain shell, so you can also skip the plugin and copy only the functions you want from [shortcuts.sh](./shortcuts.sh) into your own config.

## What it touches

- **Writes** one file: at every session start, a hook copies the script to `~/.claude/plugins/data/shell-shortcuts-alex-tong-toolkit/shortcuts.sh`. That folder survives plugin updates, which is how an update reaches your shell.
- **Changes** nothing in your shell config. You add the one line that loads it yourself. Loading it defines an alias for each shortcut that is on, pointing at a function named `__shortcuts_<name>`, which replaces any alias you had with that name. In zsh it also defines a `TRAPINT` function for the double Ctrl+C, unless you already have one.
- **Stops** processes, and only through `killports`: with a port, whatever is listening on that port; with no port, the listed processes after you type `y`. It uses `kill -9`, so they get no chance to save anything.
- **Runs** `claude`, `git`, `fzf`, `lsof` and `caffeinate` when you type the shortcut that uses each one.
- No network calls.

## Install

1. Inside Claude Code: `/plugin marketplace add alextongme/alex-tong-toolkit`, then `/plugin install shell-shortcuts@alex-tong-toolkit`. Start a new Claude Code session once so the hook copies the script.
2. Add this line to `~/.zshrc` (or `~/.bashrc`), then open a new terminal:

```
[ -f ~/.claude/plugins/data/shell-shortcuts-alex-tong-toolkit/shortcuts.sh ] && . ~/.claude/plugins/data/shell-shortcuts-alex-tong-toolkit/shortcuts.sh
```

3. For `wt`, install fzf. On a Mac: `brew install fzf`.

## It's working if

- `cheatsheet` prints the list of shortcuts that are on.
- `ports` prints a table of listening processes, or nothing when none are listening.
- `killports` with no port lists what it would kill and asks first, and answering `n` kills nothing.
- In zsh, pressing Ctrl+C twice within a second at the prompt clears the screen, and pressing it once still cancels the line as usual.

## References

The shortcuts are mine: I built them up in my own `~/.zshrc` over time, around how I run Claude Code. Two public sources shaped them:

- [fzf](https://github.com/junegunn/fzf): draws the worktree picker in `wt`.
- [The zsh manual on functions](https://zsh.sourceforge.io/Doc/Release/Functions.html): its trap functions section is why the double Ctrl+C is a `TRAPINT`. The terminal turns Ctrl+C into an interrupt before a key binding can see it.
