# The on-page standard

What a page must satisfy at the moment it is written, and what an existing page
is checked against. Most items are standard on-page practice, stated plainly. Rows marked
*house heuristic* are this plugin's own thresholds, not published rules, and no search effect is
claimed for them. Retired rows keep their numbers, because other files cite rows by number.

**Three status values, and the distinction is the point:**

| Status | Meaning |
|---|---|
| `auto` | `seo.mjs` measures it from the server HTML. Report it as a fact |
| `keyword` | Cannot be checked without knowing which keyword this URL owns. Ask, or skip the item and say it was skipped |
| `manual` | A judgment call or a check the crawler does not make. Report as *not checked*, never as passing |
| retired | Struck through and kept only for its number. Never checked, never reported |

🔴 **Never report a `manual` item as a pass.** A skipped check reported as green
is the same failure as an unavailable source reported as a zero.

---

## 1. Title

| # | Item | Status |
|---|---|---|
| 1 | Title present and non-empty | `auto` |
| 2 | Title length recorded, as a **display note and not a defect** — see below | `auto` |
| 3 | Title unique across the site | `auto` (site-wide duplicate scan) |
| 4 | Main subject (the primary keyword) in the first words, so it survives truncation — a display hedge, not a Google rule | `keyword` |
| 5 | Reads as a human sentence, not a keyword list | `manual` |

> ⚠️ **On title length, because the 60-character rule is folklore.** Google has no character
> limit; it truncates a title to the width available on the reader's device, so sixty W's and
> sixty i's are not the same title. The character count is kept because it is a useful
> approximation and costs nothing, but it is reported as *this may truncate on a narrow screen*,
> never as a defect, and it is never the top finding in a report. A reference implementation in
> this field measures the real thing — glyph advances against an industry-estimated ~580px budget
> (Google publishes no figure) — which is the right answer for a product and more machinery than
> this check is worth.


## 2. Meta description

| # | Item | Status |
|---|---|---|
| 6 | Description present | `auto` |
| 7 | Length recorded, as a **display note and not a defect** — see below | `auto` |
| 8 | Unique across the site | `auto` |
| 9 | Describes this page accurately and specifically — Google asks for descriptions that are *"truly descriptive"*; a keyword and a call to action are copywriting choices, not Google rules | `manual` |

> ⚠️ **And the 70–160 rule is the same folklore, so it gets the same treatment.** Google:
> *"There's no limit on how long a meta description can be,"* and Google truncates the snippet
> *"as needed, typically to fit the device width."* Same mechanism as the title, same
> verdict — the count is a display estimate, never a defect, and never a finding on its own. Google
> also generates the snippet from page content most of the time, so a description outside the range
> may never be shown at all. Verified against Google's snippet documentation, 2026-09-20.

## 3. Headings

| # | Item | Status |
|---|---|---|
| 10 | `<h1>` count recorded — **a count, not a rule**, see below | `auto` |
| 11 | The `<h1>` is in the **server** HTML, not injected by client-side JavaScript | `auto` — this is the one that catches animated headlines |
| 12 | `<h1>` names the page's subject (Google may use it to build the title link) | `keyword` |
| 13 | `<h2>` presence recorded — a structure note, not a requirement | `auto` |
| 14 | Heading levels descend without skipping (no `<h2>` → `<h4>`) | `manual` |
| 15 | Headings describe sections rather than decorating them | `manual` |

> ⚠️ **There is no required number of headings, and this table used to imply one.** Google's own
> SEO Starter Guide lists the number and order of headings under the things it believes you
> shouldn't focus on: *"There's also no magical, ideal amount of headings a given page should
> have,"* and *"it doesn't matter if you're using them out of order."* John Mueller has said a page
> can rank with one `<h1>`, many, or none. So the counts above are **recorded and reported as
> structure**, never as defects, and a page with two `<h1>`s is not a finding. Re-checked 2026-12-10.
>
> **Two rows in this section survive that, and they are the ones worth having.** Item 11 — is the
> heading in the *server* HTML — is a real finding, because a heading that only exists after
> JavaScript runs is invisible to most assistants' fetchers, which do not run JavaScript (Gemini's
> and Applebot's do; measured by Vercel and MERJ in
> [The rise of the AI crawler](https://vercel.com/blog/the-rise-of-the-ai-crawler), December 2024). And an `<h1>` that is present but **empty** is an accessibility defect (the axe
> `empty-heading` rule) at any count, and leaves Google one fewer source for the title link. Item
> 14's descending order is an **accessibility** rule, which is a
> good reason to keep it; it is not a search one, and the report should not sell it as one.

