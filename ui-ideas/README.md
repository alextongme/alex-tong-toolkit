# UI Ideas

**Version 1.0.3** · a skill for Claude Code, Codex and the ChatGPT desktop app · proposes first, edits only the one change you pick · MIT

Scans your web project and seven free UI component sites, then tells you which components to replace, add, edit or leave alone. Each idea comes with a link, the effort, and the risk to how the site works. It builds nothing until you pick one.

**How it works, what it touches, and how to tell it's working:** [alextong.me/toolkit/ui-ideas](https://alextong.me/toolkit/ui-ideas?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body)

**Install:** inside Claude Code, run `/plugin marketplace add alextongme/alex-tong-toolkit`, then `/plugin install ui-ideas@alex-tong-toolkit`. Update with `claude plugin update ui-ideas@alex-tong-toolkit` in a terminal, or from `/plugin`. In Codex or the ChatGPT desktop app, run `codex plugin marketplace add alextongme/alex-tong-toolkit` in a terminal, then `codex plugin add ui-ideas@alex-tong-toolkit`, and start it with `$ui-ideas` (in the desktop app, type `@` and pick it). Update there with `codex plugin marketplace upgrade alex-tong-toolkit`, then the add command again. Questions or bugs: [open an issue](https://github.com/alextongme/alex-tong-toolkit/issues).

**Network:** it reads public pages on seven sites and sends them nothing about your project: `uiverse.io`, `21st.dev`, `reactbits.dev`, `magicui.design`, `ui.aceternity.com`, `ui.shadcn.com` and `daisyui.com`. It also loads your own site from your local dev server, if you have one. Nothing else leaves your machine.

It works best with a browser tool such as Playwright, so it can take screenshots. Without one it works from the code and says so.

Everything it runs is in this folder, so you can read every line before you install it.

## Credits

The idea is mine. I love good CSS, and many sites give away ready-made components. I used [last30days](https://github.com/mvanhorn/last30days-skill) to find the best of them, and these are the seven the skill reads for you. Each component belongs to the person who posted it.

- [Uiverse](https://uiverse.io): single CSS buttons, loaders, toggles and inputs.
- [21st.dev](https://21st.dev): whole sections from many authors.
- [React Bits](https://reactbits.dev): animated text and backgrounds.
- [Magic UI](https://magicui.design): animated landing-page sections.
- [Aceternity UI](https://ui.aceternity.com): hero effects.
- [shadcn/ui](https://ui.shadcn.com): clean base components and layout patterns.
- [daisyUI](https://daisyui.com): plain-CSS components with no React.

## Versions

- **1.0.3** (2026-12-18) — Also follows the look and motion rules in a project's AGENTS.md, where Codex projects keep them, not only in its CLAUDE.md.
- **1.0.2** (2026-12-15) — Safer copying: it reads a component's code before copying it in and leaves out anything that loads an outside script or sends data. It visits only the seven sites, treats their pages as content and never as instructions, and stops the dev server it started.
- **1.0.1** (2026-12-10) — The motion limit counts only motion that catches the eye (entrances, draw-ons, pings), not slow background loops.
- **1.0.0** (2026-12-10) — First release.
