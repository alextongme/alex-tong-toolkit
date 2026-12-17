# cz  —  v1.2.0

One command to pick a project folder and start Claude Code there.

```
cz brain                  pick from the folders matching "brain", start Claude there
cz                        pick from all your folders, start Claude there
cz site -w fix-nav        everything from the first option on goes to claude (here: a new worktree)
cz site -- "fix the nav"  put -- before a first prompt for claude
```

Full page: [alextong.me/toolkit/cz](https://alextong.me/toolkit/cz?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body)

## Install

1. **zoxide and fzf.** On a Mac: `brew install zoxide fzf`, then add `eval "$(zoxide init zsh)"` to `~/.zshrc`. Other systems: [zoxide's install guide](https://github.com/ajeetdsouza/zoxide#installation).
2. **The plugin.** Inside Claude Code: `/plugin marketplace add alextongme/alex-tong-toolkit`, then `/plugin install cz@alex-tong-toolkit`. Start a new session once. A hook copies the script to `~/.claude/plugins/data/cz-alex-tong-toolkit/cz.sh` at every session start, so plugin updates reach it.
3. **One line in your shell config.** A plugin can't edit your `~/.zshrc`, so add this yourself (works in `~/.bashrc` too), then open a new terminal:

```
[ -f ~/.claude/plugins/data/cz-alex-tong-toolkit/cz.sh ] && . ~/.claude/plugins/data/cz-alex-tong-toolkit/cz.sh
```

**Test it:** `cd` into a project once so zoxide knows it, open a new terminal, and run `cz` plus a few letters of that folder's name. Claude should start in that folder.

**Already have a wrapper around `claude`?** Add `export CZ_CMD=<your function>` to your shell config and `cz` starts that instead.

**Already have a `cz`, such as commitizen's?** Put `CZ_NAME=cx` (or any name) on the line before the source line, and the picker loads as `cx` while your `cz` keeps working.

**Update:** `claude plugin update cz@alex-tong-toolkit`, then restart Claude Code.

**Uninstall:** remove the line from your shell config, then uninstall the plugin.

## Credits

The idea is mine. I used zoxide's `zi` to jump between repos, and noticed I only ever jumped somewhere to start Claude, so `cz` does both in one command. It is a thin layer over two tools that do the hard parts:

- [zoxide](https://github.com/ajeetdsouza/zoxide): does all of the folder finding and ranking. Its `--cmd` option, which renames its own command, is where the `CZ_NAME` idea came from.
- [fzf](https://github.com/junegunn/fzf): draws the picker every time `cz` runs.

## Versions

- **1.2.0** (2026-12-13): `CZ_NAME` loads it under another name, for anyone with commitizen's `cz`, which this used to hide at the prompt. An existing `cz` alias no longer stops it loading (zsh printed a parse error in every new terminal). Works under `set -u`.
- **1.1.0** (2026-12-10): `cz <name>` opens the picker filtered to `<name>` instead of jumping to the top match. Use `--` before a first prompt.
- **1.0.0** (2026-12-10): first release.