## 4. Body content

| # | Item | Status |
|---|---|---|
| 16 | Word count recorded | `auto` |
| 17 | Word count recorded; under ~300 words on an indexable page is a flag to look at the page, **never a verdict** — Google: *"there's no magical word count target, minimum or maximum"* | `auto` |
| 18 | ~~Primary keyword appears in the first 100 words~~ — **retired**: no Google source sets a keyword position or word window. The part that holds is item 19 | retired |
| 19 | The question in the query is answered directly, near the top | `manual` |
| 20 | ~~Length within ~20% of the top-3 average for the target query~~ — **retired**: Google's Starter Guide says *"The length of the content alone doesn't matter for ranking purposes."* | retired |
| 21 | Duplicated blocks shared with another page — noted as an inefficiency or a source of reader confusion, **never as a penalty** (Google: duplicate content is not grounds for action unless it is meant to manipulate results) | `manual` |

## 5. URL and slug

| # | Item | Status |
|---|---|---|
| 22 | Slug is lowercase with hyphens | `manual` |
| 23 | Slug ≤ 60 characters — *house heuristic*: short slugs are easier to read and share; Google sets no URL length limit | `manual` |
| 24 | Slug uses readable words that describe the page — per Google's Starter Guide, keywords in the URL path alone have *"hardly any effect"* | `manual` |
| 25 | No long ID numbers in the slug (Google recommends readable words over IDs); dates and stop words are a style choice | `manual` |
| 26 | ~~URL depth ≤ 3 segments where the structure allows~~ — **retired**: folder depth is not a search signal (John Mueller, 2022: no search engine *"would care either way"*). Whether real pages link to it is item 49 | retired |

## 6. Canonical, indexing and crawl directives

| # | Item | Status |
|---|---|---|
| 27 | `<link rel="canonical">` present | `auto` |
| 28 | Canonical is self-referential, absolute, and matches the final URL after redirects | `manual` — the canonical is captured, the comparison is not made |
| 29 | `robots` meta tag read and reported | `auto` |
| 30 | `X-Robots-Tag` response header read and reported | `auto` — when it and the meta tag disagree, the **more restrictive** of the two applies |
| 31 | No accidental `noindex` on a page meant to rank | `auto` |
| 31a | **Snippet controls reported** — `summary.snippetLimited` lists pages carrying `nosnippet` or `max-snippet:N` (from the `robots` and `googlebot` meta tags and `X-Robots-Tag`) or `data-nosnippet` sections. Google: `nosnippet` *"will also prevent the content from being used as a direct input for AI Overviews and AI Mode"*; `max-snippet` caps how much of it they may use. Often deliberate, so a fact to confirm with the owner, not a defect; the page can still rank, so nothing else in the crawl shows it | `auto` |
| 32 | Page returns 200 | `auto` — a **soft** 404 (200 with not-found content) is `manual` |
| 33 | No avoidable redirect hops: two or more is cleanup, five or more is a crawl risk (John Mueller's advice is under five; Google's crawlers follow up to 10) | `auto` — every hop is recorded, not just the fact of a redirect |
| 34 | Google's chosen canonical matches yours | Search Console URL Inspection — needs setup |

> ⚠️ **The header does not outrank the meta tag, and this file used to say it did.** Google's rule
> is *"in the case of conflicting robots rules, the more restrictive rule applies"* — there is no
> precedence order between the header form and the tag form. In the common case the outcome is the
> same, which is why the error was invisible: a header `noindex` on a page whose meta tag says
> nothing does take the page out of the index. But it takes it out by being **more restrictive**,
> not by being the header — and read the other way round, the old wording gives the wrong answer,
> because a meta `noindex` is not rescued by an `index` in the header. Report the pair and the
> restrictive result, never a winner. Verified against Google's robots meta tag specification,
> 2026-09-20.

## 7. Document head

