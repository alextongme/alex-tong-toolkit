# Done

**Version 1.0.6** · a skill for Claude Code and Codex · reads git state, changes nothing until you say yes · MIT

Answers "can I close this conversation?" It checks every folder the session touched for changes not committed, not pushed or not merged, and for anything still running, then gives a one-line verdict. If something is left, it offers one fix and waits for your yes.

**How it works, what it touches, and how to tell it's working:** [alextong.me/toolkit/done](https://alextong.me/toolkit/done?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body)

**Install:** inside Claude Code, run `/plugin marketplace add alextongme/alex-tong-toolkit`, then `/plugin install done@alex-tong-toolkit`. Update with `claude plugin update done@alex-tong-toolkit` in a terminal, or from `/plugin`. In Codex or the ChatGPT desktop app, run `codex plugin marketplace add alextongme/alex-tong-toolkit` in a terminal, then `codex plugin add done@alex-tong-toolkit`, and start it with `$done` (in the desktop app, type `@` and pick it). Update there with `codex plugin marketplace upgrade alex-tong-toolkit`, then the add command again. Questions or bugs: [open an issue](https://github.com/alextongme/alex-tong-toolkit/issues).

Everything it runs is in this folder, so you can read every line before you install it.

## Credits

The idea is mine. I run six Claude Code sessions at once and lose track of which ones still have work in them, so /done tells me when a session is safe to clear. After the first version I read similar end-of-session checks to find what mine got wrong, and the 1.0.3 fix came from that:

- [git log](https://git-scm.com/docs/git-log): `--branches --not --remotes` is the manual's own way to list commits no remote has, and it is the "not pushed" check since 1.0.3
- [ikuwow/dotfiles wrap-up](https://github.com/ikuwow/dotfiles/blob/main/claude/skills/wrap-up/SKILL.md): a similar end-of-session skill that already ran that check

## Versions

- **1.0.6** (2026-12-19) — A repo whose main branch is `master` no longer gets a wrong "yes, close it". When the repo had never recorded its default branch, which is normal for one started on this computer and pushed later, the check only looked for `origin/main`, found nothing, and skipped the "not merged yet" check. It now looks for `origin/master` too.
- **1.0.5** (2026-12-18) — For Codex: when it commits a fix it now follows the repo's AGENTS.md as well as its CLAUDE.md, and it no longer notes files in Codex's own folder (`~/.codex/`), which sits outside git on purpose, like Claude Code's memory folder.
- **1.0.4** (2026-12-15) — No more note about Claude Code's memory folder. It sits outside git on purpose, so a line saying its files are "on disk, not in git" told you nothing.
- **1.0.3** (2026-12-13) — "Not pushed" now means no remote has the commit. It used to compare against the branch's upstream, so a branch merged into main and pushed that way (the usual worktree flow) read as never pushed, and closing was wrongly blocked. It also now catches commits left on a branch the session switched away from.
- **1.0.2** (2026-12-12) — Notes now start with 📝 so they stand out from the verdict. No longer mentions worktrees or branches another session owns.
- **1.0.1** (2026-12-11) — No longer reports screenshots and logs that tools write on their own, such as browser-test output.
- **1.0.0** (2026-12-10) — First release.
