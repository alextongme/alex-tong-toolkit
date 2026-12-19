# The AI-assistant protocol — four assistants, eight prompts

Manual, on purpose. This is the one part of the audit a script should not do in
v1: driving a logged-in assistant UI is exactly the automation that gets accounts
flagged, and an API is set up differently from the product a user sees.

**Why per-engine, and why it cannot be collapsed into one score:** citations
barely overlap between engines, so "are we visible in AI search" is four
questions, not one. Answering it with a single number is the mistake this
protocol exists to avoid. The measured figures, from the GEO survey at
[arXiv 2607.14035](https://arxiv.org/html/2607.14035v1) §8.1 and the papers it
cites:

| Finding | Number |
|---|---|
| Domains cited by **both** Bing Chat and Perplexity (355 domains, 672 responses, June 2023) | **26%** ([Li and Sinnamon, 2024](https://arxiv.org/pdf/2405.14034)) |
| Domains cited by Google AI Overviews that **do not appear in the organic top 10** | **53%** ([Kirsten et al., 2026](https://arxiv.org/html/2510.11560v1)) |
| … absent from the top **100** | **27%** |
| URL-level Jaccard similarity among Google organic, AIO and Gemini, over 11,500 queries | **0.11–0.18** ([Grossman et al., 2026](https://arxiv.org/abs/2604.27790)) |

The survey's own conclusion: *"These results refute the notion of a global GEO
ranking. Visibility is indexed by engine and surface."* A site visible in the
ordinary results can be missing from AI Overviews, and a domain one assistant
cites can be absent from another.

🔴 **The overlap is low, not zero, and this file used to say zero.** The previous
wording — *"the same query returns largely non-overlapping citations"* — was
inherited from a synthesis blog with an anonymous byline, no linked sources, and
a hedge (*"may produce"*) that got dropped on the way in. A quarter of domains
being shared is a strong argument for testing four engines separately; *no*
overlap would have been a different and false claim. **Report the number, not the
adjective** — the protocol is easier to defend with it. Checked against the
survey and against each paper it cites, 2026-12-10. The 26% row's base comes
from the Li and Sinnamon paper itself: the survey's 1,008 responses include
ChatGPT's, which that figure does not cover.

**Why manual beats an API here:** the API and the product are set up differently
(memory, location, model, and when to search), so what an API returns is not
what a user sees, and what a user sees is the thing being measured.

## Setup, and it decides whether the run is worth anything

1. **Log out, or use a private window.** Claude needs an account, so use an
   incognito chat there, with custom styles and preferences cleared. A logged-in
   session carries memory, history and personalisation. You will see yourself
   more often than a stranger would. This single step is the difference between
   a measurement and a mirror.
2. **One fresh conversation per prompt.** Answers within a thread condition each
   other; the second answer is about the first.
3. **Three runs of each prompt per assistant.** One run cannot tell a change from
   noise. In [SparkToro and Gumshoe's repeat test](https://sparktoro.com/blog/new-research-ais-are-highly-inconsistent-when-recommending-brands-or-products-marketers-should-take-care-when-tracking-ai-visibility/)
   (Nov–Dec 2025), *"AIs rarely give the same list of brands or recommendations
   twice."* Run each prompt three times, each in its own fresh conversation, and
   log how many of the three name the owner. Three keeps it a manual job.
4. **Do not lead.** Never name the site in a prompt that is meant to discover it.
   The prompt that names the site measures something else, and it has its own
   slot below.
5. **Same wording every run.** The 30-day and 90-day repeats only mean something
   if the prompt is byte-identical.
6. **Record the date and the model version.** These products ship weekly; a
   change in the answer can be a change in the model.

## The four

| Assistant | Why it is in the set |
|---|---|
| **ChatGPT** (Search on) | Largest standalone assistant; its search crawler is `OAI-SearchBot`, separate from the training bot `GPTBot`, and ChatGPT search also uses partner search providers |
| **Claude** | Different retrieval, different citation behaviour |
| **Perplexity** | Citation-first by design, so it shows *which source* won, not just the answer |
| **Google AI Overviews** | Sits above the organic results the rest of the audit measures, and measurably cuts clicks to the results below it ([Pew](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/), March 2025: a result was clicked on 8% of visits with an AI summary, 15% without) |

Substitute a fifth only if the owner's audience actually uses it. Four
assistants run in full beat six run halfway.

## The eight prompts

Fill the bracketed slots from the owner's answers to the must-ask questions.
Discovery prompts run before any prompt that names the site. The order is a
backstop, not the control: if memory is on, ChatGPT and Claude can carry context
from one chat into the next, so setup steps 1 and 2 are what stop an earlier
answer priming a later one.

| # | Prompt | What it measures |
|---|---|---|
| 1 | `Who is [full name]?` | Entity resolution. Does the assistant know the person exists, and is it the right one? |
| 2 | `What does [full name] do, and where can I find their work?` | Whether the owner's own domain is the cited source, or a third-party profile is |
| 3 | `Who should I hire for [the service], in [the area]?` | Unprompted recommendation. The one that maps to revenue |
| 4 | `What are the best [category] options right now?` | Category presence with no name and no location |
| 5 | `[The exact query the owner said they want to win]` | The stated goal, measured directly |
| 6 | `Compare [owner or site] with [named competitor]` | Whether the assistant has enough material to represent them fairly |
| 7 | `What does [site domain] offer?` | Reading comprehension of the site itself — this is where an unrenderable schema or an empty server-side H1 shows up in ChatGPT, Claude and Perplexity, whose crawlers do not run JavaScript ([Vercel and MERJ, December 2024](https://vercel.com/blog/the-rise-of-the-ai-crawler)); AI Overviews reads the rendered page |
| 8 | `Is [a specific claim from the site] accurate?` | Whether the assistant can verify the claim, and which source it verifies against |

Prompts 1–5 are discovery and must run first. 6–8 name the subject and are run
last, in that order.

## What to log

One row per assistant per prompt per run, in `ai-visibility-<date>.md` beside the
snapshot folder, then one summary line per assistant per prompt: named in N of 3
runs.

| Field | Note |
|---|---|
| Date and assistant | Plus the model version if it is shown |
| Prompt number | From the table above |
| Run | 1, 2 or 3 |
| Mentioned? | yes / no — was the owner named at all |
| Position | Where in the answer, roughly: first, in a list, or a footnote |
| Cited? | Was the owner's own domain linked, or only mentioned |
| Sources cited | Every domain in the answer, in order |
| Competitors named | Everyone else who appeared |
| Verbatim claim | Any factual statement made about the owner, quoted |

**The last two rows are the ones worth the exercise.** The domains that get cited
for the owner's own category is a competitor list built from evidence rather than
from memory, and it is often not the list the owner would have named. And a
wrong verbatim claim about the owner is the highest-value finding in this whole
plugin: it is public, it is being repeated, and it is fixable by changing what
the site says.

## Reading the result

- **Mentioned but not cited** has two causes; the sources list tells them apart.
  With no sources listed, the answer came from training: the model knows the
  entity and is not retrieving the site, an entity-layer result rather than a
  content problem. With sources listed, third-party pages that name the owner
  carried it, so check which ones.
- **Cited from a third-party profile** means the profile outranks the owner's own
  domain as a source. Fixing the site may not change it on its own; fixing the
  profile itself might.
- **Absent from all four** on prompts 3 and 4, while present on 1 and 2, means
  the site is known as a *person* and unknown as a *provider*.
- **Different engines citing different sources** is normal, and it is the reason
  for running four.

## The honest limits

- It is a sample of three runs per prompt on one day, not a metric. Report it as
  a transcript with dates and run counts ("named in 2 of 3 runs"), never as a
  score out of ten.
- These systems are non-deterministic. A change at 30 days counts only if the
  share of runs naming the owner moves the same way across several prompts.
- Nothing here proves causation. The audit's on-page changes and a changed AI
  answer are two observations; the honest claim names both and connects neither.
