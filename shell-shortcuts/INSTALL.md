# shell-shortcuts  —  v2.1.0

Short commands for the terminal you run Claude Code in. Claude Code only: `c` and `cz` start the `claude` command.

```
c                 start claude
c -w fix-nav      start claude in a new git worktree called fix-nav
cz site           pick a project folder matching "site", start claude there
cz                pick from all your folders, start claude there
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

3. **For `cz` only: zoxide and fzf.** On a Mac: `brew install zoxide fzf`, then add `eval "$(zoxide init zsh)"` to `~/.zshrc`. Other systems: [zoxide's install guide](https://github.com/ajeetdsouza/zoxide#installation). zoxide only knows folders you have visited since you turned it on, so `cd` into your projects once. The other shortcuts work without either.

**Test it:** open a new terminal and run `cheatsheet`. It prints the shortcuts that are on.

**Only want some of them?** Put the names to leave out on the line before the source line. The double Ctrl+C is `ctrlc`:

```
SHORTCUTS_SKIP="clr ctrlc"
```

`c` and `cz` are left off on their own if you already have a command with that name, such as commitizen's `cz`. Or skip the plugin and copy the functions you want from [`shortcuts.sh`](./shortcuts.sh); it is plain shell.

**`cz` settings**, also on the line before the source line:

- `CZ_CMD=my-wrapper` starts your own wrapper around `claude` instead.
- `CZ_NAME=cx` loads `cz` as `cx`, so commitizen's `cz` keeps working.

**Update:** `claude plugin update shell-shortcuts@alex-tong-toolkit`, then restart Claude Code.

**Uninstall:** remove the line from your shell config, then uninstall the plugin.

## Credits

The shortcuts are mine: I built them up in my own `~/.zshrc` over time, around how I run Claude Code. `cz` started when I noticed I only ever used zoxide's `zi` to jump somewhere and start Claude, so it does both in one command. These public sources shaped them:

- [The zsh manual on functions](https://zsh.sourceforge.io/Doc/Release/Functions.html): its trap functions section is why the double Ctrl+C is a `TRAPINT`. The terminal turns Ctrl+C into an interrupt before a key binding can see it.
- [zoxide](https://github.com/ajeetdsouza/zoxide): does all of the folder finding and ranking for `cz`. Its `--cmd` option, which renames its own command, is where the `CZ_NAME` idea came from.
- [fzf](https://github.com/junegunn/fzf): draws the `cz` picker.

## Versions

- **2.1.0** (2026-12-18): adds `cz`, which was its own plugin until now. It works the same, including `CZ_CMD` and `CZ_NAME`. If you had the `cz` plugin: replace its line in your shell config with the line above (keep any `CZ_CMD` or `CZ_NAME` line), open a new terminal, then run `claude plugin uninstall cz@alex-tong-toolkit`. Until you remove the old line, the old `cz` keeps working and this one stays off.
- **2.0.0** (2026-12-17): removed `wt`, the worktree picker. I never used it, because Claude makes and switches worktrees for me. The plugin no longer needs fzf. If you used `wt`, copy `__shortcuts_wt` from version 1.0.0 of `shortcuts.sh` into your own config.
- **1.0.0** (2026-12-17): first release. Differs from my own copy in two ways: `killports` with no port asks before it kills, and the double Ctrl+C is a `TRAPINT`, since a key binding on Ctrl+C never runs.
