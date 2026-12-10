---
title: SEO Audit
kind: skill
---

## What it does

It audits what search engines and AI assistants can actually read on your site, then saves a dated snapshot, so the same command in 30 or 90 days gives you a real before and after instead of a feeling.

The first run needs no account, no API key and no code project. Every check is a request to your public site, the same thing Google and the assistants see, so it works on Squarespace, Wix, Shopify, hosted WordPress or your own build.

Open Claude Code in any folder, then type one of these:

- **`/seo-audit`** runs the full audit: which AI crawlers are allowed in, a crawl of every page in your sitemap, the structured data that says who the site belongs to, the sitemap checked against what is live, and a dated baseline.
- **`/seo-audit quick`** runs the same checks without the baseline or the owner questions.
- **`/seo-audit compare baseline t1`** diffs two snapshots like for like.
- **`/seo-setup`** connects Search Console, PageSpeed and Bing, then proves each key works. It's optional. Search Console adds index state and query history, but nothing needs it on day one.

Plain language works too: "audit my site's SEO", "can ChatGPT see my site?", "why isn't my name showing up on Google?"

## When to reach for it

- You want to know whether ChatGPT, Perplexity or Google's AI answers can read your site at all.
- A page isn't showing up in search and you don't know why.
- You're about to change your site and want a baseline first, so you can tell later whether the change helped.
- You built or run a site for someone else and want an honest list of what to fix first.

## What comes back

A crawler table that names the question each bot answers, because blocking one OpenAI crawler says nothing about the other:

```
  GPTBot               allowed        (OpenAI — training)
  OAI-SearchBot        blocked        (OpenAI — search index)

  yes   Is this site in OpenAI's training corpus?      (GPTBot)
  no    Can ChatGPT cite this site in Search?          (OAI-SearchBot)
```

Then a check of its own instruments before any result is believed. A source that can't answer is reported as a gap, never as "nothing found." Then the findings, ranked, each with the URL and the value that failed; what couldn't be checked and why; and one thing to do this week.

## What it refuses to do

- It never promises a ranking position or an AI recommendation. Nobody can.
- It never writes your page content. A content finding comes back as a brief with the one part only you can write left blank.
- It never edits your project, and never drives a browser on another platform. Profile edits and index requests come back as numbered click-paths.
- It never prints a credential.

## What it touches

- **Reads:** your public site (robots.txt, the sitemap, one request per page, and up to 300 later pages of any list the site links to), plus Google PageSpeed. Search Console and Bing only if you connected them with your own keys.
- **Writes:** a config file and dated snapshots in your site's repo, or in `~/seo-audits/<your-site>/` if there isn't one. Snapshots are readable only by you, because they can hold your Search Console data.
- **Never:** no telemetry, no analytics, no upload. It refuses to fetch private or internal network addresses, including every redirect hop.
- **Needs:** Node 18 or newer. The script has no dependencies.

The full list of hosts it calls is in the [README](./README.md).

## It's working if

- Every finding names a URL and the value that failed, not just a category.
- Anything it couldn't check shows as `n/a` or `UNKN`, never as a clean zero.
- Running `/seo-audit compare` a month later shows what actually changed on your site.

## If something looks off

- **Coverage came back `insufficient`.** Fewer than 60% of your sitemap pages loaded, so it gives no overall verdict. The failed pages are listed in the snapshot. It's usually rate limiting or a sitemap pointing at dead pages.
- **A source says `UNKN`.** It answered, but not with anything a working source would return. Check the key with `/seo-setup`.
- **A finding you disagree with.** [Open an issue](https://github.com/alextongme/alex-tong-toolkit/issues) with the site and the finding, and I will look at it.
