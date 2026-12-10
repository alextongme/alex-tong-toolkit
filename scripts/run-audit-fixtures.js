#!/usr/bin/env node
// run-audit-fixtures.js — run the real claude-md-audit skill on each fixture
// and compare the score it gives with the fixture's expected.json.
//
// Usage:
//   node scripts/run-audit-fixtures.js            # every fixture
//   node scripts/run-audit-fixtures.js <name>...  # only the named fixtures
//
// Local only, never in CI: it needs Claude Code installed and signed in, and
// each fixture costs one model run (about a minute). `node --test` covers
// everything that can be checked without a model.
//
// Each fixture is copied to its own new temp folder, with CLAUDE.fixture.md
// renamed to CLAUDE.md, and the skill is run there from this checkout. The
// full output is saved beside the copy as audit-output.md. The temp folders
// are left for the system to clear.
//
// Exit codes:
//   0 — every score is within its fixture's tolerance
//   1 — a score is outside its tolerance, or a run gave no score

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const ROOT = path.resolve(__dirname, "..");
const FIXTURES = path.join(ROOT, "tests", "fixtures", "claude-md-audit");
const PLUGIN = path.join(ROOT, "claude-md-audit");
const COMMAND = "/claude-md-audit:claude-md-audit";
const TIMEOUT_MS = 10 * 60 * 1000;

const SCORE = /\*\*Score:\s*([-−]?\d+)\s*\/\s*\d+\*\*(?:\s*\(([^)]*)\))?/;

function runFixture(name) {
  const source = path.join(FIXTURES, name);
  const expected = JSON.parse(fs.readFileSync(path.join(source, "expected.json"), "utf8"));
  const work = fs.mkdtempSync(path.join(os.tmpdir(), `audit-fixture-${name}-`));

  for (const file of fs.readdirSync(source)) {
    if (file === "expected.json") continue;
    const target = file === "CLAUDE.fixture.md" ? "CLAUDE.md" : file;
    fs.copyFileSync(path.join(source, file), path.join(work, target));
  }

  const started = Date.now();
  const run = spawnSync("claude", ["-p", COMMAND, "--plugin-dir", PLUGIN], {
    cwd: work,
    encoding: "utf8",
    timeout: TIMEOUT_MS,
    maxBuffer: 16 * 1024 * 1024,
  });
  const seconds = Math.round((Date.now() - started) / 1000);
  const output = `${run.stdout || ""}${run.stderr || ""}`;
  fs.writeFileSync(path.join(work, "audit-output.md"), output);

  const base = { name, expected: expected.score, tolerance: expected.tolerance || 0, seconds, work };
  if (run.error) return { ...base, ok: false, problem: run.error.message };

  const m = output.match(SCORE);
  if (!m) return { ...base, ok: false, problem: "no **Score: X / 11** line in the output" };

  const actual = Number(m[1].replace("−", "-"));
  return {
    ...base,
    actual,
    breakdown: m[2] || "",
    ok: Math.abs(actual - base.expected) <= base.tolerance,
  };
}

const all = fs.readdirSync(FIXTURES, { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .sort();
const wanted = process.argv.slice(2);
const unknown = wanted.filter((n) => !all.includes(n));
if (unknown.length) {
  console.error(`No such fixture: ${unknown.join(", ")}. Available: ${all.join(", ")}`);
  process.exit(1);
}

let failed = 0;
for (const name of wanted.length ? wanted : all) {
  process.stdout.write(`${name}: running...\n`);
  const r = runFixture(name);
  const want = r.tolerance ? `${r.expected} ± ${r.tolerance}` : `${r.expected}`;
  if (r.ok) {
    console.log(`  ok    scored ${r.actual}, expected ${want} (${r.breakdown}) in ${r.seconds}s`);
  } else {
    failed += 1;
    const got = r.problem || `scored ${r.actual} (${r.breakdown})`;
    console.log(`  FAIL  ${got}, expected ${want} in ${r.seconds}s`);
  }
  console.log(`        output: ${path.join(r.work, "audit-output.md")}`);
}

process.exit(failed ? 1 : 0);
