---
title: CLAUDE.md Audit
kind: skill
video: https://youtu.be/YD4PVx3ygDQ
video_title: Your auto-generated CLAUDE.md is worse than no file at all
---

## What it does

It reads every `CLAUDE.md` and `.claude/rules/*.md` file in a repo, scores each `CLAUDE.md` out of 11 and each rules file on a shorter scale, and names the exact lines to cut. It never rewrites your file. It tells you what's carrying its weight and what isn't, and you decide.

**Want a quick read first, with nothing to install?** Paste your file into the [free CLAUDE.md checker](https://alextong.me/claude-md/check). It runs this skill's checklist in your browser, without a model, and the file is never uploaded. Some checks need judgment, so the checker says which results it can't judge. The skill below reads every line with that judgment.

Open Claude Code or Codex inside the repo you want to check, then type one of these:

- **`/claude-md-audit`** finds every in-scope file and scores each one. It ends with a summary if there's more than one file.
- **`/claude-md-audit CLAUDE.md`** scores one file. Pass any path.
- **`/claude-md-audit hierarchy`** skips the scorecards and looks at your whole stack instead: managed, user, workspace, repo, rules and local. It finds rules duplicated across levels, contradictions between levels, and topics no file covers.
- **`/agents-md-audit`** scores your `AGENTS.md` files instead, the ones Codex reads. More on it below.

In Codex, type `$` in place of `/`. In the ChatGPT desktop app, type `@` and pick it.

Plain language works too. "Audit my CLAUDE.md" or "why is Claude ignoring my instructions?" triggers it.

Run it on Opus or better. The rubric is a judgment call at every line, and a smaller model applies it less carefully. The skill uses whatever model your session has, so it never switches models on you.

## When to reach for it

- Claude keeps ignoring a rule that's written down in your CLAUDE.md.
- You generated the file with `/init` and never really edited it.
- The file has grown past a couple hundred lines and you're not sure what's still earning its place.
- You have instruction files at several levels, like your user file, a workspace file and the repo's own, and you want to know where they repeat or contradict each other. That's the `hierarchy` mode.
- You use Codex too, and want the same check on your `AGENTS.md`. That is `agents-md-audit`.

If you don't have a CLAUDE.md yet, there's nothing to score. Check for an `AGENTS.md` first. When a project has one and no `CLAUDE.md`, Claude Code (2.1.277 or later) reads the `AGENTS.md` as its project instructions, and adding a `CLAUDE.md` makes it stop, unless the new file imports it with an `@AGENTS.md` line. In that case run `agents-md-audit` on the file you have. With neither file, write a short CLAUDE.md first, then audit it after a few real sessions.

## What comes back

A real run against the fifteen-line file from the video:

```
### CLAUDE.md

**Score: 11 / 11** (Signal: +8/8 | Noise: -0 | Structure: +3/3)

#### Signal
- [x] S1 System names (+2): "Dispatch ingests wire headlines... Relay renders those records" (lines 3-4)
- [x] S2 Non-obvious defaults (+2): "`npm run check` exits 1 on the checked-in sample on purpose" (line 6)
- [x] S3 Gotchas (+2): four gotchas, each naming a mechanism and a consequence (lines 8-11)
- [x] S4 Behavioral guardrails (+1): "stop and say so before writing any code" (line 13)
- [x] S5 Decision framework (+1): "reversibility, testability, readability, consistency" (line 15)

#### Noise Detected
None detected.

#### Structure
- [x] T1 Includes the "why": every rule has its because-clause
- [x] T2 No hierarchy duplication: zero overlap with the user and workspace files
- [x] T3 Right-sized: 15 lines, no @ imports

#### Top 3 Recommendations
...
```

Every finding carries a line number or a quote. Every stale-path flag is checked against the repo before it's reported. Recommendations are one sentence each, because a rewrite in someone else's voice is the thing that doesn't get kept.

### What it scores

**Signal, up to +8.** The five things a file should carry because Claude can't get them from the code: system codenames mapped to what they are, non-obvious defaults, gotchas that name a real failure mode, behavioral guardrails, and a priority order for tiebreaks.

**Noise, down to -9.** Seven anti-patterns: The Novel (over 300 lines, imports included), The Duplicate (directory layouts, dependency lists and architecture overviews Claude can work out from the code), The Wishlist ("write clean code"), The Stale Doc (paths and tools that no longer exist), The Settings Leak (settings.json content pasted as prose), The Railroader (step-by-step scripts that belong in a skill) and The Template Dump (unedited `/init` output).

**Structure, up to +3.** Does each rule carry its reason, does the file avoid repeating what a parent file already says, and is it inside Anthropic's target of 200 lines.

### How to read the score

- **9 to 11:** strong. Well maintained, high signal.
- **5 to 8:** functional. Covers the basics, with clear gaps or some noise.
- **0 to 4:** needs work. Missing key signals or carrying real noise.
- **Below 0:** the noise outweighs everything the file adds.

In my testing, most files landed between 3 and 7 on a first run, and the fastest jump was almost always deletion. A score can move a point between runs. The rubric is applied by a model, not a linter, so treat the findings as the product and the number as the summary.

### What to do with it

1. Cut what it names under Noise. Those lines cost context on every session and buy nothing.
2. Move any procedure it flags as a Railroader instead of deleting it. A step-by-step safety protocol belongs in a skill or a path-scoped rule, where it loads only when it's needed.
3. Add the highest-value missing signal, in your own words. One line is usually enough.
4. Run it again after a real session or two, not right away. The test of a CLAUDE.md is whether Claude's behavior changed.

## The AGENTS.md audit

Codex reads `AGENTS.md`, not `CLAUDE.md`, so the plugin carries a second skill for it. Claude Code reads `AGENTS.md` too, but only in a project with no `CLAUDE.md` or `CLAUDE.local.md` (2.1.277 or later), and it skips `AGENTS.override.md`. `agents-md-audit` scores every `AGENTS.md` and `AGENTS.override.md` in the repo with the same rubric and the same report. It reads that rubric from `claude-md-audit`, so the two never drift apart, and changes only what is different about how Codex loads these files:

- **Size is counted in bytes, added up.** Codex joins one file per folder, from the root of the repo down to the folder you start it in, and stops adding files once the total reaches a cap: 32 KiB by default, or `project_doc_max_bytes` in your `config.toml`. The Novel fires when a chain of files reaches the cap, because the deepest and most specific guidance is the part that gets lost.
- **No imports.** Codex has no `@path` imports and no folder of rule files, so each file is counted on its own text.
- **An override hides its neighbor.** When `AGENTS.override.md` sits beside an `AGENTS.md`, Codex reads only the override. The audit still scores both and says which one Codex skips.
- **The Settings Leak means `config.toml`.** Sandbox, approval or MCP server settings pasted into the file as text.
- **`hierarchy` works too.** It reads your global file in `~/.codex/` and one file per folder from the root down, and shows the running byte total against the cap.

## What it touches

It reads. It doesn't write.

- **Reads:** every `CLAUDE.md`, `CLAUDE.local.md` and `.claude/rules/` file in the repo, and any file one of them pulls in with an `@path` import. It also reads the files above the repo that Claude Code loads: your user file at `~/.claude/CLAUDE.md`, your user rules in `~/.claude/rules/`, any `CLAUDE.md` in a parent folder, and a managed policy file if your company deployed one.
- **Reads, to check your file against the code:** eight project files, when they exist: `package.json`, `go.mod`, `Cargo.toml`, `Makefile`, `README.md`, `.drone.yml`, `Dockerfile` and `tsconfig.json`. Before it calls a path or a package stale, it also searches the repo for that name. With no instruction file to score, it looks for an `AGENTS.md`.
- **Reads, for `agents-md-audit`:** every `AGENTS.md` and `AGENTS.override.md` in the repo, any file named in `project_doc_fallback_filenames`, your global file in `~/.codex/`, any `AGENTS.md` in a parent folder, the same eight project files, and the rubric in the `claude-md-audit` skill's own `SKILL.md`. It also reads three settings from Codex's `config.toml`, yours in `~/.codex/` and the repo's in `.codex/`: `project_doc_max_bytes`, `project_doc_fallback_filenames` and `project_root_markers`. It finds those by searching for their names and never opens the whole `config.toml`, which can hold tokens.
- **Writes:** nothing. The skill removes `Edit`, `Write`, `MultiEdit`, `NotebookEdit` and `Bash` from Claude's tools while it runs, through `disallowed-tools` in its frontmatter. If you ask Claude to make the cuts in your next message, that's a normal turn with your normal permissions. Codex does not read that part of a skill, so in Codex the skill tells the model in plain words to change nothing, and Codex's own sandbox and approval prompts still apply.
- **Network:** none.

It improves how reliably Claude follows your conventions. A controlled study on context files (ETH Zurich, 2026) found that agents follow the instructions in them, that repository overviews don't help, and that context files raised cost by over 20%. This skill scores for the first kind of content and flags the second. It doesn't, by itself, make Claude better at your codebase.

## It's working if

- Every finding points at a line number or a quote from your file. A finding that doesn't is worth pushing back on.
- The score goes up mostly because you deleted lines, not because you added them.
- The rule Claude kept ignoring gets followed in the next real session or two after you make the cuts.
- For `AGENTS.md`, every size finding names the byte total and the cap it was measured against.

## If something looks off

- **It says "T2 skipped."** That's expected when it can't read your user or workspace `CLAUDE.md`. The hierarchy-duplication check needs them, and it drops that point rather than guessing.
- **It scored my file lower than I expected.** It scores conservatively on purpose. A heading that says `## Systems` with no actual codename mappings earns nothing, because over-scoring rewards padding, and padding is what makes these files worse over time.
- **A byte count starts with `~`.** In Claude Code the skill runs without a shell, so it estimates bytes from the text. Run it in Codex, or run `wc -c` on the files, for the exact number.
- **A score you disagree with.** [Open an issue](https://github.com/alextongme/alex-tong-toolkit/issues) with the file and the finding, and I will look at it.

## References

It started at The New York Times, when I was asked to give a presentation on CLAUDE.md. The version in this toolkit was written fresh for it. I researched it with Claude across many sources, then kept only what I tested and what held up. The rubric, how it scores and what it refuses to do are my own, changed in every version since. The first three links are the sources it was checked against. The last two are similar tools:

- [Evaluating AGENTS.md, arXiv 2602.11988](https://arxiv.org/abs/2602.11988): the ETH Zurich study every rule was checked against in September 2026. Agents follow these files, and repository overviews do not help them
- [Claude Code's memory docs](https://code.claude.com/docs/en/memory): the 200-line target, the order the files load in, and that they are joined, never overridden
- [OpenAI's AGENTS.md docs](https://learn.chatgpt.com/docs/agent-configuration/agents-md): how Codex finds, joins and caps `AGENTS.md` files, which `agents-md-audit` scores against
- [Claude Code's /doctor prompt-audit](https://code.claude.com/docs/en/memory#audit-your-instruction-files): a similar built-in check. It looks for outdated and conflicting instructions and proposes edits, where this skill scores each file on a rubric and proposes no rewrites
- [Anthropic's claude-md-management plugin](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/claude-md-management): a similar tool. It grades each CLAUDE.md from A to F and edits the file once you approve, where this skill never writes to it
