---
title: Simple
kind: style
---

## What it does

It changes how Claude Code writes its replies, in every session where you switch it on:

- **Short.** It asks Claude for one to three sentences on a simple question, and a list once there's more than one point. In a small test, its answers came out about half as long as Explanatory's.
- **Plain words.** It writes for someone new to the topic: acronyms spelled out the first time, jargon swapped for a plain word or defined in one clause, one name for each thing.
- **An analogy for each hard idea.** One line that maps the new idea to something you already know. Say "no analogies" and they stop.
- **A short Insight block about your own code.** Around a code change, at most two points about why this code works the way it does, not general trivia.
- **A depth dial.** Say "simpler" for an answer with no technical terms, or "go deeper" for a complete one. The next answer goes back to normal.

It never cuts meaning to save words. Words like "not", "never" and "only" stay, numbers and commands stay exact, and security warnings, steps that can't be undone and questions to you get full sentences. Code, commit messages and anything written for other people keep normal grammar.

It works in Claude Code only, because Codex has no output styles.

## When to reach for it

Claude Code ships an Explanatory style that teaches you as it works, but its answers run long. This is that style cut down. Claude Code also ships a Concise style, which leads with the result and leaves out preamble, narration and recaps. This style is short too, but it keeps teaching, with plain words, an analogy and a short Insight block. Reach for it when you're working in code or a topic you don't know yet and want to learn from each answer without reading a wall of text.

## Why an output style and not a CLAUDE.md line

An output style changes the instructions Claude Code gives Claude, and Claude Code sends them with every request. CLAUDE.md is for what Claude should know about your project, and it stays loaded whichever style you pick. So how Claude answers goes in a style, and what it should know goes in CLAUDE.md. This style also keeps Claude Code's built-in software engineering instructions, so it still works as a coding agent. The [output styles docs](https://code.claude.com/docs/en/output-styles) explain the difference.

## Switch it on

Installing it doesn't change anything until you pick it. Its name once installed is `simple:simple`: Claude Code puts the plugin's name in front of every style a plugin ships, so plain `simple` isn't found. To switch to it right away, type `/output-style simple:simple`.

- **In one project:** run `/config` and choose it under Output style. That saves it to `.claude/settings.local.json` in the project you're in.
- **In every project:** add this line to `~/.claude/settings.json`:

```
"outputStyle": "simple:simple"
```

Picked in `/config`, the style applies from your next message, with no restart. Claude Code older than 2.1.251 needs `/clear` or a new session first. Claude Code also reloads `settings.json` when you save it. If a hand edit does not show, start a new session.

## What it touches

- **Writes** nothing. No files, no network calls. It's one markdown file in `output-styles/` that Claude Code reads when it starts.
- **Changes** no settings on its own. The one setting it needs, `outputStyle`, is the one you set above.
- **Runs** nothing. There's no hook, script or command.

## It's working if

- You ask "what is a cache?" and get a short answer in plain words, with any acronym spelled out. It won't always fit in one or two sentences. Asked three beginner questions, it wrote about half the words Explanatory did.
- You ask for a code change and see a `★ Insight` block with no more than two points.
- You say "simpler" and that one answer has no technical terms and three sentences at most. The answer after it is back to normal.
- Nothing changed means the style isn't on yet. Check that `/config` shows it under Output style. If it is not in the list, restart Claude Code: it reads style files when it starts.

## References

It began as an output style of my own called simplified-explanatory, Claude Code's built-in Explanatory style cut down. I wrote it in its current form in December 2026. The curious-teenager reading level, the analogies and the list of things to cut are mine. The rules that keep meaning intact and the depth dial came from these sources:

- [Claude Code's output styles docs](https://code.claude.com/docs/en/output-styles): the built-in Explanatory style and its Insight block format, and the built-in Concise style this one is compared with
- [Matt Pocock's CLAUDE.md](https://gist.github.com/mattpocock/3fa37286736669878523596f1206ff4a): "sacrifice grammar for the sake of concision"
- [caveman by Julius Brussee](https://github.com/JuliusBrussee/caveman): never drop "not", full sentences for risky moments, one name for each thing
- [ASD-STE100 Simplified Technical English](https://en.wikipedia.org/wiki/Simplified_Technical_English): sentences of 20 words or fewer, active voice
- [Flavio Copes, How to make AI harnesses talk less](https://flaviocopes.com/concise-coding-agents/): "concise" is too vague, so give a number
- [Claude Tips, Use "Explain Like I'm..." as a Difficulty Dial](https://tipsforclaude.com/tips/explain-like-im/): the idea of a depth dial
