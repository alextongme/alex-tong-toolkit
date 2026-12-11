# cz  —  v1.0.0

One command to jump to a project folder and start Claude Code there.

```
cz brain             jump to the folder that best matches "brain", start Claude there
cz                   pick a folder from a fuzzy list, start Claude there
cz site -w fix-nav   anything after the name goes to claude (here: a new worktree)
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

**Update:** `claude plugin update cz@alex-tong-toolkit`, then restart Claude Code.

**Uninstall:** remove the line from your shell config, then uninstall the plugin.

## Versions

- **1.0.0** (2026-12-10): first release.