| # | Item | Status |
|---|---|---|
| 35 | `<html lang>` set — for screen readers; Google Search does not use it | `auto` |
| 36 | `charset` declared | `manual` |
| 37 | Viewport meta present | `manual` — Lighthouse covers it in `capture` |
| 38 | Favicon present | `manual` |
| 39 | No duplicate title or description tags on one page | `manual` — duplicates *across* pages are `auto` |

## 8. Social cards

| # | Item | Status |
|---|---|---|
| 40 | `og:title` present | `auto` |
| 41 | `og:description` present | `auto` |
| 42 | `og:image` present | `auto` — whether it **fetches** is `manual` |
| 43 | `og:url` present | `auto` — the match against the canonical is `manual` |
| 44 | `og:type` set | `auto` |
| 45 | `twitter:card` set | `auto` |
| 46 | Card image is 1200×630 or larger | `manual` |

## 9. Internal linking

| # | Item | Status |
|---|---|---|
| 47 | Internal links out, in body content — **counted, with no target number** | `auto` (count) |
| 48 | Anchor text is descriptive, not "click here" | `manual` |
| 49 | **Inbound internal links exist from a real page, not only the sitemap** | `auto` — the orphan check, counted per URL from the link graph, which since 1.5.0 includes the later pages of any list (`/blog/page/2` …) the crawled pages link to |
| 50 | The link runs both directions between the hub and the page — *house heuristic* for readers moving around a topic; no search rule asks for it, and Google asks only for one inbound link (item 49) | `manual` |
| 50a | **Pages on one subject link to each other** — `summary.relatedNotLinked`, since 1.8.0. Groups of up to 12 pages whose addresses look like one subject: a run of two or more words shared between path segments (`/pricing-guide`, `/tools/pricing-guide-checker`), or one folder (`/guides/a`, `/guides/b`). Each group lists the pairs where neither page links the other. *House heuristic*: Google says to think about which other pages would help a reader "and link to those pages in context", and asks for no number and no link in both directions. An address is a guess at a subject, and a link in a site-wide menu counts the same as one in the text, so every pair is a suggestion to read, never a defect to count | `auto` (candidates) — which pairs deserve a link is `manual`, and the owner's call |
| 51 | No orphan pages in the sitemap | `auto` — zero inbound links from any other crawled page, archive pages included. On a Wix blog, verify a remaining orphan by hand first: see the archive-page entry in `traps.md` |
| 51c | **Pages linked only from page N of a list** — `summary.linkedFromArchiveOnly`. Not orphans; Google's rule is a link from at least one page, and an archive page is one. Reported apart because the advice differs: an orphan needs a link, a buried post needs a reason to be read. `summary.archivePages.truncated` means the walk hit its cap and the orphan count is an upper bound | `auto` |
| 51a | **Every page the site links to is in the sitemap** — `summary.linkedNotInSitemap`, the inverse of an orphan. The crawl only fetches sitemap URLs, so a nav or CTA page nobody added to the sitemap (a booking page linked from every page on the site) only shows up here | `auto` — assets, date archives and pagination excluded |
| 51b | **No sitemap URL redirects** — `summary.sitemapRedirects`. A sitemap lists destinations, not doors; each entry is a URL to replace | `auto` |
| 51d | **No sitemap index points at another index** — `sitemap.nestedIndexes`. Google does not read past the first index level, so the sitemaps under a nested index go unread even though this crawl followed them. Each one is a finding: list its child sitemaps in the top index directly | `auto` |
| 52 | No links to 404s or redirect chains — a reader and crawl-efficiency fix, not a ranking penalty | `manual` — links are collected, not followed |

## 10. External linking

| # | Item | Status |
|---|---|---|
| 53 | Outbound links to other hosts — **counted, with no target number** | `auto` (count) |
| 54 | External hosts listed in the report | `auto` |
| 55 | ~~`rel="noopener"` on `target="_blank"` links~~ — **retired**: browsers now give `target="_blank"` links noopener behaviour by default, and current Lighthouse no longer runs the audit | retired |
| 56 | No links to dead or parked domains | `manual` |

