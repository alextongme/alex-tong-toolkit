# CLAUDE.md Audit

**Version 1.0.4** · a Claude Code skill · read-only · MIT

Reads every `CLAUDE.md` and `.claude/rules/*.md` file in a repo, scores each `CLAUDE.md` out of 11 and each rules file on a shorter scale, and names the exact lines to cut. It never rewrites your file.

From the video [Your auto-generated CLAUDE.md is worse than no file at all](https://youtu.be/YD4PVx3ygDQ).

**How it works, what it touches, and how to tell it's working:** [alextong.me/toolkit/claude-md-audit](https://alextong.me/toolkit/claude-md-audit?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body)

**Install:** inside Claude Code, run `/plugin marketplace add alextongme/alex-tong-toolkit`, then `/plugin install claude-md-audit@alex-tong-toolkit`. Update with `claude plugin update claude-md-audit@alex-tong-toolkit` in a terminal, or from `/plugin`. Questions or bugs: [open an issue](https://github.com/alextongme/alex-tong-toolkit/issues).

Everything it runs is in this folder, so you can read every line before you install it.

## Credits

It started at The New York Times, when I was asked to give a presentation on CLAUDE.md. I researched it with Claude across many sources, then kept only what I tested and what held up. The rubric, how it scores and what it refuses to do are my own, changed in every version since. These are the sources it was checked against:

- [Evaluating AGENTS.md, arXiv 2602.11988](https://arxiv.org/abs/2602.11988): the ETH Zurich study every rule was checked against in September 2026. Agents follow these files, and repository overviews do not help them
- [Claude Code's memory docs](https://code.claude.com/docs/en/memory): the 200-line target, the order the files load in, and that they are joined, never overridden

## Versions

- **1.0.4** (2026-12-09) — The section on rules files said a CLAUDE.md is right-sized at 10 to 150 lines; the main rule says 10 to 200. Both now say 200, and a test checks that they agree.
- **1.0.3** (2026-09-15) — Every rule checked against Anthropic's docs and the ETH Zurich study. Read-only is now enforced, not just described. Right-sized is 200 lines, matching Anthropic's target. The Duplicate no longer penalizes a block of build and test commands. Hierarchy mode no longer claims a more specific file wins a conflict; Claude Code concatenates every file and picks arbitrarily, so every contradiction is flagged. Model pin removed. Installs move to the marketplace.
- **1.0.2** (2026-09-09) — Pinned Claude Opus 5.
- **1.0.1** (2026-09-08) — Right-sized accepts files from 10 lines up.
- **1.0.0** (2026-09-08) — First release.
