# Simple

**Version 1.0.1** · a Claude Code output style · writes nothing · MIT

Keeps Claude Code's answers short and easy to follow: plain words a newcomer can read, an analogy for each hard idea, and a short Insight block about your own code. Say "simpler" or "go deeper" to change the depth of one answer.

Claude Code only: Codex has no output styles.

**How it works, what it touches, and how to tell it's working:** [alextong.me/toolkit/simple](https://alextong.me/toolkit/simple?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body)

**Install:** inside Claude Code, run `/plugin marketplace add alextongme/alex-tong-toolkit`, then `/plugin install simple@alex-tong-toolkit`. Update with `claude plugin update simple@alex-tong-toolkit` in a terminal, or from `/plugin`. Questions or bugs: [open an issue](https://github.com/alextongme/alex-tong-toolkit/issues).

**Switch it on:** installing changes nothing until you pick it. Run `/config` and choose it under Output style (that saves it for the project you're in), or, for every project, add `"outputStyle": "simple:simple"` to `~/.claude/settings.json`. Picked in `/config`, it applies from your next message, with no restart (Claude Code older than 2.1.251 needs `/clear` or a new session first). If a hand edit to `settings.json` does not show, start a new session. You can also type `/output-style simple:simple`. The `simple:` part is required: Claude Code puts the plugin's name in front of every plugin style.

The whole style is one file, [`output-styles/simple.md`](./output-styles/simple.md), so you can read every line before you install it.

## Credits

It began as an output style of my own called simplified-explanatory, Claude Code's built-in Explanatory style cut down. I wrote it in its current form in December 2026. The curious-teenager reading level, the analogies and the list of things to cut are mine. The rules that keep meaning intact and the depth dial came from these sources:

- [Claude Code's output styles docs](https://code.claude.com/docs/en/output-styles): the built-in Explanatory style and its Insight block format, and the built-in Concise style this one is compared with
- [Matt Pocock's CLAUDE.md](https://gist.github.com/mattpocock/3fa37286736669878523596f1206ff4a): "sacrifice grammar for the sake of concision"
- [caveman by Julius Brussee](https://github.com/JuliusBrussee/caveman): never drop "not", full sentences for risky moments, one name for each thing
- [ASD-STE100 Simplified Technical English](https://en.wikipedia.org/wiki/Simplified_Technical_English): sentences of 20 words or fewer, active voice
- [Flavio Copes, How to make AI harnesses talk less](https://flaviocopes.com/concise-coding-agents/): "concise" is too vague, so give a number
- [Claude Tips, Use "Explain Like I'm..." as a Difficulty Dial](https://tipsforclaude.com/tips/explain-like-im/): the idea of a depth dial

## Versions

- **1.0.1** (2026-12-18) — The style's name is now lowercase, so you type `/output-style simple:simple`.
- **1.0.0** (2026-12-18) — First release.
