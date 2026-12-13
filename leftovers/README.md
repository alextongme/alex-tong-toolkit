# Leftovers

**Version 0.1.1** · a Claude Code skill · reads git state, changes nothing · MIT

Finds work left behind in any git repo on this computer, whichever session left it: files not committed, commits no remote has, stashes, a rebase or merge never finished, and worktrees that are gone or already merged. Type `/leftovers`, or ask "did I leave anything behind?". `/done` checks the session you are in; this checks everything.

**Not listed yet.** This is a draft: it is not in the marketplace, so `/plugin install` cannot find it.

Everything it runs is in this folder, so you can read every line before you install it.

## Versions

- **0.1.1** (2026-12-13) — A repo's own git config can no longer make the sweep run a command. `core.fsmonitor` is off for every git call, status never writes the index or enters submodules, and a repo whose own config sets a filter driver is listed as not checked instead of being run through `git status`. 0.1.0 ran both kinds of command.
- **0.1.0** (2026-12-13) — First draft, unlisted.
