# Context Diet

**Version 1.0.0** · a Claude Code skill · changes nothing in your setup · MIT

Measures what a new Claude Code session loads before you type anything, ranks it by token cost next to how often you used each item, and turns the big unused ones into a cut list you choose from. It hands you each command; you run it.

Claude Code only: it is built on `/context` and the `claude` command, and Codex has neither.

**How it works, what it touches, and how to tell it's working:** [alextong.me/toolkit/context-diet](https://alextong.me/toolkit/context-diet?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body)

**Install:** inside Claude Code, run `/plugin marketplace add alextongme/alex-tong-toolkit`, then `/plugin install context-diet@alex-tong-toolkit`. Update with `claude plugin update context-diet@alex-tong-toolkit` in a terminal, or from `/plugin`. Questions or bugs: [open an issue](https://github.com/alextongme/alex-tong-toolkit/issues).

Everything it runs is in this folder, so you can read every line before you install it.

## Credits

The idea and the method are Alex's own. One rule came from elsewhere.

- [claude-context-optimizer](https://github.com/egorfedorov/claude-context-optimizer) by Egor Fedorov: refuses to call an MCP server unused without enough history, which is where the evidence floor came from.
- [Claude Code docs, plugin usage](https://code.claude.com/docs/en/plugins/measure.md): the 14 days and 10 sessions bar.

## Versions

- **1.0.0** — First release.
