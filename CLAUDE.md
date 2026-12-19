# alex-tong-toolkit — CLAUDE.md

Public GitHub home for Alex Tong's Claude Code skills and tools, some of them featured in his YouTube videos. One folder per tool. Read the hard rules first, every time; everything after them is convention.

---

## 🚫 HARD RULES — nothing that violates these ever gets committed

This repo is **public**. Anything that reaches git history is effectively permanent: a `git reset` does not scrub GitHub's caches or forks. Prevention is the only real defense, and `scripts/scan-safety.js` enforces the machine-checkable subset.

1. **No secrets, credentials, or personal identifiers.** No API keys or tokens of any format, no files whose *name* implies a credential (`.env*`, `*.pem`, `*.key`, `id_rsa*`, `credentials.json`), no hard-coded home paths (`/Users/<name>`, `/home/<name>`; use `$HOME` or `~`), no personal emails or machine hostnames. If a secret ever lands, rotate it first and worry about history second.
2. **Nothing confidential, from anywhere.** No internal tool, service, repo, ticket, channel, or colleague names, and no internal metrics, from any organisation. Work done for someone else lives in its own private repo and is never named here. **Confidential provenance never carries over; public credit does.** If an approach came from a *public* source — an open-source skill, a repo, a post — name it. If it came from anywhere non-public and cannot be described without gesturing at where it came from, leave it out and ask Alex. The enforcement list is deliberately **not** in this repo; it lives in the gitignored `.safety-scan-local.txt`, and those patterns never move into `scan-safety.js`.
   **Clients and prospects are the case this rule is broken in most** *(2026-09-24: a plugin fix found while auditing a prospect's site went out with the prospect's domain in a code comment, its exact sitemap size in the README, and "found running a free report on <domain>" in four commit messages, which then had to be rewritten out of `main`)*. None of these ever names or identifies a client or prospect: **code, comments, READMEs, test fixtures, branch names, or commit messages, merges included.** That covers a company or person name, a domain, and any detail that singles their site out (an exact page count, a distinctive section name). Describe the finding generically: *"on a large sectioned site"*, *"a 28-page site"*. The fix is public; where it came from is not.
3. **Nothing here phones home.** A skill or script runs on other people's machines. No telemetry, no uploads, no analytics, no crash reports — nothing reaches anything Alex controls, ever. **Network calls are allowed only to two places: the user's own site, and third-party APIs the user configured with their own credentials.** **One more is allowed** (Alex, 2026-12-10, for `ui-ideas`): public web pages a skill only reads, sending them nothing about the user's project. Every such call is named in the package's `README.md` before it ships, the user's credentials stay in their keychain and are never printed, and a package that cannot list its outbound hosts does not ship. Local files it writes are `chmod 600`. Hooks never block Claude Code on failure.
4. **Nothing here does dangerous file-system operations on a user's machine.** No `rm -rf`, no `sudo`, no writes outside `~/.claude/` or the current working directory. This binds the shipped skill or script, not your work in this repo. Any exception needs Alex's call. **One stands** (Alex, 2026-12-19): `seo-audit` writes its config and snapshots to `~/seo-audits/<host>/` when it is not run inside a project, because a site with no code needs somewhere to keep its baseline. (An earlier one, `session-topics` writing its LaunchAgent plist, went with the package when Alex took it off `main` on 2026-12-12: *"its not as useful as i thought"*. It is in git history if he brings it back.)
5. **No content that targets or embarrasses a named real person.**

**Enforcement.** Opt in locally with `git config core.hooksPath .githooks`, which runs the scanner on staged files before every commit (`pre-commit`) and on every commit message, merge commits included (`commit-msg`). `git commit-tree` skips hooks, so scan its message file by hand. The scanner reads `.safety-scan-local.txt` from the working directory or, inside a worktree, from the main checkout; if it finds neither it says so, and client names are not being checked. The `Safety scan` GitHub workflow runs it on every push and pull request, without the local file, so CI never checks client names; the local hooks are the only guard for those. On a fresh machine, recreate `.safety-scan-local.txt` (one literal per line, `#` comments) before committing anything.

---

## What this repo is

