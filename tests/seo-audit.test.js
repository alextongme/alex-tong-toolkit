// The parsers inside seo-audit's script: the parts that turn a robots.txt, a
// link or an address into a verdict the report then states as fact. No
// network: every input is a string.
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { ROOT } = require("./helpers");

let seo;
test.before(async () => {
  // Importing the script would run its command line; this asks it not to.
  process.env.SEO_AUDIT_IMPORT_ONLY = "1";
  seo = await import(pathToFileURL(path.join(ROOT, "seo-audit/scripts/seo.mjs")).href);
});

test("robots.txt: consecutive user-agents share one group", () => {
  const groups = seo.parseRobots("User-agent: GPTBot\nUser-agent: ClaudeBot\nDisallow: /\n");
  assert.equal(groups.length, 1);
  assert.deepEqual(groups[0].agents, ["gptbot", "claudebot"]);
  assert.deepEqual(groups[0].rules, [{ type: "disallow", path: "/" }]);
});

test("robots.txt: comments, blank lines and unknown directives are not rules", () => {
  const groups = seo.parseRobots([
    "# keep out",
    "Sitemap: https://example.com/sitemap.xml",
    "Disallow: /orphan   # no user-agent above it, so it binds to nothing",
    "",
    "User-agent: *",
    "Allow: /",
    "Crawl-delay: 2",
    "Disallow: /private/",
  ].join("\n"));
  assert.equal(groups.length, 1);
  // A Crawl-delay between two rules must not split the group.
  assert.deepEqual(groups[0].rules.map((r) => r.path), ["/", "/private/"]);
  assert.equal(seo.crawlDelayFor(groups, "SomeAuditBot/1.0"), 2);
});

test("robots.txt: a bot's own group wins over the wildcard", () => {
  const groups = seo.parseRobots("User-agent: *\nDisallow: /\n\nUser-agent: GPTBot\nAllow: /\n");
  assert.equal(seo.robotsVerdict(groups, "GPTBot").state, "allowed");
  assert.deepEqual(seo.robotsVerdict(groups, "ClaudeBot"), { state: "blocked", via: "User-agent: *" });
});

test("robots.txt: no group, an empty Disallow and no rules all mean allowed", () => {
  assert.equal(seo.robotsVerdict([], "GPTBot").state, "allowed");
  assert.equal(seo.robotsVerdict(seo.parseRobots("User-agent: *\nDisallow:\n"), "GPTBot").state, "allowed");
});

test("robots.txt: a locked site with one open path is not reported as open", () => {
  const closed = seo.robotsVerdict(seo.parseRobots("User-agent: *\nAllow: /press/\nDisallow: /\n"), "GPTBot");
  assert.equal(closed.state, "partial");
  assert.equal(closed.closed, true);
  assert.deepEqual(closed.allowPaths, ["/press/"]);

  const open = seo.robotsVerdict(seo.parseRobots("User-agent: *\nDisallow: /admin/\n"), "GPTBot");
  assert.equal(open.state, "partial");
  assert.equal(open.closed, undefined);
  assert.deepEqual(open.paths, ["/admin/"]);
});

test("robots.txt: a blank line does not end a group (RFC 9309)", () => {
  const groups = seo.parseRobots("User-agent: GPTBot\n\nDisallow: /\n");
  assert.equal(groups.length, 1);
  assert.equal(seo.robotsVerdict(groups, "GPTBot").state, "blocked");
});

test("robots.txt: every group naming a bot counts, not only the first", () => {
  const groups = seo.parseRobots("User-agent: GPTBot\nDisallow: /admin/\n\nUser-agent: GPTBot\nDisallow: /\n");
  assert.equal(seo.robotsVerdict(groups, "GPTBot").state, "blocked");
});

