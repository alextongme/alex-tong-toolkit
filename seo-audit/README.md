# SEO Audit

**Version 1.8.4** · two skills for Claude Code and Codex · no account required · MIT

Audits what search engines and AI assistants can actually see on your site, then
freezes a dated snapshot so the same command in 30 or 90 days produces a real
before/after instead of a feeling.

The first run needs no credentials, no account and no API key. It reports which
AI crawlers are allowed in, crawls every URL in your sitemap plus the later pages
of any list they link to, checks your entity
graph, reconciles the sitemap against what is live, and captures the baseline.
Connecting Search Console later adds index state, Google's chosen canonical per
URL, and query history — it is an upgrade, not a prerequisite.

**No code project required.** Squarespace, Wix, Shopify, hosted WordPress,
anything: almost every check is an HTTP request to your public site, reading the
raw HTML that crawlers fetch first (Google also runs JavaScript; this does not).
The rest are listed under *Every outbound request this plugin makes*. If
you have no repository to open, the
config and your snapshots live in `~/seo-audits/<your-site>/` and every command
finds them from anywhere.

Questions and bugs go in [this repo's issues](https://github.com/alextongme/alex-tong-toolkit/issues); the changelog is the Versions list at the end.

Would rather I run it? I send a free SEO & AI visibility report for your site.
It includes the part this plugin leaves to you: asking ChatGPT, Perplexity and
Google's AI answers who they name for your kind of business, with every answer
recorded. [alextong.me/services/ai-visibility](https://alextong.me/services/ai-visibility?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=post-body).

## Install

Inside Claude Code:

```
/plugin marketplace add alextongme/alex-tong-toolkit
/plugin install seo-audit@alex-tong-toolkit
```

Adding the marketplace installs nothing on its own — each plugin is installed
separately. To update, run `claude plugin update seo-audit@alex-tong-toolkit` in
a terminal and restart Claude Code, or update it from `/plugin` inside Claude
Code.

In Codex or the ChatGPT desktop app, run these in a terminal:

```
codex plugin marketplace add alextongme/alex-tong-toolkit
codex plugin add seo-audit@alex-tong-toolkit
```

To update there, run `codex plugin marketplace upgrade alex-tong-toolkit`, then
the add command again. Codex's sandbox turns network access off by default and
asks before a command writes outside your project, so expect it to ask when the
audit crawls your site.

Requires Node 18 or newer, already present if you run any modern JS tooling. The
script has zero dependencies and never touches your lockfile.

## Use it

Open Claude Code anywhere — in your site's repo if it has one, or in any folder
if it does not — then run one of these. In Codex, type `$` in place of `/`
(`$seo-audit quick`); in the ChatGPT desktop app, type `@` and pick it.

| Command | What you get |
|---|---|
| `/seo-audit` | The full audit: AI-crawler access, instrument check, on-page crawl, entity graph, sitemap reconciliation, and a dated baseline |
| `/seo-audit quick` | The same checks without the baseline prompt or the owner questions |
| `/seo-audit compare baseline t1` | A like-for-like diff of two snapshots |
| `/seo-setup` | Connect Search Console, PageSpeed and Bing, and prove each key actually works |

Plain language works too — "audit my site's SEO", "can ChatGPT see my site?",
"why isn't my name showing up on Google?"

The script can also be run directly, without Claude:

```bash
node seo.mjs init --site https://example.com    # or bare, inside your site's repo
node seo.mjs robots --site https://example.com
node seo.mjs canary
node seo.mjs capture --label baseline
node seo.mjs compare baseline t1
```

## What comes back

A crawler-access table that names the claim, not just the bot:

```
  GPTBot               allowed        (OpenAI — training)
  OAI-SearchBot        blocked        (OpenAI — surfaces sites in ChatGPT search)

  no    Can ChatGPT search show this site?             (OAI-SearchBot)
  yes   May OpenAI train on this site's pages?         (GPTBot)
```

Those are different bots and different questions. Blocking the training crawler
says nothing about whether ChatGPT Search can cite you, and most write-ups
collapse the two.

Then an instrument check, which runs before any result is believed:

```
  PASS  crawler          parse https://example.com/
  PASS  sitemap          discover a sitemap for https://yoursite.com
        27 page urls from https://yoursite.com/sitemap_index.xml
        (robots.txt Sitemap:, a sitemap index; 3 child sitemap(s) read)
  n/a   search-console   not connected
  UNKN  bing             0 rows
```

`n/a` and `UNKN` are not zeros. A source that cannot answer is reported as a gap
in coverage, never as "nothing found" — that distinction exists because a
silently broken tool and an empty world look identical from inside one query.

Then the findings, ranked, each with the URL and the value that failed the
check; what could not be checked and why; and **one action for this week**.

## What it refuses to do

- **It never promises a ranking position.** Nobody can. It reports what is true
  now and what changed since the last snapshot.
- **It never writes your page content.** A content finding comes back as a brief
  with the research filled in and one field deliberately blank: the angle only
  you have. And "the demand is real, don't write this" is a legitimate result.
- **It never edits your project's own files.** In Claude Code the audit skill
  has the editing tools (`Edit`, `MultiEdit`, `NotebookEdit`) taken off its
  tool list. It can still run commands and write new files, which is how it
  runs its script and saves what it found. The only files it is told to create
  are `seo.config.json` and the snapshots (or, for a quick look with no
  baseline, one crawl file). Codex does not read that list, so there the skill
  leaves your files alone because it is told to.
- **It never drives a browser on a third-party platform.** Profile edits,
  backlink outreach and index requests come back as numbered click-paths.
- **It never prints a credential.** Keys live in your keychain, are read by the
  script, and are reported only as works / does not work.
- **It never promises an AI recommendation.** It improves how accurately your
  site can be read, understood and quoted. Nobody can make an assistant
  recommend a business, and anyone selling that is selling nothing.
- **It never fetches a private address.** Every URL, including every redirect
  hop, is checked before the request: non-HTTP schemes, loopback, private
  ranges, link-local and cloud-metadata endpoints are refused with a reason.
  A sitemap is a list somebody else wrote, and on a client's site that somebody
  is not you.

## Every outbound request this plugin makes

Nothing here phones home. There is no telemetry, no analytics and no upload.
Requests go to four kinds of place: your own site, Google's PageSpeed Insights
(with no key until you add one), the APIs you connected with your own
credentials, and two fixed public pages used as known-answer controls:

| Host | When | Why |
|---|---|---|
| **Your site** (from `seo.config.json`) | `robots`, `canary`, `onpage`, `capture` | `robots.txt`, the sitemap it declares (or `/sitemap.xml`, `/sitemap_index.xml`, `/wp-sitemap.xml`), any child sitemaps, one GET per page URL, and one GET per later page of any list those pages link to (`/blog/page/2`, `?page=3`), up to 300. A `robots` run and every crawl (`onpage`, `capture`) also fetch `/llms.txt` and one made-up control path beside it, and send your home page three requests that carry an AI crawler's name in the user agent (GPTBot, ClaudeBot, PerplexityBot), to see what your host does with them |
| `www.googleapis.com` | `capture`, `canary`, `doctor` | PageSpeed Insights, which works unauthenticated; your own API key moves the calls onto your own Cloud project's quota instead of the shared one. If you configured Search Console, also its site list and Search Analytics, read-only |
| `oauth2.googleapis.com` | `capture`, `canary`, `doctor` | Exchanges your Search Console service-account key for an access token |
| `searchconsole.googleapis.com` | `capture` | URL Inspection, read-only |
| `ssl.bing.com` | `capture`, `canary` | Bing Webmaster API, only if you configured a key |
| `example.com` | `canary` | Known-answer control for the HTML parser: one GET of the page. PageSpeed is also asked to test it, which is a request to `www.googleapis.com` |
| `www.google.com/robots.txt` | `canary` | Known-answer control for the robots parser |

Search Console and Bing are skipped entirely when you have not configured them.

## Where your data goes

Nowhere. Snapshots are written to `seo-snapshots/` beside your config, `chmod 600`,
because a snapshot contains your Search Console query data — that is your
private data even though your site is public. Add `seo-snapshots/` to
`.gitignore` if you would rather not commit it.

## Setup, honestly

The Search Console grant on each property cannot be scripted: the API has no
way to add a user. Around it sit a Google Cloud project, a service account and a
JSON key — about ten minutes of clicking, once. `/seo-setup` walks you through
it and then **exercises every key** (`doctor` for Search Console, `canary` for
PageSpeed and Bing), because a key that exists and a key that works are
different facts.

Three things that catch people:

- Use a **service account**, not the OAuth desktop flow. A project whose OAuth
  consent screen is still in "Testing" is issued a refresh token that expires in
  7 days, and the next capture fails quietly. A service account has no consent
  screen and cannot hit that rule.
- Add the service account as **Owner**. That rules the permission question
  out; Google's permission table also gives Full users URL Inspection, so Full
  is the fallback if Owner is not on offer.
- **Search Console is not retroactive.** It starts collecting the day anyone
  first adds the property, verified or not, and never backfills. Up to 16 months
  of query history is what a property someone added long ago gives you; a
  property nobody ever added starts at zero today and takes a few days (up to a
  week for a brand-new site) to show its first rows.

## Troubleshooting

- **"No site."** Run `node seo.mjs init`, or pass `--site https://example.com`.
  `init` reads `package.json`, `next-sitemap.config.js`, `astro.config.mjs` and
  `public/CNAME` before giving up.
- **Coverage came back `insufficient`.** Under 60% of your sitemap URLs were
  fetched, so no summary verdict is given at all. The failing URLs are listed in
  the snapshot with the reason for each; usually it is rate limiting, a firewall
  turning the crawler away, or a sitemap pointing at dead paths.
- **A source says `UNKN`.** It answered, but not with something only a working
  source could return. Treat it as unavailable and check the credential with
  `/seo-setup`.
- **`compare` says a snapshot is missing sources.** Expected when the two
  snapshots were taken with different credentials connected. The diff still
  runs, and the header names what is missing from which side.

## Credits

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

## Versions

- **1.8.4** (2026-12-19): the report `compare` saves
  (`compare-<a>-vs-<b>.txt`) is now readable only by you, like the snapshots.
  It lists your Search Console queries, and it was saved readable by every
  user on the computer. A report saved by an earlier version keeps its old
  permissions until you run that `compare` again or `chmod 600` it.
- **1.8.3** (2026-12-19): a fact-check of the plugin's own claims. A
  `robots.txt` that answers 429 gets its own message: RFC 9309 does not cover a
  429, so the message now cites Google's documented handling and keeps the RFC
  for 5xx and no answer. The `llms.txt` line no longer says Lighthouse only
  looks for the file: its audit, added in 13.2, checks how a served file is
  written. Docs: `checks.md` says what the script does with `llms.txt` (fetched
  on every `robots` run and crawl, reported, never graded); the list of outbound requests
  names the `llms.txt` fetch, its control path, the three AI-crawler probes and
  keyless PageSpeed; the num=100 change is cited to the trade press, since
  Google's anomalies page does not list it; the line that most AI crawlers do
  not run JavaScript names its source; one sentence in the skill that sat too
  close to its source is reworded and credited; and the credits name six more
  public SEO skills and tools that shaped parts of the plugin.
- **1.8.2** (2026-12-18): both skills say where the plugin's files are when
  `${CLAUDE_PLUGIN_ROOT}` is empty, as it is in Codex: the folder that holds
  `skills/`, `scripts/` and `references/`, two folders up from each skill's
  folder. The audit's mode and URL are described as the text typed after the
  skill name, which Codex does not fill in for `$ARGUMENTS`, and commands named
  to the user use `$` in Codex in place of `/`. The script, the checks and
  the report are unchanged, and nothing changes in Claude Code.
- **1.8.1**: a page counts as fetched only when the site actually served it.
  A page answered with a 403, a 429, a 5xx or a bot challenge used to count as
  fetched, because only a fetch that failed outright was left out. On a site
  whose firewall turned the crawler away, every page answered 403, the crawl
  was graded "100%", and the summary listed every page as missing its title,
  description and canonical: the refusal page read as the site. Those pages
  now lower coverage, are listed under `failedUrls` with their status, and
  stay out of every health figure. Also: an AWS WAF challenge (a 202 with
  `x-amzn-waf-action: challenge`) and CAPTCHA (a 405) are classed `blocked`;
  the 202 used to read as a healthy empty page.
- **1.8.0**: the crawl lists pages on one subject that do not link to each
  other. `summary.relatedNotLinked` groups up to 12 pages whose addresses share
  a run of two or more words (`/pricing-guide`, `/tools/pricing-guide-checker`)
  or one folder, and names each pair where neither page links the other. Before
  this the only link check was the orphan check, which a page passes with one
  inbound link, so a guide, its tool and its case study could each be linked
  from somewhere and still not from each other. These are suggestions, not
  findings: Google says to link related pages "in context" and asks for no
  number and no link in both directions (read 2026-12-11), and the skill asks
  the owner which pages really belong together. `null` on a sample. New item
  50a in `references/checks.md`.
- **1.7.0**: a fact-check of every claim in the plugin against Google, Bing,
  RFC 9309 and each AI company's own crawler pages, read 2026-12-10. The
  robots.txt parser now follows RFC 9309: a blank line no longer ends a group
  (a `GPTBot` block with a blank line before `Disallow: /` used to read as
  allowed), every group naming a bot is merged, `Disallow: /*` closes the site,
  an equal `Allow: /` reopens it, a 404 robots.txt means no rules, and Applebot
  falls back to the Googlebot group. The crawler table adds Googlebot, Bingbot
  and Applebot, and stops saying Google-Extended controls AI Overviews: it does
  not, Googlebot and a Search Console setting do. ChatGPT-User and
  Perplexity-User carry their operators' note that robots.txt may not bind
  them. `capture` reads Search Console's generative AI data (`aiDaily`,
  `aiPages`, `aiTotals`; data from 2026-05-18), and `compare`
  diffs it. The crawl reports `nosnippet`, `max-snippet` and `data-nosnippet`
  (`summary.snippetLimited`) and nested sitemap indexes, which Google does not
  read. URL inspection stops at Google's 2,000-a-day quota. The chance band is
  ±2√(A+B), the noise on a difference, not ±2√N. Three dated Google-side
  events join the compare warnings (an impression logging error from
  2025-05-13 to 2026-04-27, num=100 reworded, FAQ rich results gone
  2026-05-07). Docs: Search Console history starts when anyone adds the
  property, not at verification; Owner is the safe permission, not a
  requirement; a PageSpeed key gives your own quota; folklore rows in the
  on-page standard are retired or labelled house heuristics; the assistant
  protocol runs each prompt three times; the owner questions add the listings
  assistants draw on and a day-0 Business Profile and reviews record; the
  update command is `claude plugin update`.
- **1.6.1**: the link graph reads unquoted `href` values. Some hosted
  store templates write their product grids as `href=/shop/p/item`, and the
  crawl skipped them, so every product page read as an orphan.
- **1.6.0**: a month of client runs, folded back in. Three crawl corrections:
  a sitemap URL whose canonical names another page is an alias and no longer
  reads as an orphan, nor its target as linked-but-not-in-sitemap (a builder
  that lists the home page as `/home` while every page links `/`);
  `multipleH1` counts distinct heading text, so a layout that renders one
  heading twice is one heading; a PageSpeed run with a null score carries
  Lighthouse's reason (`NO_LCP` and friends) instead of a bare null. The
  `seo-audit` skill documents `--skip`, reads an all-5xx crawl as a bot filter
  rather than broken pages, counts re-measure dates from the last change,
  reads a diff after deliberate deletions, and names the three export-only
  Search Console views. `seo-setup` covers a site inside a corporate domain.
  The owner's-report, must-ask and traps references pick up the rest: no
  competitor names in anything the owner signs, drafts over skeletons on
  health pages, the proposal check before delivery, registry-sourced listings,
  counting enquiries by source, and the builder defaults that look like
  findings.
- **1.5.0**: the crawl now walks the later pages of every list the site links
  to (`/blog/page/2` … `/blog/page/N`, `?page=3`, `<link rel="next">`), up to 300
  of them, and counts the links they carry. A sitemap is right to leave those
  pages out, but the posts listed on them are linked by Google's own rule, and
  without this pass every post past the first page of a blog read as an orphan
  (most of a blog's posts on one site). Two new summary fields:
  `linkedFromArchiveOnly` (in the sitemap, linked only from page N of a list:
  buried, not orphaned) and `archivePages` (how many were walked, and
  `truncated` when the cap was hit, which makes the orphan count an upper
  bound). Per page, `inboundFromArchiveOnly`. New trap: Wix serves one post
  fewer per archive page to anything that is not Googlebot, so a remaining
  orphan on a Wix blog is checked by hand before it is reported.
- **1.4.0**: an owner's version of the report for client work, offered after the
  technical one (`references/client-report.md`): plain words, five findings, the
  roadmap in do-order. `compare` now prints the chance band under clicks
  (±2√N), refuses totals from windows of different lengths, and warns when two
  windows straddle a dated change on Google's side (the first on the list is
  `&num=100`, September 2025). The report separates the 30-day "did it land"
  re-measure from the 90-day "did it work" one. New traps: withheld keyword
  volume in sensitive categories, and the schema business name that comes from a
  settings box (checks.md row 90). The skill names the two day-0 readings that
  only exist in the UI, and the two routes when a Bing key can't see the site.
- **1.3.0**: `--max-pages` samples across the site instead of taking the first N
  URLs in sitemap order, which on a sectioned site was the first section and nothing
  else (on a large sectioned site, 2026-09-24, the first 2,000 never reached most
  of its sections). URLs are grouped by first path segment, each group gets a share, and
  picks are hash-ordered so a re-run fetches the same pages; `sitemap.strata`
  records the split. On a sample, orphans and inbound links are `null` instead of
  false zeros, `linkedNotInSitemap` checks against the whole sitemap, and `compare`
  diffs only pages both samples hold, with no false "page gone".
- **1.2.1**: Three fixes found on a site too large to crawl. `--max-pages 2000` was refused
  because the number typed equalled the ceiling; any explicit value is now a sample.
  A `capture` whose crawl fails now ends on a red "Snapshot INCOMPLETE", exits 1
  and writes `complete: false` to the manifest, where it used to print a green
  "Snapshot written" over a folder with no `onpage.json`. Bing's endpoint count is
  read from the response (five, since `feeds` was added) instead of a hard-coded
  four, so all five refusing reads "unavailable", not "partial, -1/4".
- **1.2.0** — The snapshot now reads what each page says about itself:
  `datePublished`, `dateModified` and `author` per page, from the page's own
  JSON-LD with `article:published_time` as the fallback. Four new summary
  fields follow from that and from the link graph: `authorEntities` (every
  declared author with its schema type and page count, so a `Person` that is
  really a brand or an agency account is visible), `publishedByYear`,
  `linkedNotInSitemap` (pages the site links to that the sitemap omits, the
  inverse of an orphan) and `sitemapRedirects` (sitemap URLs that 301). The
  orphan list is de-duplicated when a sitemap URL redirects to another sitemap
  URL. Items 51a, 51b, 71 and 73 in `references/checks.md` are now `auto`.
- **1.1.0** — Retired five pieces of SEO folklore the plugin was repeating:
  title and description lengths are display notes, heading and link counts
  are structure, none of them a defect on its own.
- **1.0.0** — First release. Sitemap discovery that reads the `Sitemap:` line
  out of `robots.txt`, falls back to the common CMS paths, and follows a
  sitemap index instead of reporting its child sitemaps as pages. Per-URL regression rules in `compare`, an
  inbound-link graph behind the orphan check, four-valued fetch classing so a
  bot challenge cannot read as a broken page, response-header checks including
  `X-Robots-Tag`, and a URL guard on every request. `init`, `robots`, `canary`, `onpage`, `capture`,
  `compare`, `list` and `doctor`; the `seo-audit` and `seo-setup` skills; the
  on-page standard, the owner questions, the trap list and the AI-assistant
  protocol under `references/`.

Found a bug, or a finding you disagree with?
[Open an issue](https://github.com/alextongme/alex-tong-toolkit/issues). If it saved you time, a star on
this repo tells me which skills to make more of.
