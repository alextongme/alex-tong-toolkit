# Skill Banner

**Version 1.0.1** · a Claude Code hook · writes nothing · MIT

Prints one banner the moment a skill starts, whether you typed the slash command or Claude picked the skill on its own. Two hooks, one script, writes nothing.

**How it works, what it touches, and how to tell it's working:** [alextong.me/toolkit/skill-banner](https://alextong.me/toolkit/skill-banner?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body)

**Install:** inside Claude Code, run `/plugin marketplace add alextongme/alex-tong-toolkit`, then `/plugin install skill-banner@alex-tong-toolkit`. Update with `claude plugin update skill-banner@alex-tong-toolkit` in a terminal, or from `/plugin`. Questions or bugs: [open an issue](https://github.com/alextongme/alex-tong-toolkit/issues).

Everything it runs is in this folder, so you can read every line before you install it.

## Credits

The idea is mine, from my own work at The New York Times. Skills often start on their own without you noticing, and seeing which one fired teaches you which skill to reach for next time. It started as a line in my CLAUDE.md and became a hook when the line did not fire every time. It is built from these docs:

- [Claude Code's hooks guide](https://code.claude.com/docs/en/hooks-guide): why a hook runs every time and a CLAUDE.md line may not
- [Claude Code's hooks reference](https://code.claude.com/docs/en/hooks): the `UserPromptSubmit` and `PreToolUse` events and the `systemMessage` field the banner prints through

## Versions

- **1.0.1** (2026-09-22) — The box starts on its own line under Claude Code's label, and a plugin skill shows by its skill name alone.
- **1.0.0** (2026-09-22) — First release.