test("robots.txt: Disallow: /* closes the site; an equal Allow: / reopens it", () => {
  assert.equal(seo.robotsVerdict(seo.parseRobots("User-agent: *\nDisallow: /*\n"), "GPTBot").state, "blocked");
  assert.equal(seo.robotsVerdict(seo.parseRobots("User-agent: *\nAllow: /\nDisallow: /\n"), "GPTBot").state, "allowed");
});

test("robots.txt: Applebot follows the Googlebot group when it has none", () => {
  const groups = seo.parseRobots("User-agent: Googlebot\nDisallow: /\n\nUser-agent: *\nAllow: /\n");
  assert.equal(seo.robotsVerdict(groups, "Applebot", "googlebot").state, "blocked");
  assert.equal(seo.robotsVerdict(groups, "Applebot").state, "allowed");
});

test("robots.txt: every Sitemap line is found, whatever its case", () => {
  const text = "sitemap: https://example.com/a.xml\nUser-agent: *\n  Sitemap:https://example.com/b.xml\n";
  assert.deepEqual(seo.sitemapLinesFrom(text), ["https://example.com/a.xml", "https://example.com/b.xml"]);
  assert.deepEqual(seo.sitemapLinesFrom(""), []);
});

test("links: one spelling per page", () => {
  const from = "https://Example.com/blog/";
  const same = ["/about", "/about/", "/about#team", "/about?utm_source=x", "https://EXAMPLE.com/about"];
  for (const href of same) assert.equal(seo.normalizeLink(href, from), "https://example.com/about", href);
  assert.equal(seo.normalizeLink("/", from), "https://example.com/");
  assert.equal(seo.normalizeLink("post-2", from), "https://example.com/blog/post-2");
});

test("links: anything that is not a web page is dropped", () => {
  for (const href of ["mailto:hi@example.com", "tel:+15555550100", "javascript:void(0)"]) {
    assert.equal(seo.normalizeLink(href, "https://example.com/"), null, href);
  }
});

test("addresses: private, loopback, link-local and metadata ranges are never fetched", () => {
  const blocked = [
    "127.0.0.1", "10.0.0.5", "172.16.0.1", "172.31.255.255", "192.168.1.1",
    "169.254.169.254", "100.64.0.1", "0.0.0.0", "224.0.0.1",
    "::1", "::", "fe80::1", "fd00::1", "ff02::1", "::ffff:10.0.0.1",
    "not-an-ip", "",
  ];
  for (const ip of blocked) assert.equal(seo.isPublicAddress(ip), false, ip);
});

test("addresses: public ones are allowed, including the edges of the private ranges", () => {
  for (const ip of ["8.8.8.8", "172.15.255.255", "172.32.0.1", "100.63.255.255", "2606:4700:4700::1111", "::ffff:8.8.8.8"]) {
    assert.equal(seo.isPublicAddress(ip), true, ip);
  }
});

test("html: attributes and text are decoded the way a browser shows them", () => {
  assert.equal(seo.attr(`<meta name="description" content="Tom &amp; Jerry&#x27;s &#8212; shop">`, "content"), "Tom & Jerry's — shop");
  assert.equal(seo.attr(`<a href='/x'>`, "href"), "/x");
  assert.equal(seo.attr(`<a>`, "href"), null);
  assert.equal(
    seo.stripTags("<p>Hello <b>there</b></p><script>var x = '<p>no</p>'</script><style>p{}</style> &lt;ok&gt;"),
    "Hello there <ok>",
  );
});

// relatedNotLinked: pages that look like one subject, with each pair where
// neither page links the other. Candidates for the reader, so the tests pin
// what makes a group and what counts as linked.
const site = (path) => `https://example.com${path}`;
const page = (path, targets = []) => ({ url: site(path), targets: targets.map(site) });