- **The source of truth, and a plugin marketplace.** (Decided 2026-09-15; it was a mirror of `skool-artifacts` before that.) Every skill, script, and `VERSION` is edited here. `.claude-plugin/marketplace.json` at the root lists each plugin; each plugin folder carries `.claude-plugin/plugin.json`. Users install with `/plugin marketplace add alextongme/alex-tong-toolkit` and get updates with `claude plugin update <plugin>@alex-tong-toolkit` (a terminal command; there is no in-session `/plugin update`). `~/Documents/webdev/alex-tong/skool-artifacts` is retired for skills; do not sync from it.
- **Two plugin lists, one marketplace name** (2026-12-18, the `codex-compat` work). Claude Code reads `.claude-plugin/marketplace.json`: every plugin. Codex and the ChatGPT desktop app read `.agents/plugins/marketplace.json` in its place when it exists, so it names only the plugins that work there, and a Codex user is never offered a Claude-only tool. Both point at the same folders and share the name `alex-tong-toolkit`. Codex users install with `codex plugin marketplace add alextongme/alex-tong-toolkit`, then `codex plugin add <plugin>@alex-tong-toolkit`, and start a skill with `$<skill>` (`@` in the ChatGPT desktop app). An installed plugin stays on its cached version until `codex plugin add` runs again (tested 2026-12-18). ChatGPT on the web and phones is untested: these plugins were run in the Codex CLI and the ChatGPT desktop app only. Whether the web and phone apps take plugins from anywhere but OpenAI's public directory was not confirmed (2026-12-19), and a submission there is Alex's call.
- **Alex decides when a package is listed** (since 2026-12-10, when no more videos were planned: *"there are no more videos coming for the meantime"*; `seo-audit` was listed that day without one). Listing means a marketplace entry plus a root README row. *(Was: only video-shipped packages are installable, listed the day the video went live.)* Until then it lives on a branch here, unmerged — or, when Alex says so, on `main` unlisted (`what` until 2026-12-12; `session-topics` sat there with its installer locked behind `--preview` until it was removed the same day). Releasing it means deleting any lock and listing it.
- **This repo owns the install commands, the changelog and Q&A** (since 2026-12-09, when Alex retired The AI Kitchen: *"just route people to my toolkit on github"*, *"no need to gate it anymore"*). The root README and each package's README or INSTALL.md carry the install and update commands; each package's Versions list is its changelog; questions and bugs go in GitHub Issues. Do not add a separate changelog file, discussions, or issue templates. `alextong.me/kitchen` is now a 307 to this repo, so old links in video descriptions land here. *(Superseded: from 2026-09-22 to 2026-12-09 the Kitchen's Classroom held the install commands and no README or `page.md` could carry them.)*
- **alextong.me renders each listed package's `page.md` as its page** at `alextong.me/toolkit/<package>` (2026-09-22). The site fetches `.claude-plugin/marketplace.json` and each `page.md` from `main` on GitHub and refreshes within an hour, so a merge here updates the site with no site commit. **Listing a package in the marketplace publishes its page.** The site's loader is `src/lib/toolkit.ts` in the `alextong.me` repo.

## Layout

```
.claude-plugin/marketplace.json   the marketplace: one entry per plugin, with its version
.agents/plugins/marketplace.json  the Codex plugin list: only the plugins that work in Codex, no versions (Codex reads plugin.json)
<package>/                 one folder per tool
  .claude-plugin/plugin.json  plugin manifest; version must match VERSION and the marketplace entry
  page.md                  the package's page on alextong.me/toolkit/<package>; the full explanation lives here, see "page.md contract" below
  README.md                the GitHub stub: one-line description, version line, link to the page, the install and update commands, Versions list. (Scripts still use INSTALL.md.)
  VERSION                  semver; the human-readable copy of the version in plugin.json
  skills/<name>/SKILL.md   the skill, when the package is a skill
  *.sh                     the script, when it is a script. Ship it as a plugin anyway, so it installs and updates like the rest (see "Tools that need a settings key")
README.md                  the pitch: what is in it, one line per entry, install, the video, where questions go
scripts/scan-safety.js     the safety scanner (credential formats and generic patterns only)
scripts/run-audit-fixtures.js  runs the real claude-md-audit skill on each fixture and compares the score; by hand, never in CI
tests/                     `node --test tests/*.test.js`, no dependencies, run in CI; fixtures with expected scores in tests/fixtures/
.githooks/pre-commit       runs the scanner on staged files, opt-in
```

## page.md contract

`page.md` is rendered on alextong.me as the package's page. It is written as a page, not as a README.

- **Frontmatter:** `title` (the display name, e.g. `CLAUDE.md Audit`). Optional `video` (a YouTube URL) and `video_title`, only once the video is public. The page's lede is the package's `description` in `marketplace.json`, so there is one description, not two.
- **Map group and type.** The site's map groups plugins by job, from the plugin's `category` in `marketplace.json` (lowercase, hyphenated: `audits`, `session-tools`; the site shows "Session tools"). Group by what the tool is for, never by what it is. What it is goes in `page.md` frontmatter as `kind: skill`, `kind: hook` or `kind: script`, shown as a tag on its row; it defaults to `skill`. A plugin that only installs hooks is `kind: hook`.
- **A plugin with several skills** lists them in its frontmatter, in the order the map shows them: `skills: [seo-audit, seo-setup]`. Each listed skill gets its own page from `<package>/skills/<skill>/page.md`, which follows this same contract plus a required `description` (the skill page's lede). The plugin's `page.md` becomes the group's Overview. The site's left-side map shows plugins as numbered groups and their skills as 2.1, 2.2 under them. It cannot discover skills from the folder, so a skill that isn't listed has no page. A listed skill without a `page.md` fails the site build, and so does a skill that lists skills of its own.
- **Every page shares one flat URL space,** `alextong.me/toolkit/<slug>`, whether it is a plugin or a skill. A skill's slug must never match another plugin's or skill's; the site's build fails if two pages share one. Once a URL is in a video description it is permanent, so never rename a slug that has shipped.
- **Four `##` sections, exact text:** `What it does`, `When to reach for it`, `What it touches` (every file read and written, every network call, or the line that there are none), and `It's working if`. Any other `##` section is fine and renders in file order.
- **Install commands are allowed** (since 2026-12-09). The page's Install section on the site already links to this repo, so a page only needs them when its install differs from the marketplace commands. A relative link in `page.md` opens that file in this repo on GitHub; a relative image loads from the raw repo.
- **CommonMark only.** No tables, no raw HTML, no bare URLs. The site renders without GitHub-flavored markdown and strips HTML. Use lists instead of tables and `[text](url)` for links.
- **Voice:** the site's public copy rules apply. No em dashes, contractions, plain words.
- **Credit goes in a `## References` section at the end:** one line first saying what is Alex's own (most ideas started as his and were researched later; say so only where it is true, Alex, 2026-12-15), then one linked line per source with a few words on why it's there, no further narrative (Alex, 2026-09-22). The same section goes in the package's README (or INSTALL.md) as `## Credits`, above `## Versions`, so GitHub shows it too. This is how hard rule 2's "name public sources" is met.

## Releasing a version

1. Edit the skill. Bump the version in **three places, all the same string**: `<package>/VERSION`, `<package>/.claude-plugin/plugin.json`, and the plugin's entry in `.claude-plugin/marketplace.json`. Users only receive an update when the version field changes.
2. **Update every doc about the package in the same release** (hard rule, Alex, 2026-12-12: *"anytime we updated any plugin in toolkit, all docs need to be updated"*). Read each one and fix whatever the change made wrong or incomplete, including example output:
   - the package's `README.md` (or `INSTALL.md`): the version line, the Versions list, and the install steps;
   - the root `README.md`: the package's row, its Install section, and any other text that names the package;
   - the package's `page.md`, and each listed skill's `page.md`: this is its page on alextong.me;
   - the case study on alextong.me, if one covers the package: `src/app/(day)/work/<slug>/` in the `alextong.me` repo, committed in that repo.
   *Why:* `done` 1.0.2 changed what `/done` prints and shipped with the old example on its `page.md`.
3. **Run it in both tools when it is on the Codex list** (`.agents/plugins/marketplace.json`). The Claude Code run is as before. For Codex: point Codex's `alex-tong-toolkit` marketplace at the worktree (`codex plugin marketplace remove alex-tong-toolkit`, then `codex plugin marketplace add <worktree path>`), run `codex plugin add <plugin>@alex-tong-toolkit` so the new version is installed, then `codex exec --ephemeral -s workspace-write '$<skill> ...'` from a scratch git folder (`--ephemeral` keeps the test out of Codex's history). Point it back at `alextongme/alex-tong-toolkit` after the merge. A new plugin goes on the Codex list only after that run passes.
4. Commit on a branch in a worktree under `.claude/worktrees/`, merge to `main`, remove the worktree.

## Adding the next video's package

1. Confirm Alex wants it listed, and that its video is public if it has one. Decide whether it gets a ChatGPT version (rule below).
2. Create the folder with `skills/`, `page.md`, `README.md`, `VERSION`, and `.claude-plugin/plugin.json`; add its entry to `.claude-plugin/marketplace.json`. The marketplace entry is what puts its page on alextong.me, so `page.md` has to be ready first.
3. Add its row to the root README and, if the install differs from the marketplace commands, one sentence pointing at its folder.
4. Release as above.

## 🔀 RULE — every new skill ships for Claude Code and ChatGPT; Claude Code stays primary

*(Added 2026-12-18 by Alex.)*

> *"from now on, all new skills need both the claude and chatgpt version (if the skill or tool is usable/relevant for chatgpt). but claude remains the primary program"*

- **Claude Code is the primary program.** A new skill is designed, written and tested for Claude Code first. The ChatGPT version is added beside it and never changes what a Claude Code user installs, sees or runs.
- **"The ChatGPT version" means it installs and runs in OpenAI Codex (CLI and IDE extension) and the ChatGPT desktop app.** Not ChatGPT on the web or a phone: those are untested, and a submission to OpenAI's public directory is Alex's call.
- **Decide before building, and write the answer down.** A tool is not usable in ChatGPT when it depends on something only Claude Code has: hooks on Claude Code's own tools, output styles, Claude Code's `statusLine` script setting, `/context`, or `claude` CLI commands. Then it ships Claude Code only, and its README and `page.md` say so in one line with the reason.
- **When it is usable, both versions ship in the same release,** not "ChatGPT later":
  - One `SKILL.md` serves both tools. A second skill only when the subject itself differs (a `CLAUDE.md` audit vs an `AGENTS.md` audit).
  - Never depend on `${CLAUDE_PLUGIN_ROOT}` alone: Codex leaves it empty inside a skill (tested 2026-12-18). Say where the files are relative to the `SKILL.md` too.
  - Wherever the skill names `CLAUDE.md` as a project's rules file, name `AGENTS.md` beside it.
  - Add it to the Codex plugin list (`.agents/plugins/marketplace.json`), so Codex users are only offered tools that work there.
  - One real run in Codex before it ships, beside the Claude Code run. README and `page.md` say which tools it works in.
- **The hard rules bind both versions.** Rule 4 still limits writes to `~/.claude/` and the working folder, so a Codex version does not write to `~/.codex/` without Alex's exception.
- **Existing packages** were ported by the `codex-compat` work (2026-12-18), not by this rule. On the Codex list: `claude-md-audit` (with `agents-md-audit`), `seo-audit`, `done`, `leftovers`, `fresh`, `what`, `ui-ideas`. Claude Code only: `context-diet` (built on `/context` and `claude` commands), `statusline` (a shell script for Claude Code's `statusLine` setting; Codex has a custom status line of its own, built as an MCP provider, which this script does not fit), `simple` (Codex has no output styles), `shell-shortcuts` (wraps the `claude` command).

## 🚦 HARD RULE — every skill is a gated framework, never an all-in-one

*(Added 2026-09-19 by Alex. This governs what a skill in this repo IS, so it sits with the hard rules, not with conventions.)*

**Alex, verbatim:**

> *"our skills should never be a 'all in one', 'run this skill and it will do everything for you' type thing. i want my skills to have various 'gates' at each point. these gates are point where it needs FEEDBACK from the user. the idea behind these skills i make is to give people automated frameworks on doing something maybe they dont have a lot of knowledge about, but still ask them for enough input and decision making so that whatever the skill outputs is actually custom to their wants and needs rather than just a generic cookie cutter output from whatever AI spit out."*

**The product is not the output. The product is the framework plus the user's judgment, and the gates are where the judgment gets in.** A skill that runs end to end and hands back a finished artifact has produced *the model's* answer to a generic version of the problem. Someone who does not know the domain should get a competent structure, and **their own situation is what fills it in.**

### The one-line test

> **Could the user have gotten this exact output without answering anything?**
> If yes, either the gate is decorative or the output is generic. Both fail.

### Where gates go, and where they must not

The placement rules matter more than the count, because a wall of questions before any value is what loses users. In the SEO-skill market, as counted on 2026-09-19, the tool with **zero** credentials and a first-turn answer had about 210,000 installs; a better-engineered competitor that opens with *"stop and ask the user to connect"* had about 7,200. **About 30 to 1.**

1. **Never gate before the first deliverable.** The first turn produces something real from what the skill can get by itself. Questions come after the user has seen it work.
2. **Every question ships with a recommended answer.** This turns an interrogation into an approval, which costs seconds instead of minutes. One question at a time.
3. **If the repo, the page, or the file can answer it, go read it instead of asking.** Never ask for something you could have looked up.
4. **Ask only what the next step needs.** A gate is scoped to the decision in front of it. The full intake is deferred, not front-loaded.
5. **Scale the gates to the job.** A one-file question gets one gate or none; a real engagement gets the whole chain. Proportionality is what stops this rule becoming ceremony.
6. **Gates run BEFORE the work, never after.** A gate that can block finished work from shipping is the wrong kind and does not go in a skill here.

### Taking input in bulk

Default is inline questions, multiple choice plus free text. When a skill genuinely needs a lot at once, **write a local markdown intake file with blanks and recommended defaults pre-filled, let the user edit it, and read it back.** Local, no network, no account, versionable, survives sessions and machines.

🔴 **Never a hosted form, a Google Form, or anything that sends the user's answers off their machine** — that violates hard rule 3 above. A generated HTML form has the same problem the moment it needs to send results anywhere.

### What a gated skill looks like in practice

- Several skills in one plugin, chained, each ending by naming the next.
- Permissions differ by stage: the skill that diagnoses cannot write; only the skill that applies can.
- A written artifact between stages, so a later stage can check what an earlier stage asked for.
- One step, one approval, on anything that changes the user's files or reaches outside their machine.
- An output the skill is allowed to refuse to produce, with the reason and what would change it.

## Tools that need a settings key

Claude Code's plugin docs (the manifest reference and the components page, checked 2026-12-19) give a plugin no way to set `statusLine` or any other key in the user's `settings.json`: what a plugin ships is skills, commands, agents, hooks, MCP and LSP servers, output styles, themes, workflows, monitors and executables. `statusline` (2026-09-23) is the pattern for a tool that needs one:

- A `SessionStart` hook copies the script from `${CLAUDE_PLUGIN_ROOT}` into `${CLAUDE_PLUGIN_DATA}` (`~/.claude/plugins/data/<plugin>-alex-tong-toolkit/`). That path survives a plugin update, so an update reaches the user. The hook never touches settings and always exits 0.
- A setup skill with `disable-model-invocation: true` makes the settings change: it reads only the one key (never prints `settings.json`, which can hold keys), shows the change, waits for a yes, backs the file up, changes that one key with `jq`, and takes a `remove` argument that undoes it. Name it `<plugin>:setup`, never after a built-in command.
- Never a hook that writes `settings.json`: it changes global config without asking and can clobber what the user had. SkillSpector flags the setup skill's settings edits (AS1). That is the expected, gated case, not a finding to fix.

## Conventions

- Skills use `model: inherit`. A pinned model silently switches the user's session model for the turn, and a plan that lacks the pinned model falls back anyway. If a skill genuinely needs a stronger model, say so in its `README.md` instead of pinning.
- Read-only skills declare `disallowed-tools` for `Edit`, `Write`, `MultiEdit`, `NotebookEdit`, and `Bash`. `allowed-tools` only pre-approves tools; it never restricts them, so never describe a skill as read-only on the strength of `allowed-tools` alone.
- **A skill on the Codex list that runs or reads a bundled file** carries this note right under the attribution line, worded for where its files really are, and keeps every `${CLAUDE_PLUGIN_ROOT}` command as it is: *"**Finding this plugin's files.** The commands below use `${CLAUDE_PLUGIN_ROOT}`, which Claude Code sets to this plugin's folder. If it is empty (Codex, ChatGPT), use [the folder, named relative to this `SKILL.md`] instead."* `leftovers`, `seo-audit` and `agents-md-audit` show the three layouts.
- **`$ARGUMENTS` is plain text in Codex** (no substitution is documented). Where a skill's logic relies on it, say it in words too: "the text the user typed after the skill name".
- **A skill that must never start by itself** (`disable-model-invocation: true`, as `fresh` has) also gets `skills/<skill>/agents/openai.yaml` with `policy.allow_implicit_invocation: false`, the Codex equivalent. Check with `codex debug prompt-input "hi"` that the model's skill list no longer offers it.
- Attribution inside a skill points at this repo on GitHub (`From **Alex Tong's Toolkit** by Alex Tong — updates and new skills at github.com/alextongme/alex-tong-toolkit`), never at `alextong.me/toolkit` or the newsletter. The repo is where a user of an installed skill goes for updates and questions. (It pointed at The AI Kitchen until 2026-12-09.)
