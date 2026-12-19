---
title: SEO Audit
kind: skill
---

## What it does

It audits what search engines and AI assistants can actually read on your site, then saves a dated snapshot, so the same command in 30 or 90 days gives you a real before and after instead of a feeling.

The first run needs no account, no API key and no code project. Almost every check is a request to your public site, reading the raw HTML that crawlers fetch first (Google also runs JavaScript, and this does not), so it works on Squarespace, Wix, Shopify, hosted WordPress or your own build. The rest of that first run goes to Google PageSpeed and to two control pages, `example.com` and Google's own robots.txt, that test the tool itself.

Open Claude Code or Codex in any folder, then type one of these:

- **`/seo-audit`** runs the full audit: which AI crawlers are allowed in, a crawl of every page in your sitemap, the structured data that says who the site belongs to, the sitemap checked against what is live, and a dated baseline.
- **`/seo-audit quick`** runs the same checks and still saves the baseline, without asking first and without the owner questions.
- **`/seo-audit compare baseline t1`** diffs two snapshots like for like.
- **`/seo-setup`** connects Search Console, PageSpeed and Bing, then proves each key works. It is optional. Search Console adds index state and query history, including clicks and impressions from AI Overviews and AI Mode, but nothing needs it on day one.

In Codex, type `$` in place of `/`. In the ChatGPT desktop app, type `@` and pick it.

Plain language works too: "audit my site's SEO", "can ChatGPT see my site?", "why is my name not showing up on Google?"

## When to reach for it

- You want to know whether ChatGPT, Perplexity or Google's AI answers can read your site at all.
- A page is not showing up in search and you do not know why.
- You are about to change your site and want a baseline first, so you can tell later whether the change helped.
- You built or run a site for someone else and want an honest list of what to fix first.

## What comes back

A crawler table that answers nine separate questions, each tied to the one bot that governs it, including whether Google Search, AI Overviews and AI Mode can crawl the site, because blocking one OpenAI crawler says nothing about the other:

```
  GPTBot               allowed        (OpenAI — training)
  OAI-SearchBot        blocked        (OpenAI — surfaces sites in ChatGPT search)

  no    Can ChatGPT search show this site?             (OAI-SearchBot)
  yes   May OpenAI train on this site's pages?         (GPTBot)
```

Google's AI Overviews and AI Mode also obey each page's snippet controls (`nosnippet`, `max-snippet`, `data-nosnippet`), so the crawl lists every page that uses one to limit what they can quote.

The crawl also maps which of your pages link to which. A page nothing links to is a finding. Pages that look like they are about one subject and do not link to each other, such as a guide, the tool that goes with it and its case study, come back as suggested links for you to accept or drop. Google asks you to link related pages in context and sets no number, so these are never counted as errors.

Then a check of its own instruments before any result is believed. A source that cannot answer is reported as a gap, never as "nothing found." Then the findings, ranked, each with the URL and the value that failed; what could not be checked and why; and one thing to do this week.

## What it refuses to do

- It never promises a ranking position or an AI recommendation. Nobody can.
- It never writes your page content. A content finding comes back as a brief with the one part only you can write left blank.
- It never edits your project's own files, and never drives a browser on another platform. It runs commands and writes only its own config and snapshots. Profile edits and index requests come back as numbered click-paths.
- It never prints a credential.

## What it touches

- **Reads:** your public site (robots.txt, the sitemap, one request per page, and up to 300 later pages of any list the site links to), plus Google PageSpeed. It also fetches `/llms.txt` and one made-up control path beside it, and sends your home page three requests that carry an AI crawler's name (GPTBot, ClaudeBot, PerplexityBot). Its self-check reads two fixed control pages, `example.com` and Google's own robots.txt. Search Console and Bing only if you connected them with your own keys.
- **Writes:** a config file and dated snapshots in your site's repo, or in `~/seo-audits/<your-site>/` if there is not one. Snapshots are readable only by you, because they can hold your Search Console data.
- **Never:** no telemetry, no analytics, no upload. It refuses to fetch private or internal network addresses, including every redirect hop.
- **Needs:** Node 18 or newer. The script has no dependencies.

The full list of hosts it calls is in the [README](./README.md).

## It's working if

- Every finding names a URL and the value that failed, not just a category.
- Anything it could not check shows as `n/a` or `UNKN`, never as a clean zero.
- Running `/seo-audit compare` a month later shows what actually changed on your site.

## If something looks off