> ⚠️ **The "3–5 internal, 2–3 external" targets were invented, so they are gone.** No primary
> source states a number; Google's Starter Guide says only *"link when you need to"* and recommends
> no count in either direction. The counts stay because the **link graph** built from them is what
> powers items 49 and 51 — inbound internal links and orphan pages — and those two are the most
> valuable checks in this file. A page with two internal links out is not a finding. A page with
> **zero inbound** links still is. Verified 2026-09-20.
>
> Item 50a rests on the same page of Google's guidance, read again 2026-12-11
> ([Link best practices for Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable),
> "Internal links: cross-reference your own content"). It says three things about a site's own
> links: every page you care about should have a link from at least one other page; think about
> what else on the site would help a reader of a page, and link to it in context; and there is
> "no magical ideal number of links". It says nothing about links running in both directions.
> So 50a suggests links between related pages and stops there: it never fails a page.

## 11. Structured data

| # | Item | Status |
|---|---|---|
| 57 | JSON-LD parses without error | `auto` |
| 58 | `@type`s present are listed | `auto` |
| 59 | The type **expected for this page kind** is present — `Article`, `LocalBusiness`, `BreadcrumbList`, `Organization`, `ProfilePage` (with `Person` as its `mainEntity`). `Service` is schema.org vocabulary with no Google feature behind it | `manual` |
| 60 | `Person` or `Organization` present on the site's identity pages | `auto` |
| 61 | `sameAs` captured verbatim and diffed between snapshots | `auto` |
| 62 | **The schema renders in the server HTML** — not inside an iframe or a third-party embed, where it is not on this page: assistants' fetchers never see it, and Google does not reliably credit it to this page | `auto` |
| 63 | Schema claims match what is visible on the page | `manual` |

> ⚠️ **What "renders in the server HTML" can and cannot conclude.** This crawler reads the HTML the
> server sends, which is the right thing to measure: it is what crawlers fetch first and all that most
> assistants' fetchers ever read (most do not run JavaScript; Gemini's and Applebot's do), and it is
> how an empty `<h1>` behind a typewriter animation gets caught. It is **not** everything Google
> sees, because Google renders JavaScript, and some themes, tag managers and site builders inject
> JSON-LD client-side. So the honest finding is **"not in the initial HTML"**, never "no schema" —
> the difference between a real finding and a confident falsehood on any site that injects its schema.


### Retired and ineligible rich results — do not recommend these

**Verified against Google's own documentation, not inherited from another tool.** Re-checked 2026-12-10.

| Type | Status |
|---|---|
| `HowTo` | Rich result **dropped** on mobile in August 2023 and on desktop on 2023-09-13; Google removed its documentation on 2023-09-14 |
| `FAQPage` | Restricted to *"well-known, authoritative government and health websites"* (announced 2023-08-08); the rich result then **stopped appearing** on 2026-05-07, and its documentation was removed on 2026-06-15 |
| Self-serving review stars — `aggregateRating` or `review` that a `LocalBusiness` or `Organization` puts on its own pages about itself | **Never eligible.** Google's [review snippet guidelines](https://developers.google.com/search/docs/appearance/structured-data/review-snippet): when the business controls the reviews about itself, those pages are *"ineligible for star review feature"*, including reviews shown through an embedded third-party widget. A review widget that promises stars in Google will not deliver them |
| `Dataset` | ✅ **Still supported** — powers Dataset Search, documentation current as of 2026-12-10 |

Two things follow, and the second one matters more:

1. **Never list `FAQPage`, `HowTo` or self-serving review stars as a page's missing schema.**
   Adding them earns no rich result. `FAQPage` and `HowTo` remain valid schema.org vocabulary and
   carry no penalty, so a page that already has them does not need them stripped — but they are not
   a finding, and recommending them is recommending work with no outcome.
2. **This was checked rather than copied.** A competing crawler read while this table was first
   written (2026-09) carried a hard-coded retired-type set that included `Dataset`, and `Dataset` is
   not retired. Their set is a reasonable shortcut inside their own tool and a bad fact to inherit.
   Consuming another tool's judgment uncritically is how a wrong constant travels.


## `llms.txt` — reported, never graded

**What the script does.** Every `robots` run and every crawl fetches `/llms.txt`, beside a made-up control path
that tells a real file from a host that answers 200 to anything, and prints whether the file is
present, absent or unknown. That line is a fact about the site. It is never graded, never counted
as a finding and never lowers a score. The rest of this section is why.

**The evidence points both ways, so this is an adjudication rather than a rule inherited from
any one source.**

