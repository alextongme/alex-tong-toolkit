# The seven questions only the owner can answer

An audit can find what is on the page. It cannot find what the page was supposed
to be for. These seven are the gap, and an audit that skips them produces
confident nonsense — a correct report about the wrong goal.

**How to ask them.** One at a time, each with a recommended answer already filled
in, and only when the next step needs it. Never open with all seven: the first
turn produces a real report from public HTML, and questions come after the owner
has seen it work. If the repo, the site, or an earlier answer can settle a
question, go read it instead of asking.

**When there are a lot of them to collect at once** — a full engagement rather
than a spike — write `seo-answers.md` into the project with every question, a
blank, and a recommended default pre-filled. The owner edits the file, you read
it back. Local, versionable, survives sessions, and nothing leaves the machine.
Never a hosted form.

---

### 1. List every public profile you own

Exact URLs, no share or tracking parameters.

**Why it decides something:** this is the `sameAs` graph, and most sites have
never set it up (the [Web Almanac 2024](https://almanac.httparchive.org/en/2024/structured-data)
found its most common target, Facebook, on under 5% of mobile pages). `sameAs`
is how a site tells Google which profiles belong to the same entity; Google
treats it as a hint, not a guarantee. One site listed eight profiles and was
missing three real ones; another had `LocalBusiness` schema with no `sameAs` at
all.

**Recommended default:** every profile the audit already found linked from the
site, plus the obvious absences for their field. Read the footer and the contact
page before asking.

**Owners forget the accounts they do not think of as profiles.** Ask about the
channels their post scheduler publishes to (Buffer, Later, Hootsuite) and any
dormant syndication accounts (dev.to, Hashnode, Medium). On alextong.me on
2026-09-22, those turned up three more real profiles the owner had not listed,
two of them from Buffer's channel list.

**Then ask where they are listed that they never listed themselves.**
Directories, registries and aggregators build profiles from public records (a
professional registry, a licensing board, a data broker), and assistants can
repeat what those profiles say. A wrong phone number there often comes from an
upstream record, so find and fix the source, not each directory. For a business
with several offices or agent teams, ask which Business Profile is theirs and
which card Google shows for the brand name, because those can be two different
profiles.

**For a physical business, check the listings assistants draw on beyond
Google.** Each assistant reads a different set of sources, and BrightLocal's
[local AI visibility study](https://www.brightlocal.com/research/local-ai-visibility-study/)
(November 2026) found ChatGPT barely cited the Business Profile. A business that
exists only on Google is missing from the rest. Each of these is an owner
click-path:

1. **Bing Places** (bing.com/forbusiness): import the listing from the Business
   Profile. It feeds Bing search and Bing Maps, and Microsoft says it plans
   deeper Copilot integration
   ([Bing, October 2025](https://blogs.bing.com/search/October-2025/Introducing-the-New-Bing-Places-for-Business-Built-for-Business-Owners,-Powered-by-Research)).
2. **Apple Business** ([business.apple.com](https://business.apple.com/); older
   guides call it Apple Business Connect): claim the Apple Maps location.
3. **The dominant review site for the category:** search the category and the
   city signed out, note which review site ranks, and claim the listing there.
4. **Best-of lists and industry directories:** search `best [category] in [city]`,
   list the lists and directories on the first page, and mark which ones include
   the business. Getting onto one is outreach, an owner action (question 7).

### 2. Is there anyone else with your name or brand, and where do they outrank you?

**Why it decides something:** it changes the target from "rank for my name" to
"outrank a specific page," which is a measurable goal with a known competitor
instead of a vibe. It also tells you whether the name query is even winnable
inside 90 days.

**Recommended default:** whoever currently occupies the first page for the name.
Have them check signed out or in a private window, from the area their customers
search from: signed-in results can be personalised, and location changes results
even when signed out.

### 3. Which identities should stay unlinked?

**Why it decides something:** this is the one question where the wrong default
does real damage. Some accounts are deliberately separate — an alias, a side
project, a former business, anything under a different name. `sameAs` is an
assertion that these are the same entity, and it is published and crawled, so
treat it as public from the moment it ships.

**Recommended default:** none, and confirm it explicitly. Never infer that a
profile should be linked just because you found it.

### 4. What did the site used to be?

Old platform, old URLs, and roughly when it moved.

**Why it decides something:** inherited authority. Old URLs that still hold links
and still 404 are the cheapest win available, and they are invisible to a crawl
of the current site — the current sitemap does not know those paths ever
existed. Search Console's 404 report and the old platform's URL pattern are how
you find them.

**Recommended default:** check for a platform migration in the last two years.
If there was one, ask for the old URL shape, not a list.

### 5. What query do you actually want to win, and what would a win look like?

**Why it decides something:** it is the input every keyword-dependent check needs
and the audit cannot derive. "Keyword near the start of the title", "keyword in
the first 100 words", "one H1 containing the primary keyword" — none of those can
be checked without knowing the keyword for that URL.

The second half of the question matters as much as the first. *A win* might be
position 1 for a name, or three qualified enquiries a month, or being cited by an
AI assistant. These need different work and one of them is not a ranking goal at
all.

**Recommended default:** their own name for a personal site; the service plus the
city for a local business. Propose it and let them correct it.

**Ask what they will count.** Business Profile interactions and search clicks
can move the opposite way from the number the owner cares about, their
enquiries, because they count taps and clicks, not conversations. The reliable
count is the owner's own: a *how did you find this form* question on the
intake form, with a pre-filled link for each place the form is posted, so the
re-measure reads enquiries by source instead of guessing from clicks.

### 6. Service area and real competitors

For a business rather than a person.

**Why it decides something:** it scopes local schema, it decides whether a query
should be measured nationally or locally, and the competitor list the owner names
is often not the list that actually recurs in their SERPs. Both lists are
useful, and the disagreement between them is usually the most interesting finding
in the audit.

**Recommended default:** the area their existing customers come from, not the
area they would like to serve.

**Then record the Business Profile and its reviews on day 0.** Google says
complete, accurate details make a business more likely to show up in local
results, and that *"More reviews and positive ratings can help your business's
local ranking"* ([Tips to improve your local ranking](https://support.google.com/business/answer/7091)).
The owner reads these off the profile (Business Profile → Edit profile, then
Reviews), and they go into `seo-answers.md`, dated, to be read again at the
re-measure:

- **Profile:** primary category, extra categories, hours, special hours,
  verification status, and whether the address is shown or hidden.
- **Reviews:** the count, the rating, the date of the newest review, and the
  share with an owner reply.
- **How reviews are requested:** every customer, or only the happy ones. Asking
  only happy customers is review gating, and Google's
  [Maps content policy](https://support.google.com/contributionpolicy/answer/7400114)
  forbids merchants to *"selectively solicit positive reviews from customers."*

### 7. What can't be automated here?

Which platforms are click-path only, and who holds the logins.

**Why it decides something:** it sets expectations before any plan exists.
Profile edits, backlink outreach, review responses, and "request indexing" are
all owner actions. This plugin never drives a third-party platform in a browser —
it writes a numbered click-path and the owner clicks. Knowing up front which
steps land in that bucket stops a plan that quietly assumes access nobody has.

**Recommended default:** assume every third-party platform is click-path only
unless the owner says otherwise.

---

## What to do with the answers

Write them into `seo-answers.md` next to the snapshot folder, dated. They are
inputs to every future run: the 30-day re-measure reads them back to ask *what
did we say we would do, and did it happen?* An answer that lives only in a chat
window is an answer that gets asked for again in three weeks.