- **Coverage came back `insufficient`.** Fewer than 60% of your sitemap pages loaded, so it gives no overall verdict. The failed pages are listed in the snapshot with the reason for each. It is usually rate limiting, a firewall turning the crawler away, or a sitemap pointing at dead pages.
- **A source says `UNKN`.** It answered, but not with anything a working source would return. Check the key with `/seo-setup`.
- **A finding you disagree with.** [Open an issue](https://github.com/alextongme/alex-tong-toolkit/issues) with the site and the finding, and I will look at it.

## References

It started when I needed better SEO for my own site. I watched a lot of YouTube videos on it, had Claude go through the best ones, and built the skill from there, adding what I found useful. Later I read other SEO skills to make it better. The checks, the report and what it refuses to claim are my own design, changed in every version since September 2026. The five videos it started from come first below, then the skill that changed it most, then six more public SEO skills and tools that shaped parts of it, then the documentation and research the checks are built on.

- [Claude Code SEO: How I Got 50,000 Clicks Per Month](https://www.youtube.com/watch?v=4IyJm1i__ag), by Jono Catliff
- [How Claude Code Ranked Me FIRST on Google](https://www.youtube.com/watch?v=gWNFna6fgS8), by Greg Isenberg
- [How I Use Claude Skills For SEO To Rank #1 On Google](https://www.youtube.com/watch?v=ysME1hVcN58), by Nico, AI Ranking
- [Learn 80% of AEO in 19 Minutes](https://www.youtube.com/watch?v=58MR03s0ev8), by Ahrefs
- [The Complete SEO and AI SEO Course for 2026](https://www.youtube.com/watch?v=7DRO4rEIHDk), by Surfer Academy
- [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills): its SEO audit gives a first answer with no account or key, and its advertising skill counts a check it could not run against coverage, never against health, with lines at 80% and 60%
- [anthropics/knowledge-work-plugins, seo-ai-visibility](https://github.com/anthropics/knowledge-work-plugins/tree/main/small-business/skills/seo-ai-visibility): the plain line to owners that nobody can make an assistant recommend a business, and the rule that page text written to an AI assistant is recorded as a finding
- [iannuttall/seo](https://github.com/iannuttall/seo): the orphan-page check as an ordinary computed rule, and measuring a title by its display width, which is why the 60-character title limit is reported as a hedge and not a rule
- [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo): per-page regression rules when two snapshots are compared, and checking every address before a request so a private one is refused
- [every-app/open-seo](https://github.com/every-app/open-seo): classing each fetch as ok, blocked, rate limited or error, and treating crawled text as hostile on its way into a report
- [seranking/seo-skills](https://github.com/seranking/seo-skills): that Google's Indexing API is only for pages with `JobPosting` or `BroadcastEvent` markup, so the audit never recommends it for ordinary pages
- [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills): the case against `llms.txt` as a default, which this plugin's position on that file follows
- [Google's robots meta tag documentation](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag): the snippet controls the crawl reports
- [RFC 9309, the Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309.html): how robots.txt groups and rules are read
- [Google's Google-Extended page](https://developers.google.com/crawling/docs/google-extended): why Google-Extended covers Gemini and not AI Overviews
- [Search Console Help on the Search generative AI control](https://support.google.com/webmasters/answer/16908024): the setting that can keep a site out of AI Overviews and AI Mode
- [Search Console API, searchanalytics.query](https://developers.google.com/webmaster-tools/v1/searchanalytics/query): the query history and AI Overviews data a capture saves
- [OpenAI's crawler page](https://developers.openai.com/api/docs/bots): what GPTBot, OAI-SearchBot and ChatGPT-User each do
- [Anthropic's crawler help article](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler): what ClaudeBot, Claude-SearchBot and Claude-User each do
- [Perplexity's crawler docs](https://docs.perplexity.ai/guides/bots): what PerplexityBot and Perplexity-User each do
- [Google's Search Console data anomalies page](https://support.google.com/webmasters/answer/6211453): two of the dated Google-side changes that compare warns about, the impression logging error and the end of FAQ rich results
- [Search Engine Journal on the num=100 change](https://www.searchenginejournal.com/google-modifies-search-results-parameter-affecting-seo-tools/556080/) and [Search Engine Roundtable on what it did to Search Console](https://www.seroundtable.com/google-search-console-data-num-block-40143.html): the September 2025 change compare also warns about, which Google's page does not list
- [The rise of the AI crawler, by Vercel and MERJ](https://vercel.com/blog/the-rise-of-the-ai-crawler): the December 2024 study behind the line that most AI crawlers do not run JavaScript, while Gemini's and Applebot's do
- [Whitespark's Local Search Ranking Factors](https://whitespark.ca/local-search-ranking-factors/): an expert survey of what moves a local business in Google Maps
- [A survey of generative engine optimization, arXiv 2607.14035](https://arxiv.org/html/2607.14035v1): why AI visibility is checked engine by engine, never as one score
- [AWS WAF's CAPTCHA and Challenge actions](https://docs.aws.amazon.com/waf/latest/developerguide/waf-captcha-and-challenge-actions.html): the header that marks an AWS challenge page, so it counts as blocked and not as a page that was read
- [Cloudflare's guide to detecting a challenge](https://developers.cloudflare.com/cloudflare-challenges/challenge-types/challenge-pages/detect-response/): the `cf-mitigated` header, read the same way
