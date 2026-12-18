---
title: Shell shortcuts
kind: script
---

## What it does

It adds eight short commands, and one key trick, to the terminal you run Claude Code in:

```
c                 start claude
c -w fix-nav      start claude in a new git worktree called fix-nav
cz site           pick a project folder matching "site", start claude there
cz                pick from all your folders, start claude there
ports             show what is listening on TCP ports
killports 3000    kill whatever is listening on port 3000
killports         list your listening processes, ask, then kill them
caf               keep the Mac awake until you press Ctrl+C
clr               clear the screen
sz                reload ~/.zshrc
cheatsheet        print the shortcuts that are on
Ctrl+C Ctrl+C     clear the screen (zsh)
```

It is for Claude Code only, because `c` and `cz` start the `claude` command.

Everything after `c` goes to `claude` as it is, so `c --resume` and `c "fix the nav bar"` work too.

`cz` turns two steps into one. Instead of typing a long `cd` path and then `claude`, you type a few letters of the folder name, pick the folder from a short list, and press Enter. Finding the folder is done by [zoxide](https://github.com/ajeetdsouza/zoxide), which remembers every folder you visit and ranks them by how often and how recently you go there. The list always opens, even with one match, so you see where Claude is about to start. Words before the first option are the folder search; everything from the first option on goes to `claude`, and `--` marks the start of a first prompt:

```
cz site -w fix-nav             pick, then start Claude in a new git worktree called fix-nav
cz site -- "fix the nav bar"   pick, then start Claude with that as the first prompt
```

`killports` with no port is the one that asks first. It shows every process of yours that is listening, and that list can include things you want to keep, such as Claude Code itself. It kills them only after you type `y`. In my own setup it killed without asking; the shared version asks, because it runs on machines I have never seen.

## When to reach for it

Every day you work with Claude Code in a terminal. A few of these exist because of how Claude works:

- `cz` starts Claude in the right folder. Claude takes its `CLAUDE.md`, its skills and its project settings from the folder you start it in, so starting in the right one is what gets you the right context.
- `c -w` gives each experiment its own git worktree, so two sessions never edit the same files.
- `ports` and `killports` free a port that a dev server is still holding, for example one a Claude session started and left running.
- `caf` keeps the Mac from going to sleep during a long run while you are away from it.

## Turn some off

All of them are on by default. To leave some out, list their names before the line that loads the file. The double Ctrl+C is called `ctrlc` here:

```
SHORTCUTS_SKIP="clr ctrlc"
```

`c` and `cz` are also left off on their own if you already have a command, alias or function with that name when the file loads, since short names clash. Commitizen, for example, installs a `cz`. `cheatsheet` lists only the shortcuts that are on and says when `c` or `cz` was left off.

Two settings change `cz`, set on the line before the one that loads the file:

```
CZ_CMD=my-claude-wrapper
CZ_NAME=cx
```

`CZ_CMD` starts your own wrapper around `claude` instead. `CZ_NAME` loads `cz` under another name, so a `cz` you already have keeps working.

It is plain shell, so you can also skip the plugin and copy only the functions you want from [shortcuts.sh](./shortcuts.sh) into your own config.

## What it touches

- **Writes** one file: at every session start, a hook copies the script to `~/.claude/plugins/data/shell-shortcuts-alex-tong-toolkit/shortcuts.sh`. That folder survives plugin updates, which is how an update reaches your shell.
- **Changes** nothing in your shell config. You add the one line that loads it yourself. Loading it defines an alias for each shortcut that is on, pointing at a function named `__shortcuts_<name>`, which replaces any alias you had with that name. In zsh it also defines a `TRAPINT` function for the double Ctrl+C, unless you already have one.
- **Reads** zoxide's list of folders you have visited, through zoxide itself, when you type `cz`.
- **Stops** processes, and only through `killports`: with a port, whatever is listening on that port; with no port, the listed processes after you type `y`. It uses `kill -9`, so they get no chance to save anything.
- **Runs** `claude`, `zoxide`, `fzf`, `lsof` and `caffeinate` when you type the shortcut that uses each one. `cz` also changes your shell's folder to the one you picked.
- No network calls.

## Install

1. Inside Claude Code: `/plugin marketplace add alextongme/alex-tong-toolkit`, then `/plugin install shell-shortcuts@alex-tong-toolkit`. Start a new Claude Code session once so the hook copies the script.
2. Add this line to `~/.zshrc` (or `~/.bashrc`), then open a new terminal:

```
[ -f ~/.claude/plugins/data/shell-shortcuts-alex-tong-toolkit/shortcuts.sh ] && . ~/.claude/plugins/data/shell-shortcuts-alex-tong-toolkit/shortcuts.sh
```

3. For `cz` only, install zoxide and fzf, and turn zoxide on in your shell. On a Mac: `brew install zoxide fzf`, then add `eval "$(zoxide init zsh)"` to `~/.zshrc`. Other systems: [zoxide install guide](https://github.com/ajeetdsouza/zoxide#installation). zoxide only knows folders you have visited since you turned it on, so `cd` into your projects once.

Until version 2.1.0, `cz` was its own plugin. If you have it, replace its line in your shell config with the one above, keep any `CZ_CMD` or `CZ_NAME` line, and uninstall the old plugin. Until you remove the old line, the old `cz` keeps working and this one stays off.

## It's working if

- `cheatsheet` prints the list of shortcuts that are on.
- `cz` and part of a folder name you have visited opens a list of the folders that match, and Enter starts Claude in the one you picked. Pressing Esc starts nothing.
- `cz` prints `cz: needs zoxide` when zoxide is not turned on in your shell.
- `ports` prints a table of listening processes, or nothing when none are listening.
- `killports` with no port lists what it would kill and asks first, and answering `n` kills nothing.
- In zsh, pressing Ctrl+C twice within a second at the prompt clears the screen, and pressing it once still cancels the line as usual.

## References

The shortcuts are mine: I built them up in my own `~/.zshrc` over time, around how I run Claude Code. `cz` started when I noticed I only ever used zoxide's `zi` to jump somewhere and start Claude, so it does both in one command. These public sources shaped them:

- [The zsh manual on functions](https://zsh.sourceforge.io/Doc/Release/Functions.html): its trap functions section is why the double Ctrl+C is a `TRAPINT`. The terminal turns Ctrl+C into an interrupt before a key binding can see it.
- [zoxide](https://github.com/ajeetdsouza/zoxide): does all of the folder finding and ranking for `cz`. Its `--cmd` option, which renames its own command, is where the `CZ_NAME` idea came from.
- [fzf](https://github.com/junegunn/fzf): draws the `cz` picker.
