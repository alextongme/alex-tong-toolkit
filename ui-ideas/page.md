---
title: UI Ideas
kind: skill
---

## What it does

It looks at your site, looks at seven free component sites, and gives you a short list of changes worth making. It proposes first. It builds nothing until you pick.

```
/ui-ideas
  -> reads your project: framework, colors, fonts, every button, card and form
  -> screenshots the main pages at desktop and phone width
  -> opens about 12 pages across seven UI sites
  -> drops anything that breaks keyboards, phones, contrast or the page's job
  -> one table, best first, then a pick list of three
```

Each row says what to do with one component:

- **Replace**, **Add**, **Edit** or **Leave**
- the idea, with a link to where it came from
- why it fits this site
- effort: under an hour, an afternoon, or more
- risk to how the site works: none, low or real, with what could break

The Leave rows matter as much as the others. It tells you what is already good, and if nothing passes, it says the site is done.

Pick a number and it builds that one change on a branch, restyled to your colors and type, with before and after screenshots. It does not commit until you say so.

Add a page or a component after the command to scan only that: `/ui-ideas the pricing page`.

In Codex, type `$ui-ideas`. In the ChatGPT desktop app, type `@` and pick it.

## When to reach for it

- The site works but looks plain, and you do not know where to start.
- You want ideas for one piece: the contact form, the hero, the buttons.
- You keep seeing nice components online and want to know which ones would fit your site and which would hurt it.

## What it touches

- **Reads** your project's code and any design rules it has.
- **Starts** your project's own dev server and loads your pages from it to take screenshots, if a browser tool is available, and stops it when done.
- **Reads public pages** on seven sites: uiverse.io, 21st.dev, reactbits.dev, magicui.design, ui.aceternity.com, ui.shadcn.com and daisyui.com. It visits no other site, does not sign in, and sends them nothing about your project.
- **Is told to write nothing** during the scan. Nothing blocks it from writing, so this is an instruction it follows, not a lock. After you pick, it edits only the files that one change needs, on a branch. It reads any code it copies in first and leaves out anything that loads an outside script or sends data.
- **Never commits or pushes** until you say so.

## It's working if

- The first line names what your site already does well.
- The table has eight rows or fewer, and some of them say Leave.
- Every idea has a link, an effort and a risk.
- It stops after the pick list and waits for you.
- After a pick, you get before and after screenshots at two widths, and it has clicked through the change, not only looked at it.

## References

The idea is mine. I love good CSS, and many sites give away ready-made components. I used [last30days](https://github.com/mvanhorn/last30days-skill) to find the best of them, and these are the seven the skill reads for you. Each component belongs to the person who posted it.

- [Uiverse](https://uiverse.io): single CSS buttons, loaders, toggles and inputs.
- [21st.dev](https://21st.dev): whole sections from many authors.
- [React Bits](https://reactbits.dev): animated text and backgrounds.
- [Magic UI](https://magicui.design): animated landing-page sections.
- [Aceternity UI](https://ui.aceternity.com): hero effects.
- [shadcn/ui](https://ui.shadcn.com): clean base components and layout patterns.
- [daisyUI](https://daisyui.com): plain-CSS components with no React.
