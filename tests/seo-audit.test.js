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
