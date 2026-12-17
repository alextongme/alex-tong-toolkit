# shell-shortcuts  —  v2.0.0

Short commands for the terminal you run Claude Code in.

```
c                 start claude
c -w fix-nav      start claude in a new git worktree called fix-nav
ports             show what is listening on TCP ports
killports 3000    kill whatever is listening on port 3000
killports         list your listening processes, ask, then kill them
caf               keep the Mac awake until Ctrl+C
clr               clear the screen
sz                reload ~/.zshrc
cheatsheet        print the shortcuts that are on
Ctrl+C Ctrl+C     clear the screen (zsh)
```

Full page: [alextong.me/toolkit/shell-shortcuts](https://alextong.me/toolkit/shell-shortcuts?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body)

## Install

1. **The plugin.** Inside Claude Code: `/plugin marketplace add alextongme/alex-tong-toolkit`, then `/plugin install shell-shortcuts@alex-tong-toolkit`. Start a new session once. A hook copies the script to `~/.claude/plugins/data/shell-shortcuts-alex-tong-toolkit/shortcuts.sh` at every session start, so plugin updates reach it.
2. **One line in your shell config.** A plugin can't edit your `~/.zshrc`, so add this yourself (works in `~/.bashrc` too), then open a new terminal:

```
[ -f ~/.claude/plugins/data/shell-shortcuts-alex-tong-toolkit/shortcuts.sh ] && . ~/.claude/plugins/data/shell-shortcuts-alex-tong-toolkit/shortcuts.sh
```

**Test it:** open a new terminal and run `cheatsheet`. It prints the shortcuts that are on.

**Only want some of them?** Put the names to leave out on the line before the source line. The double Ctrl+C is `ctrlc`:

```
SHORTCUTS_SKIP="clr ctrlc"
```

`c` is left off on its own if you already have a `c`. Or skip the plugin and copy the functions you want from [`shortcuts.sh`](./shortcuts.sh); it is plain shell.

**Want to start Claude in another project folder in one step?** That is [`cz`](../cz), a separate install because it needs zoxide.

**Update:** `claude plugin update shell-shortcuts@alex-tong-toolkit`, then restart Claude Code.

**Uninstall:** remove the line from your shell config, then uninstall the plugin.

## Credits

The shortcuts are mine: I built them up in my own `~/.zshrc` over time, around how I run Claude Code. Two public sources shaped them:

- [The zsh manual on functions](https://zsh.sourceforge.io/Doc/Release/Functions.html): its trap functions section is why the double Ctrl+C is a `TRAPINT`. The terminal turns Ctrl+C into an interrupt before a key binding can see it.

## Versions

- **2.0.0** (2026-12-17): removed `wt`, the worktree picker. I never used it, because Claude makes and switches worktrees for me. The plugin no longer needs fzf. If you used `wt`, copy `__shortcuts_wt` from version 1.0.0 of `shortcuts.sh` into your own config.
- **1.0.0** (2026-12-17): first release. Differs from my own copy in two ways: `killports` with no port asks before it kills, and the double Ctrl+C is a `TRAPINT`, since a key binding on Ctrl+C never runs.