- **For:** Lighthouse added an `llms.txt` audit in 13.2 (April 2026), and 13.3 (May 2026) put it
  in a new Agentic Browsing category in the default config. When a site serves the file, the audit
  checks how it is written: that it is not an HTML page, has an H1 heading, holds at least one
  link and is not too short. A missing file is marked not applicable, not failed. Server logs also
  show OpenAI fetching the file on some sites. Neither is a consumer. The Lighthouse audit checks
  the file's shape, not that anything reads it, and
  **a crawler fetching a file is not an assistant retrieving from it**; closing that gap is exactly
  what the flip condition below asks for.
- **Against:** the open-source
  [web-quality-skills](https://github.com/addyosmani/web-quality-skills/blob/main/skills/seo/SKILL.md)
  project treats it as opt-in: *"`llms.txt` is an experimental proposal, not a cross-vendor
  discovery standard."* It writes one only when the user asks or a documented consumer supports it,
  and never puts it before the basics: crawlable pages, clean HTML, accurate metadata and useful
  content.
- **And Google has settled the part only Google could settle.**
  [Google documents](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
  that `llms.txt` neither helps nor hurts Search, because Google Search ignores it. Gary Illyes has
  said Google does not support it and is not planning to, and
  [drew the comparison himself](https://www.seroundtable.com/google-parallel-meta-keywords-llmstxt-39862.html):
  *"it's very easy to draw a parallel between 1990's keywords meta tag and [llms.txt]"*, adding
  *"we all know how... useful the keywords meta tag became."* Re-checked 2026-12-10.

**This plugin takes the position against. It reports the file's presence and declines to grade it, rather than leaving it out.**
The file costs ten minutes and harms nothing, so the honest verdict is not *"don't"* — it is
**"there is no consumer of it we can name, so this is not a finding, and here is what would change
that."** Three reasons, in the order they matter:

1. **No named consumer.** A check earns its place by naming who reads the thing. Google Search
   has explicitly said it is not one, Lighthouse's audit only checks how the file is written,
   and nobody has produced a documented, verifiable consumer in search or in an
   assistant's retrieval path. Until someone does, recommending it is recommending
   faith.
2. **It competes for the one action.** Every audit here ends with *one thing to do this week*. A
   ten-minute task with no named consumer that displaces a crawlable H1 or a reachable page has
   cost the owner real ground.
3. **It is the shape of finding this plugin exists to refuse.** Easy, satisfying, ticks a box,
   moves nothing measurable. The same argument retired `FAQPage` above.

**What would flip it**, stated so the decline can be revisited on evidence rather than mood: a
major assistant documenting that it reads `llms.txt`, or field evidence that a site's content
reached an assistant through one. If the owner asks for the file, write it — it is their site, and
the ask is reasonable. Just never bill it as a visibility win.


## 12. Images

| # | Item | Status |
|---|---|---|
| 64 | Every image has an `alt` attribute | `auto` |
| 65 | `alt` text is descriptive, not the filename | `manual` |
| 66 | Descriptive filenames | `manual` |
| 67 | Modern format (WebP / AVIF) where supported | `manual` |
| 68 | Under ~200 KB each — *house heuristic*, not a published threshold; Lighthouse's image-delivery insight measures the real savings | `manual` |
| 69 | `width` and `height` set, so layout does not shift | `manual` |
| 70 | Below-the-fold images lazy-loaded | `manual` |
| 70a | **The `Person` schema `image` is rendered on the page that declares it** — `summary.entityImagesNotShown` | `auto` |

## 13. Authorship and trust

| # | Item | Status |
|---|---|---|
| 71 | Named author, not "admin" — a brand is a valid author when the organization wrote the page (Google accepts `Organization` as an author type). `summary.authorEntities` lists every author the pages declare, with its schema type and page count. A `Person` whose name is a company, an agency account or a placeholder (observed on one site, 2026-09: an agency account named as the author of hundreds of posts) is the finding; whether the name is a real person is the reader's call | `auto` (declared author) + `manual` (is it a real person) |
| 72 | Author credentials stated, and an author page exists | `manual` |
| 73 | At least one declared date plus a date the reader can see; both published and updated is better. Read per page as `datePublished` / `dateModified` from the page's own JSON-LD or `article:published_time`; `summary.publishedByYear` ages a section without a second crawl. `unknown` means the page declares no date, which is itself the finding | `auto` (declared date) + `manual` (visible date) |
| 74 | First-hand evidence on the page: a number, a screenshot, an outcome | `manual` |
| 75 | Claims that need a source have one | `manual` |

## 14. Accessibility and delivery

| # | Item | Status |
|---|---|---|
| 76 | Semantic HTML5 landmarks | Lighthouse, via `capture` — one `main` landmark only; the rest `manual` |
| 77 | Contrast meets AA | Lighthouse |
| 78 | Visible focus states | `manual` — Lighthouse lists focus only as a manual item |
| 79 | Skip link to main content | `manual` |
| 80 | Touch targets ≥ 24×24 CSS px (WCAG 2.2 AA) | Lighthouse (`target-size`) |
| 81 | Body text ≥ 16px — a legibility note, not a search factor | `manual` |
| 82 | Core Web Vitals captured for mobile and desktop | `auto` (PageSpeed) |

## 15. Page-kind extras

**Long-form (1,500+ words)**

| # | Item | Status |
|---|---|---|
| 83 | Table of contents with jump links | `manual` |
| 84 | Back-to-top control | `manual` |

**Service or local pages**

| # | Item | Status |
|---|---|---|
| 85 | Call to action above the fold | `manual` |
| 86 | Click-to-call on mobile | `manual` |
| 87 | Trust signals: reviews, credentials, guarantees | `manual` |
| 87a | **Business Profile reviews recorded** — the review count, the rating, the date of the newest review and the share with an owner reply, plus how reviews are asked for (from every customer, or only happy ones). Owner click-path: Business Profile → Reviews → record the four numbers, and save them with the snapshot on day 0 and again at the re-measure | `manual` |
| 88 | Hours and service area stated in text, not only in an image | `manual` |
| 89 | `LocalBusiness` schema with `sameAs` | `auto` (presence) |
| 89a | **`LocalBusiness` properties filled in** — Google requires `name` and `address` and recommends, among others, `telephone`, `openingHoursSpecification`, `geo` and `url`. The values match the page text and the Business Profile. An empty block passes item 89's presence check, so read the properties | `manual` |
| 90 | Schema `name` matches the Business Profile (Google's guideline: the business's real-world name, used consistently) and the main directory listings (local-citation consistency practice) | `manual` |
| 90a | **One page for each service the business sells** — take the service list from the owner, match each service to a sitemap URL by slug, title or `<h1>`, and report the services with no page | `keyword` — needs the owner's service list |

> **Sources for the local rows, read 2026-12-10.** Google's
> [local ranking tips](https://support.google.com/business/answer/7091): *"More reviews and positive
> ratings can help your business's local ranking."* BrightLocal's
> [2026 consumer review survey](https://www.brightlocal.com/research/local-consumer-review-survey/)
> found 74% of consumers care only about reviews from the last three months, which is why 87a
> records the newest date. Google's [Maps content policy](https://support.google.com/contributionpolicy/answer/7400114)
> forbids selectively soliciting positive reviews or offering incentives for them, which is why 87a
> asks how reviews are requested. The property list in 89a is from Google's
> [local business structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business)
> documentation. Item 90a rests on an expert survey, not a Google statement: *"Dedicated Page for Each
> Service"* ranked second among AI-search factors in
> [Whitespark's Local Search Ranking Factors 2026](https://whitespark.ca/local-search-ranking-factors/).

---

## The pattern in the statuses

Almost every non-`auto` item is one of two things: a cheap parser addition, or a
**keyword → URL map that does not exist yet**. The second is the real finding.
Until each URL has a declared keyword, items 4 and 12 — the title and the `<h1>` —
cannot be checked at all, and item 90a needs the owner's list of services. Of the
keyword items, title and `<h1>` relevance matter most; a keyword in the URL barely
matters, and page length on its own does not (items 18 and 20 are retired for
that reason).

## And the check that outranks the whole table

Every item above can pass on a page that should never have been written. On one
site (observed before this file was written, 2026-09), four pages passed all of it
and pulled 3 clicks from 174 impressions; the lane they targeted had an estimated
120 searches a month in it. One audit, illustrative, not a rule.

**Run the demand checks before the health checks matter:** is there demand for
this query, is the page linked from a real page, and does the query sit behind
something the owner actually sells?
