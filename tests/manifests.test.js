// The release rules in CLAUDE.md that a machine can check: the version is one
// string in every place it is written, and every page follows the contract
// alextong.me renders it by.
const test = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { ROOT, read, exists, readJson, frontmatter, prose, packages } = require("./helpers");

const marketplace = readJson(".claude-plugin/marketplace.json");
const REQUIRED_SECTIONS = ["What it does", "When to reach for it", "What it touches", "It's working if"];

test("every tracked JSON file parses", () => {
  const files = execFileSync("git", ["ls-files", "-z", "*.json"], { cwd: ROOT })
    .toString().split("\0").filter(Boolean);
  assert.ok(files.length > 0);
  for (const file of files) assert.doesNotThrow(() => readJson(file), `${file} is not valid JSON`);
});

test("plugin names in the marketplace are unique", () => {
  const names = marketplace.plugins.map((p) => p.name);
  assert.deepEqual(names, [...new Set(names)]);
});

for (const pkg of packages()) {
  const version = read(`${pkg}/VERSION`).trim();

  test(`${pkg}: VERSION is semver`, () => {
    assert.match(version, /^\d+\.\d+\.\d+$/);
  });

  if (exists(`${pkg}/.claude-plugin/plugin.json`)) {
    test(`${pkg}: plugin.json carries the same version as VERSION`, () => {
      const plugin = readJson(`${pkg}/.claude-plugin/plugin.json`);
      assert.equal(plugin.name, pkg);
      assert.equal(plugin.version, version);
    });
  }

  if (exists(`${pkg}/README.md`)) {
    test(`${pkg}: the README header names the same version`, () => {
      const m = read(`${pkg}/README.md`).match(/\*\*Version (\d+\.\d+\.\d+)\*\*/);
      assert.ok(m, "no **Version x.y.z** line in the README");
      assert.equal(m[1], version);
    });
  }
}

for (const entry of marketplace.plugins) {
  const dir = entry.source.replace(/^\.\//, "");

  test(`${entry.name}: the marketplace entry matches the plugin`, () => {
    assert.equal(dir, entry.name);
    const plugin = readJson(`${dir}/.claude-plugin/plugin.json`);
    // Users only receive an update when this field changes.
    assert.equal(entry.version, plugin.version);
    assert.equal(entry.version, read(`${dir}/VERSION`).trim());
    // One description, not two: the site's lede is the marketplace one.
    assert.equal(entry.description, plugin.description);
    assert.match(entry.category, /^[a-z]+(-[a-z]+)*$/);
  });

  test(`${entry.name}: page.md follows the page contract`, () => {
    const pages = [`${dir}/page.md`];
    const meta = frontmatter(read(pages[0]));
    assert.ok(meta && meta.title, "page.md needs a title in its frontmatter");
    if (meta.kind) assert.ok(["skill", "hook", "script", "style"].includes(meta.kind), `unknown kind: ${meta.kind}`);

    // A plugin that lists skills gets one page per skill, each with a lede.
    for (const skill of Array.isArray(meta.skills) ? meta.skills : []) {
      const skillPage = `${dir}/skills/${skill}/page.md`;
      assert.ok(exists(skillPage), `${skillPage} is listed but missing`);
      assert.ok(frontmatter(read(skillPage))?.description, `${skillPage} needs a description`);
      pages.push(skillPage);
    }

    for (const page of pages) {
      const text = read(page);
      const headings = [...text.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());
      for (const section of REQUIRED_SECTIONS) {
        assert.ok(headings.includes(section), `${page} is missing "## ${section}"`);
      }
      // The site renders CommonMark only and strips HTML.
      const body = prose(text);
      assert.ok(!/^\|.*\|\s*$/m.test(body), `${page} has a table`);
      assert.ok(!/<\/?[a-z][a-z0-9]*(\s[^>]*)?>/i.test(body), `${page} has raw HTML`);
      assert.ok(!body.includes("—"), `${page} has an em dash`);
    }
  });
}

// The Codex plugin list. Codex reads it in place of the Claude Code one, so it
// names only the plugins that work there, and each must be a real plugin here.
test("the Codex plugin list names only real plugins, each once", () => {
  const codex = readJson(".agents/plugins/marketplace.json");
  assert.equal(codex.name, marketplace.name, "both lists must share one marketplace name");
  const names = codex.plugins.map((p) => p.name);
  assert.ok(names.length > 0);
  assert.deepEqual(names, [...new Set(names)]);
  const claudeNames = new Set(marketplace.plugins.map((p) => p.name));
  for (const entry of codex.plugins) {
    assert.ok(claudeNames.has(entry.name), `${entry.name} is in the Codex list but not in .claude-plugin/marketplace.json`);
    assert.deepEqual(entry.source, { source: "local", path: `./${entry.name}` });
    assert.ok(exists(`${entry.name}/.claude-plugin/plugin.json`), `${entry.name} has no plugin.json`);
    // Codex reads the version from plugin.json; a second copy here would drift.
    assert.equal(entry.version, undefined, `${entry.name}: no version in the Codex list`);
    assert.ok(entry.policy?.installation && entry.policy?.authentication, `${entry.name} needs policy.installation and policy.authentication`);
    assert.ok(entry.category, `${entry.name} needs a category`);
  }
});

test("every skill uses model: inherit", () => {
  const skills = execFileSync("git", ["ls-files", "-z", "*/SKILL.md"], { cwd: ROOT })
    .toString().split("\0").filter(Boolean);
  assert.ok(skills.length > 0);
  for (const file of skills) {
    assert.equal(frontmatter(read(file))?.model, "inherit", `${file} pins a model`);
  }
});

test("claude-md-audit is read-only by its tool list, not by its description", () => {
  const meta = frontmatter(read("claude-md-audit/skills/claude-md-audit/SKILL.md"));
  for (const tool of ["Edit", "Write", "MultiEdit", "NotebookEdit", "Bash"]) {
    assert.ok(meta["disallowed-tools"].includes(tool), `${tool} is not disallowed`);
    assert.ok(!meta["allowed-tools"].includes(tool), `${tool} is pre-approved`);
  }
});

test("every hook command points at a script that exists", () => {
  const files = execFileSync("git", ["ls-files", "-z", "*/hooks/hooks.json"], { cwd: ROOT })
    .toString().split("\0").filter(Boolean);
  for (const file of files) {
    const pkg = file.split("/")[0];
    const refs = [...read(file).matchAll(/\$\{CLAUDE_PLUGIN_ROOT\}\/([A-Za-z0-9_./-]+)/g)].map((m) => m[1]);
    for (const ref of refs) assert.ok(exists(`${pkg}/${ref}`), `${file} runs ${ref}, which is not in ${pkg}/`);
  }
});
