# CLAUDE.md Audit

**Version 1.1.1** · two skills for Claude Code and Codex · read-only · MIT

Reads every `CLAUDE.md` and `.claude/rules/*.md` file in a repo, scores each `CLAUDE.md` out of 11 and each rules file on a shorter scale, and names the exact lines to cut. It never rewrites your file.

**For Codex:** a second skill in the same plugin, `agents-md-audit`, scores `AGENTS.md` and `AGENTS.override.md`, the files Codex reads, with the same rubric and the same report. It changes only what differs for those files: Codex has no imports, and it caps them by size in bytes (32 KiB by default), added up from the root of the repo down to the folder you start in. Start it with `$agents-md-audit` in Codex or `/agents-md-audit` in Claude Code. It reads the rubric from `claude-md-audit`, so there is one copy of it.

From the video [Your auto-generated CLAUDE.md is worse than no file at all](https://youtu.be/YD4PVx3ygDQ).

**How it works, what it touches, and how to tell it's working:** [alextong.me/toolkit/claude-md-audit](https://alextong.me/toolkit/claude-md-audit?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body)

**Install:** inside Claude Code, run `/plugin marketplace add alextongme/alex-tong-toolkit`, then `/plugin install claude-md-audit@alex-tong-toolkit`. Update with `claude plugin update claude-md-audit@alex-tong-toolkit` in a terminal, or from `/plugin`. In Codex or the ChatGPT desktop app, run `codex plugin marketplace add alextongme/alex-tong-toolkit` in a terminal, then `codex plugin add claude-md-audit@alex-tong-toolkit`, and start it with `$claude-md-audit` or `$agents-md-audit` (in the desktop app, type `@` and pick it). Update there with `codex plugin marketplace upgrade alex-tong-toolkit`, then the add command again. Questions or bugs: [open an issue](https://github.com/alextongme/alex-tong-toolkit/issues).

Everything it runs is in this folder, so you can read every line before you install it.

## Credits

It started at The New York Times, when I was asked to give a presentation on CLAUDE.md. The version in this toolkit was written fresh for it. I researched it with Claude across many sources, then kept only what I tested and what held up. The rubric, how it scores and what it refuses to do are my own, changed in every version since. The first three links are the sources it was checked against. The last two are similar tools:

- [Evaluating AGENTS.md, arXiv 2602.11988](https://arxiv.org/abs/2602.11988): the ETH Zurich study every rule was checked against in September 2026. Agents follow these files, and repository overviews do not help them
- [Claude Code's memory docs](https://code.claude.com/docs/en/memory): the 200-line target, the order the files load in, and that they are joined, never overridden
- [OpenAI's AGENTS.md docs](https://learn.chatgpt.com/docs/agent-configuration/agents-md): how Codex finds, joins and caps `AGENTS.md` files, which `agents-md-audit` scores against
- [Claude Code's /doctor prompt-audit](https://code.claude.com/docs/en/memory#audit-your-instruction-files): a similar built-in check. It looks for outdated and conflicting instructions and proposes edits, where this skill scores each file on a rubric and proposes no rewrites
- [Anthropic's claude-md-management plugin](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/claude-md-management): a similar tool. It grades each CLAUDE.md from A to F and edits the file once you approve, where this skill never writes to it

## Versions

- **1.1.1** (2026-12-19) — Claude Code now reads `AGENTS.md` as the project instructions when a project has no `CLAUDE.md` (2.1.277 or later), so the audit no longer tells a repo with only an `AGENTS.md` to add a starter CLAUDE.md, which would switch that file off. It points to `agents-md-audit` and the `@AGENTS.md` import. `agents-md-audit` carries the same warning. The line quoted from Anthropic's docs on contradictions is now exact: "if two instructions contradict each other".
- **1.1.0** (2026-12-18) — A second skill, `agents-md-audit`, scores `AGENTS.md` and `AGENTS.override.md` files, the ones Codex reads. It reads the rubric from `claude-md-audit`, so there is one copy, and changes only what differs: size is counted in bytes, added up from the repo's root down against Codex's cap (32 KiB by default), there are no imports, and The Settings Leak means `config.toml` content. `claude-md-audit` scores exactly as before; its description now points to the new skill for `AGENTS.md` files.
- **1.0.4** (2026-12-09) — The section on rules files said a CLAUDE.md is right-sized at 10 to 150 lines; the main rule says 10 to 200. Both now say 200, and a test checks that they agree.
- **1.0.3** (2026-09-15) — Every rule checked against Anthropic's docs and the ETH Zurich study. Read-only is now enforced, not just described. Right-sized is 200 lines, matching Anthropic's target. The Duplicate no longer penalizes a block of build and test commands. Hierarchy mode no longer claims a more specific file wins a conflict; Claude Code concatenates every file and picks arbitrarily, so every contradiction is flagged. Model pin removed. Installs move to the marketplace.
- **1.0.2** (2026-09-09) — Pinned Claude Opus 5.
- **1.0.1** (2026-09-08) — Right-sized accepts files from 10 lines up.
- **1.0.0** (2026-09-08) — First release.
