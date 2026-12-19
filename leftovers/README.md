# Leftovers

**Version 0.2.2** · a skill for Claude Code and Codex · reads git state, changes nothing · MIT

Finds work left behind in any git repo on this computer, whichever session left it: files not committed, commits no remote has, stashes, a rebase or merge never finished, and worktrees that are gone or already merged. Type `/leftovers`, or ask "did I leave anything behind?". `/done` checks the session you are in; this checks everything.

**How it works, what it touches, and how to tell it's working:** [alextong.me/toolkit/leftovers](https://alextong.me/toolkit/leftovers?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body)

**Install:** inside Claude Code, run `/plugin marketplace add alextongme/alex-tong-toolkit`, then `/plugin install leftovers@alex-tong-toolkit`. Update with `claude plugin update leftovers@alex-tong-toolkit` in a terminal, or from `/plugin`. In Codex or the ChatGPT desktop app, run `codex plugin marketplace add alextongme/alex-tong-toolkit` in a terminal, then `codex plugin add leftovers@alex-tong-toolkit`, and start it with `$leftovers` (in the desktop app, type `@` and pick it). Update there with `codex plugin marketplace upgrade alex-tong-toolkit`, then the add command again. Questions or bugs: [open an issue](https://github.com/alextongme/alex-tong-toolkit/issues).

Everything it runs is in this folder, so you can read every line before you install it.

## Credits

The idea came out of research for /done, not from me. /done checks only the session you are in, and a report on similar tools suggested a separate sweep of every repo, so I built it from there. It borrows from these:

- [multi-git-status](https://github.com/fboender/multi-git-status): checks many repos at once for unpushed, uncommitted and stashed work; the per-repo list here follows the same idea.
- [git-prompt.sh](https://github.com/git/git/blob/master/contrib/completion/git-prompt.sh): git's own list of the files that mark a rebase, merge or cherry-pick in progress.
- [git log](https://git-scm.com/docs/git-log): `--branches --not --remotes` is the manual's own way to list what you have that no remote has.

## Versions

- **0.2.2** (2026-12-19) — Closes one more way a repo's own git config could run a program during the sweep: a repo that sets `log.showSignature` and its own `gpg.program` had that program run when the sweep listed its commits. Every git call now switches signature checking off.
- **0.2.1** (2026-12-18) — Works in Codex's read-only mode. It used to need a temp file there, so it checked nothing and reported 0 repos as if all were well. It now finds past Codex sessions from Codex's own session index (`~/.codex/state_<n>.sqlite`), reading only the folder column, read-only, with the `sqlite3` every Mac has, plus the first line of each recent session file. That covers compressed and archived sessions without `zstd`. Without `sqlite3` it reads the session files as 0.2.0 did.
- **0.2.0** (2026-12-18) — Also finds the folders past Codex sessions ran in: from each session file in `~/.codex/sessions/` it reads one field, the folder in the first line, and nothing else. Codex compresses older session files, and those are read only when `zstd` is installed; without it, the summary says how many were not read. The plugin copies Codex manages are skipped like Claude Code's, and the skill says where its script is when `${CLAUDE_PLUGIN_ROOT}` is empty, as it is in Codex.
- **0.1.1** (2026-12-13) — A repo's own git config can no longer make the sweep run a command. `core.fsmonitor` is off for every git call, status never writes the index or enters submodules, and a repo whose own config sets a filter driver is listed as not checked instead of being run through `git status`. 0.1.0 ran both kinds of command.
- **0.1.0** (2026-12-13) — First draft, unlisted.