test("related pages: shared words group pages across folders, and a link either way counts", () => {
  const out = seo.relatedNotLinked([
    page("/pricing-guide", ["/tools/pricing-guide-checker"]),
    page("/tools/pricing-guide-checker"),
    page("/work/pricing-guide-case-study", ["/pricing-guide"]),
    page("/about"),
  ]);
  assert.equal(out.length, 1);
  assert.equal(out[0].kind, "shared-words");
  assert.equal(out[0].topic, "pricing-guide");
  assert.equal(out[0].pages.length, 3);
  assert.equal(out[0].pairs, 3);
  // Guide and checker are linked one way, guide and case study the other way.
  assert.deepEqual(out[0].unlinkedPairs, [[site("/tools/pricing-guide-checker"), site("/work/pricing-guide-case-study")]]);
});

test("related pages: pages in one folder are a group; a fully linked group is not reported", () => {
  const unlinked = seo.relatedNotLinked([page("/guides/alpha"), page("/guides/beta"), page("/guides/gamma")]);
  assert.equal(unlinked.length, 1);
  assert.equal(unlinked[0].kind, "same-folder");
  assert.equal(unlinked[0].topic, "/guides");
  assert.equal(unlinked[0].unlinkedPairs.length, 3);

  const linked = seo.relatedNotLinked([
    page("/guides/alpha", ["/guides/beta", "/guides/gamma"]),
    page("/guides/beta", ["/guides/gamma"]),
    page("/guides/gamma"),
  ]);
  assert.deepEqual(linked, []);
});

test("related pages: a big section, top-level pages and filler words are not subjects", () => {
  // Thirteen posts under /blog are a section, not one subject.
  const posts = Array.from({ length: 13 }, (_, i) => page(`/blog/post-${i}`));
  assert.deepEqual(seo.relatedNotLinked(posts), []);
  // Top-level pages share no folder, and "how-to" is not a subject.
  assert.deepEqual(seo.relatedNotLinked([page("/how-to-bake"), page("/how-to-swim"), page("/contact")]), []);
});

test("related pages: a narrower group inside a wider one is not listed twice", () => {
  const out = seo.relatedNotLinked([
    page("/pricing-guide"),
    page("/tools/pricing-guide-checker"),
    page("/work/pricing-guide-checker"),
  ]);
  assert.equal(out.length, 1);
  assert.equal(out[0].topic, "pricing-guide");
});

// A fetch result as the crawler sees it: a status and a header lookup.
const response = (status, headers = {}) => ({
  status,
  headers: { get: (name) => headers[name.toLowerCase()] ?? null },
});

test("fetch classes: refusals and challenges are blocked, not pages", () => {
  assert.equal(seo.classifyResponse(response(200)), "ok");
  assert.equal(seo.classifyResponse(response(404)), "ok");
  assert.equal(seo.classifyResponse(response(403)), "blocked");
  assert.equal(seo.classifyResponse(response(401)), "blocked");
  assert.equal(seo.classifyResponse(response(429)), "rate_limited");
  assert.equal(seo.classifyResponse(response(500)), "error");
  assert.equal(seo.classifyResponse(response(200, { "cf-mitigated": "challenge" })), "blocked");
  // AWS WAF: a challenge is a 202, a CAPTCHA a 405, both named by one header.
  assert.equal(seo.classifyResponse(response(202, { "x-amzn-waf-action": "challenge" })), "blocked");
  assert.equal(seo.classifyResponse(response(405, { "x-amzn-waf-action": "captcha" })), "blocked");
});

test("coverage: only a page the site actually served counts as read", () => {
  assert.equal(seo.wasRead({ url: "a", status: 200, fetchClass: "ok" }), true);
  assert.equal(seo.wasRead({ url: "a", status: 404, fetchClass: "ok" }), true);
  assert.equal(seo.wasRead({ url: "a", status: 403, fetchClass: "blocked" }), false);
  assert.equal(seo.wasRead({ url: "a", status: 429, fetchClass: "rate_limited" }), false);
  assert.equal(seo.wasRead({ url: "a", status: 503, fetchClass: "error" }), false);
  assert.equal(seo.wasRead({ url: "a", error: "fetch failed", fetchClass: "error" }), false);
});
