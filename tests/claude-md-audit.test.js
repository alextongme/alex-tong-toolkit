// The audit is a prompt, so its rubric is prose, and prose drifts: a number
// gets updated in one paragraph and not in the other. These tests read the
// rubric out of SKILL.md and check that it agrees with itself, with the page
// that describes it, and with the expected scores of the fixture files.
//
// What they cannot check is the model's judgment. For that, run the fixtures
// through the real skill: `node scripts/run-audit-fixtures.js`.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { ROOT, read, readJson } = require("./helpers");

const skill = read("claude-md-audit/skills/claude-md-audit/SKILL.md");
const page = read("claude-md-audit/page.md");

// Rows of the three checklist tables: `| S3 | Gotchas | +1 or +2 | ... |`.
// A range of points counts as its largest value.
function rows(prefix) {
  const out = {};
  const re = new RegExp(`^\\| (${prefix}\\d) \\| [^|]+ \\| ([^|]+) \\|`, "gm");
  for (const m of skill.matchAll(re)) {
    out[m[1]] = Math.max(...m[2].match(/\d+/g).map(Number));
  }
  return out;
}
const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
const num = (re, text = skill) => {
  const m = text.match(re);
  assert.ok(m, `not found: ${re}`);
  return m.slice(1).map(Number);
};

const signal = rows("S");
const noise = rows("N");
const structure = rows("T");
const maxScore = sum(signal) + sum(structure);

const [t3Min, t3Max] = num(/For CLAUDE\.md: (\d+)–(\d+) lines earns the point/);
const [rulesMin, rulesMax] = num(/For rules files: (\d+)–(\d+) lines earns the point/);
const [novelOver, novelOverRules] = num(/File exceeds (\d+) lines \((\d+) for rules files\)/);

test("the rubric has five signals, seven anti-patterns and three structure checks", () => {
  assert.deepEqual(Object.keys(signal), ["S1", "S2", "S3", "S4", "S5"]);
  assert.deepEqual(Object.keys(noise), ["N1", "N2", "N3", "N4", "N5", "N6", "N7"]);
  assert.deepEqual(Object.keys(structure), ["T1", "T2", "T3"]);
});

test("the stated maximums are the sums of their tables", () => {
  assert.deepEqual(num(/\*\*Maximum signal score: (\d+)\*\*/), [sum(signal)]);
  assert.deepEqual(num(/\*\*Maximum noise penalty: -(\d+)\*\*/), [sum(noise)]);
  assert.deepEqual(num(/\*\*Maximum structure score: (\d+)\*\*/), [sum(structure)]);
});

test("the score range, the bands and the output template use the same maximum", () => {
  assert.deepEqual(num(/Range: \*\*-(\d+) to (\d+)\*\*/), [sum(noise), maxScore]);
  assert.deepEqual(
    num(/\*\*Score: X \/ (\d+)\*\* \(Signal: \+X\/(\d+) \| Noise: -X \| Structure: \+X\/(\d+)\)/),
    [maxScore, sum(signal), sum(structure)],
  );
  // The bands run from the maximum down to zero with no gap or overlap.
  const bands = [...skill.matchAll(/^- \*\*(\d+)–(\d+)\*\*:/gm)].map((m) => [Number(m[1]), Number(m[2])]);
  assert.equal(bands.length, 3);
  assert.equal(bands[0][1], maxScore);
  assert.equal(bands.at(-1)[0], 0);
  for (let i = 1; i < bands.length; i++) assert.equal(bands[i][1], bands[i - 1][0] - 1);
});

test("the right-sized range is the same everywhere it is written", () => {
  // The section on rules files restates both ranges. In 1.0.3 it still said
  // 10–150 for CLAUDE.md after the main rule had moved to 10–200.
  const [rMin, rMax, cMin, cMax] = num(/\*\*T3 \(right-sized\):\*\* (\d+)–(\d+) lines instead of (\d+)–(\d+)/);
  assert.deepEqual([rMin, rMax], [rulesMin, rulesMax]);
  assert.deepEqual([cMin, cMax], [t3Min, t3Max]);
  assert.deepEqual(num(/under (\d+) lines per CLAUDE\.md file/), [t3Max]);
});

test("the size bands meet: right-sized, then a warning zone, then The Novel", () => {
  assert.deepEqual(num(/(\d+)–(\d+) lines: no T3 credit but no N1 penalty/), [t3Max + 1, novelOver]);
  assert.deepEqual(num(/Over (\d+): no T3 credit AND triggers N1/), [novelOver]);
  assert.deepEqual(num(/Under (\d+): no T3 credit/), [t3Min]);
  assert.ok(novelOverRules > rulesMax);
});

test("the page and the listings quote the rubric's numbers", () => {
  const listing = readJson(".claude-plugin/marketplace.json").plugins.find((p) => p.name === "claude-md-audit");
  for (const text of [page, listing.description, read("claude-md-audit/README.md"), read("README.md")]) {
    assert.deepEqual(num(/out of (\d+)/, text), [maxScore]);
  }
  assert.deepEqual(num(/\*\*Signal, up to \+(\d+)\.\*\*/, page), [sum(signal)]);
  assert.deepEqual(num(/\*\*Noise, down to -(\d+)\.\*\*/, page), [sum(noise)]);
  assert.deepEqual(num(/\*\*Structure, up to \+(\d+)\.\*\*/, page), [sum(structure)]);
  assert.deepEqual(num(/The Novel \(over (\d+) lines/, page), [novelOver]);
  assert.deepEqual(num(/Anthropic's target of (\d+) lines/, page), [t3Max]);
});

// ---------------------------------------------------------------- fixtures

// Lines as the skill counts them: block-level HTML comments are stripped
// before the file reaches Claude, so they do not count.
const countedLines = (text) =>
  text.replace(/^<!--[\s\S]*?-->\n?/gm, "").replace(/\n$/, "").split("\n").length;

const fixturesDir = path.join(ROOT, "tests/fixtures/claude-md-audit");
const fixtures = fs.readdirSync(fixturesDir).sort();

test("there are fixtures", () => assert.ok(fixtures.length >= 3));

for (const name of fixtures) {
  const dir = `tests/fixtures/claude-md-audit/${name}`;
  const expected = readJson(`${dir}/expected.json`);
  const lines = countedLines(read(`${dir}/CLAUDE.fixture.md`));

  test(`fixture ${name}: the expected score follows from its breakdown`, () => {
    assert.deepEqual(Object.keys(expected.signal), Object.keys(signal));
    assert.deepEqual(Object.keys(expected.structure), Object.keys(structure));
    for (const [id, got] of Object.entries(expected.signal)) assert.ok(got >= 0 && got <= signal[id], id);
    for (const [id, got] of Object.entries(expected.structure)) assert.ok(got >= 0 && got <= structure[id], id);
    for (const id of expected.noise) assert.ok(id in noise, `unknown anti-pattern ${id}`);
    assert.deepEqual(expected.noise, [...new Set(expected.noise)]);

    const penalty = expected.noise.reduce((total, id) => total + noise[id], 0);
    assert.equal(expected.score, sum(expected.signal) + sum(expected.structure) - penalty);
  });

  test(`fixture ${name}: the size checks match its ${lines} lines`, () => {
    assert.equal(expected.structure.T3, lines >= t3Min && lines <= t3Max ? 1 : 0);
    assert.equal(expected.noise.includes("N1"), lines > novelOver);
  });
}
