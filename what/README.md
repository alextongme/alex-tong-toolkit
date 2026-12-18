# What

**Version 0.2.0** · a skill for Claude Code, Codex and the ChatGPT desktop app · reads the conversation, changes nothing · MIT

Says in a sentence what a long conversation is for, then where it is in its plan: what is done, what is in progress, what is next, and what is waiting on you. Type `/what` in any session, or ask "what are we doing?" or "where are we?". It prints inside the session you ask in, so it works the same in split panes, tabs or separate windows.

**How it works, what it touches, and how to tell it's working:** [alextong.me/toolkit/what](https://alextong.me/toolkit/what?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body)

**Install:** inside Claude Code, run `/plugin marketplace add alextongme/alex-tong-toolkit`, then `/plugin install what@alex-tong-toolkit`. Update with `claude plugin update what@alex-tong-toolkit` in a terminal, or from `/plugin`. In Codex or the ChatGPT desktop app, run `codex plugin marketplace add alextongme/alex-tong-toolkit` in a terminal, then `codex plugin add what@alex-tong-toolkit`, and start it with `$what` (in the desktop app, type `@` and pick it). Update there with `codex plugin marketplace upgrade alex-tong-toolkit`, then the add command again. Questions or bugs: [open an issue](https://github.com/alextongme/alex-tong-toolkit/issues).

Everything it runs is in this folder, so you can read every line before you install it.

## Credits

The idea is mine, from the same problem as /done: with six sessions open, I lose track of what each one is doing. This skill does a similar job:

- wkentaro/agent-skills session-status, since removed from [its repo](https://github.com/wkentaro/agent-skills): a similar read-only status report built only from the conversation.

## Versions

- **0.2.0** (2026-12-11) — Renamed from `/progress` to `/what`. Opens with a one- or two-sentence summary of the conversation's main goal, then the progress report as before. Says plainly that it does not judge whether the conversation is safe to close.
- **0.1.0** (2026-12-11) — First draft as `/progress`, unlisted.
