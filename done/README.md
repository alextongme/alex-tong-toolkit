# Done

**Version 1.0.3** · a Claude Code skill · reads git state, changes nothing until you say yes · MIT

Answers "can I close this conversation?" It checks every folder the session touched for changes not committed, not pushed or not merged, and for anything still running, then gives a one-line verdict. If something is left, it offers one fix and waits for your yes.

**How it works, what it touches, and how to tell it's working:** [alextong.me/toolkit/done](https://alextong.me/toolkit/done?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body)

**Install:** inside Claude Code, run `/plugin marketplace add alextongme/alex-tong-toolkit`, then `/plugin install done@alex-tong-toolkit`. Update with `claude plugin update done@alex-tong-toolkit` in a terminal, or from `/plugin`. Questions or bugs: [open an issue](https://github.com/alextongme/alex-tong-toolkit/issues).

Everything it runs is in this folder, so you can read every line before you install it.

## Versions

- **1.0.3** (2026-12-13) — "Not pushed" now means no remote has the commit. It used to compare against the branch's upstream, so a branch merged into main and pushed that way (the usual worktree flow) read as never pushed, and closing was wrongly blocked. It also now catches commits left on a branch the session switched away from.
- **1.0.2** (2026-12-12) — Notes now start with 📝 so they stand out from the verdict. No longer mentions worktrees or branches another session owns.
- **1.0.1** (2026-12-11) — No longer reports screenshots and logs that tools write on their own, such as browser-test output.
- **1.0.0** (2026-12-10) — First release.
