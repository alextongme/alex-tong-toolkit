# Alex Tong's Toolkit

Claude Code skills and tools I built and use. Some started in my YouTube videos. This is where they live. Seven of them also run in Codex.

[![Your auto-generated CLAUDE.md is worse than no file at all](https://img.youtube.com/vi/YD4PVx3ygDQ/maxresdefault.jpg)](https://youtu.be/YD4PVx3ygDQ)

## What's in it

Every tool has its own page on [alextong.me/toolkit](https://alextong.me/toolkit?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body) with what it does, what it touches on your machine, and how to tell it's working. Each folder here holds the code, a short readme and a `VERSION`, so you can read every line before you install anything.

**Works in:** "Codex" means the Codex CLI, the Codex IDE extension and the ChatGPT desktop app. It does not mean ChatGPT on the web or on a phone: these plugins were tested in the Codex CLI and the ChatGPT desktop app only.

### Audits

| Tool | Type | Works in | What it does |
|---|---|---|---|
| [`claude-md-audit`](https://alextong.me/toolkit/claude-md-audit?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body) ([code](./claude-md-audit)) | skill | Claude Code, Codex | Scores every `CLAUDE.md` in a repo out of 11 and every `.claude/rules` file on a shorter scale, then names the exact lines to cut. Its second skill, `agents-md-audit`, does the same for the `AGENTS.md` files Codex reads. Read-only during the audit. From [Your auto-generated CLAUDE.md is worse than no file at all](https://youtu.be/YD4PVx3ygDQ). |
| [`seo-audit`](https://alextong.me/toolkit/seo-audit?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body) ([code](./seo-audit)) | skill | Claude Code, Codex | Audits what search engines and AI assistants can read on your site, with no account or API key on the first run, and saves a dated baseline you can compare against later. Works on Squarespace, Wix, Shopify, WordPress or your own build. |
| [`context-diet`](https://alextong.me/toolkit/context-diet?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body) ([code](./context-diet)) | skill | Claude Code | Measures what a new Claude Code session loads before you type anything, ranks it by token cost next to how often you used each item, and turns the big unused ones into a cut list you choose from. It hands you each command; you run it. |

### Design

| Tool | Type | Works in | What it does |
|---|---|---|---|
| [`ui-ideas`](https://alextong.me/toolkit/ui-ideas?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body) ([code](./ui-ideas)) | skill | Claude Code, Codex | Scans your web project and seven free UI component sites, then proposes which components to replace, add, edit or leave alone, each with a link, the effort and the risk to how the site works. Builds nothing until you pick one. |

### Session tools

| Tool | Type | Works in | What it does |
|---|---|---|---|
| [`shell-shortcuts`](https://alextong.me/toolkit/shell-shortcuts?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body) ([code](./shell-shortcuts)) | script | Claude Code | Short commands for the terminal you run Claude Code in: `c` starts Claude (`c -w name` in a new git worktree), `cz` picks a project folder and starts Claude there (built on [zoxide](https://github.com/ajeetdsouza/zoxide)), `ports` and `killports` find and free busy ports, `caf` keeps the Mac awake, plus `clr`, `sz`, `cheatsheet` and a double Ctrl+C that clears the screen. Turn off any you don't want. |
| [`done`](https://alextong.me/toolkit/done?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body) ([code](./done)) | skill | Claude Code, Codex | Answers "can I close this conversation?" Checks every folder the session touched for changes not committed, not pushed or not merged, and for anything still running. Changes nothing until you say yes to the one fix it offers. |
| [`fresh`](https://alextong.me/toolkit/fresh?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body) ([code](./fresh)) | skill | Claude Code, Codex | The restart for when context is running low, polluted, or the session went sideways. First it finishes the step it is on and commits the session's work, never pushing. Then it saves a short resume prompt that carries only what the next step needs and prints one line to continue from it. You type `/clear` and paste that line. If you lose it, `/fresh-recall` lists the saved prompts and picks the work back up. |
| [`leftovers`](https://alextong.me/toolkit/leftovers?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body) ([code](./leftovers)) | skill | Claude Code, Codex | Finds work left behind in any git repo on this computer, whichever session left it: files not committed, commits no remote has, forgotten stashes, a rebase never finished, and worktrees that are gone or already merged. `done` checks one session; this checks every repo. Reads git state only; changes nothing. |
| [`simple`](https://alextong.me/toolkit/simple?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body) ([code](./simple)) | style | Claude Code | An output style that keeps Claude's answers short and easy to follow: plain words a newcomer can read, an analogy for each hard idea, and a short Insight block about your own code. Say "simpler" or "go deeper" to change the depth of one answer. |
| [`statusline`](https://alextong.me/toolkit/statusline?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body) ([code](./statusline)) | script | Claude Code | A two-line status line: model, effort, folder and branch on top; context left, session cost and elapsed time below. Turns red before Claude starts forgetting. From [Your auto-generated CLAUDE.md is worse than no file at all](https://youtu.be/YD4PVx3ygDQ). |
| [`what`](https://alextong.me/toolkit/what?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body) ([code](./what)) | skill | Claude Code, Codex | Type `/what` deep into a long session: it says in a sentence what the conversation is for, then where it is in the plan, with what is done, in progress, next, and waiting on you. Reads the conversation only; changes nothing. |

## Install

### In Claude Code

Inside Claude Code, add the marketplace once, then install each tool you want by name:

```
/plugin marketplace add alextongme/alex-tong-toolkit
/plugin install claude-md-audit@alex-tong-toolkit
```

Adding the marketplace installs nothing on its own. Swap in `seo-audit`, `context-diet`, `ui-ideas`, `shell-shortcuts`, `done`, `fresh`, `leftovers`, `simple`, `statusline` or `what` for the tool you want, and update any of them with `claude plugin update <tool>@alex-tong-toolkit` in a terminal (or from `/plugin` inside Claude Code), then restart Claude Code.

The status line installs like the rest, plus one command: a plugin can't set your status line, so after installing, type `/statusline:setup` once. It shows the one change it makes to `~/.claude/settings.json` and waits for your yes. Details: [`statusline/INSTALL.md`](./statusline/INSTALL.md).

`shell-shortcuts` also needs one line you add to your shell config, since a plugin can't edit it, and its `cz` needs [zoxide](https://github.com/ajeetdsouza/zoxide) and [fzf](https://github.com/junegunn/fzf): [`shell-shortcuts/INSTALL.md`](./shell-shortcuts/INSTALL.md). `cz` was its own plugin until shell-shortcuts 2.1.0; that file says how to switch.

`simple` is a style, so installing it changes nothing until you pick it: choose it in `/config` under Output style for the project you're in, or add `"outputStyle": "simple:simple"` to `~/.claude/settings.json` for every project, then restart Claude Code. Or type `/output-style simple:simple` to switch right away (plain `simple` isn't found).

### In Codex or the ChatGPT desktop app

In a terminal, add the marketplace once, then install each tool you want by name:

```
codex plugin marketplace add alextongme/alex-tong-toolkit
codex plugin add claude-md-audit@alex-tong-toolkit
```

Swap in `seo-audit`, `done`, `fresh`, `leftovers`, `what` or `ui-ideas`. Codex is only offered these seven. In the ChatGPT desktop app the marketplace then shows up as a source in the Plugins Directory, where you can install them too.

Start a tool by name: in Codex type `$` and the skill's name (`$claude-md-audit`, `$agents-md-audit`, `$seo-audit`, `$done`), and in the ChatGPT desktop app type `@` and pick it. `fresh` is the exception: it commits your work, so Codex never starts it on its own and leaves it out of the model's list. Type its full name, `$fresh:fresh`. Its second skill, `$fresh:fresh-recall`, brings back a saved prompt when you lose the line. On a machine with many skills installed, Codex shortens or drops skill descriptions, so starting a tool by name is the dependable way.

To update, run `codex plugin marketplace upgrade alex-tong-toolkit`, then the `codex plugin add` line again: an installed plugin stays on its old version until you do.

Codex's sandbox asks before a tool writes outside your project or changes `.git`, so `fresh` asks you to approve its commit and its save to `~/.claude/fresh/`. It also turns network access off by default, which `seo-audit` needs to crawl your site. In Claude Code the audits cannot edit your project's files, because the editing tools are taken off their tool list. `seo-audit` and `context-diet` still run commands, and `seo-audit` saves its snapshots. Codex does not read that list, so there they leave your files alone because they are told to.

`context-diet`, `statusline`, `simple` and `shell-shortcuts` are Claude Code only. They are built on parts of Claude Code: `/context` and the `claude` command, the `statusLine` setting that runs a shell script, and output styles. Codex has its own custom status line, built a different way (an MCP provider), so the `statusline` script does not run there.

## How it works

This repo is a plugin marketplace for both tools. [`.claude-plugin/marketplace.json`](./.claude-plugin/marketplace.json) lists every tool for Claude Code, [`.agents/plugins/marketplace.json`](./.agents/plugins/marketplace.json) lists the seven that work in Codex, and each folder is its own plugin with its own version. That is why you install one tool at a time and never get the rest, and why an update reaches you only when that tool's version number changes. It is public, so every push to `main` and every pull request runs [`scripts/scan-safety.js`](./scripts/scan-safety.js), which blocks API keys, credential files and personal paths before they land.

## Updates, changelog, questions

This repo is the source of truth for the code, and its commit history is the full changelog; most tools' readmes also end with a short Versions list. Questions, bugs, or a finding you disagree with: [open an issue](https://github.com/alextongme/alex-tong-toolkit/issues).

If one of these saved you time, a star tells me which ones to make more of.

## Tests

```
node --test tests/*.test.js
```

No dependencies; CI runs them on Node 22. The tests check that every version number agrees, that the Codex list names only real plugins, that each page follows the page contract, that the audit rubric's numbers agree with each other, that the safety scanner blocks what it says it blocks, and the pure helpers in `seo-audit`. They run on every push to `main` and on every pull request.

What they can't check is the model's judgment. `node scripts/run-audit-fixtures.js` runs the real `claude-md-audit` skill on the files in `tests/fixtures/` and compares each score with the one written down for it. It needs Claude Code and costs one run per fixture, so it runs by hand, not in CI.

## What these don't do

None of these tools edits your project unless you say so, on purpose. `claude-md-audit` scores your file and names the exact
lines to cut, and it never rewrites the file. `what` only reads the conversation, `leftovers` only reads git state, and `simple` only changes how Claude words its replies. Seven of them write or run something, each in one narrow way. `seo-audit` fetches your site and saves its config and dated snapshots in its own folder, and never edits your project. `context-diet` starts one headless `claude -p "/context"` session to measure, and changes nothing itself. `ui-ideas` only proposes until you pick one idea, then edits the files that one change needs, on a branch, and never commits until you say so. `done` reads your git state and changes nothing until you say yes to the one fix it offers, then commits or pushes only what it named. `fresh` commits the files
the session changed, never pushing, then writes a resume prompt, and a plan file when more than one task is left, under `~/.claude/fresh/`; its `fresh-recall` only reads those until you pick one, then carries on with that work. `statusline` keeps a copy of its script in its own plugin folder, and
`/statusline:setup` sets one key in your `settings.json` after you say yes, saving a dated backup of the file first. `shell-shortcuts` keeps a copy of its script the same way, runs only when you type a shortcut, and its `killports` stops processes: only the ones on the port you name, or, with no port, the ones it lists after you say yes. Otherwise the rule holds: these tools tell
you what is wrong. They do not decide which of those findings actually matter for your situation,
they do not do the work, and they cannot come back in thirty days to tell you what moved.

That part is me. If you would rather have this done than diagnosed, that is the work I take on:
[alextong.me](https://alextong.me/?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body).

## Status

Active. Every tool listed above is released and installable, and fixes land here first.

## Credits

Each tool's page and its folder's readme say where the idea came from and name the sources it drew on. Two tools help me build some of them: Anthropic's [skill-creator](https://github.com/anthropics/skills/tree/main/skills/skill-creator), which helps write a good skill, and [last30days](https://github.com/mvanhorn/last30days-skill), which I run to see whether something similar already exists and how other people approach the same problem.

## License

MIT. See [LICENSE](./LICENSE).

---

Built by [Alex Tong](https://alextong.me/?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=footer).
