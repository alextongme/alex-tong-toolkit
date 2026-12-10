// The scanner is what keeps a key or a home path out of a public repo, so it
// gets the one test that matters: plant each thing it promises to catch and
// check that it refuses.
//
// Nothing here is a real credential, and no pattern is written out whole:
// every planted string is assembled at run time, or this file would fail the
// scan it is testing.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { ROOT } = require("./helpers");

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "scan-safety-"));
test.after(() => fs.rmSync(tmp, { recursive: true, force: true }));

function scan(name, content) {
  const file = path.join(tmp, name);
  fs.writeFileSync(file, content);
  const run = spawnSync("node", ["scripts/scan-safety.js", file], { cwd: ROOT, encoding: "utf8" });
  return { code: run.status, out: run.stdout + run.stderr };
}

const fill = (n, ch = "a") => ch.repeat(n);
const planted = [
  ["SEC-ANTHROPIC", ["sk", "ant", fill(24)].join("-")],
  ["SEC-OPENAI", "sk-" + fill(32)],
  ["SEC-GH-TOKEN", "ghp" + "_" + fill(36)],
  ["SEC-AWS-ACCESS", "AKIA" + fill(16, "A")],
  ["SEC-GOOGLE", "AIza" + fill(35)],
  ["SEC-SLACK", "xox" + "b-" + fill(12)],
  ["SEC-PRIVKEY", ["-----BEGIN", "PRIVATE KEY-----"].join(" ")],
  ["PATH-USER", ["", "Users", "someone", "notes.txt"].join("/")],
];

test("a clean file passes", () => {
  const { code, out } = scan("clean.md", "# Notes\n\nNothing to see. Paths use ~ or $HOME.\n");
  assert.equal(code, 0, out);
});

for (const [rule, value] of planted) {
  test(`${rule} is blocked`, () => {
    const { code, out } = scan(`${rule}.txt`, `line one\nvalue = "${value}"\n`);
    assert.equal(code, 1, out);
    assert.match(out, new RegExp(`\\[${rule}\\]`));
    // The report names the line, so the fix takes seconds.
    assert.match(out, new RegExp(`${rule}\\.txt:2\\b`));
  });
}

test("a credential file name is blocked even when the file is empty", () => {
  for (const name of [".env", ".env.local", "id_rsa", "server.pem", "credentials.json"]) {
    const { code, out } = scan(name, "");
    assert.equal(code, 1, `${name} was allowed\n${out}`);
  }
});

test("a warning does not fail the scan", () => {
  const { code, out } = scan("warn.md", ["This note is", "confi" + "dential", "for now.\n"].join(" "));
  assert.equal(code, 0, out);
  assert.match(out, new RegExp("WARN-CONFI" + "DENTIAL"));
});

test("the placeholder forms of a home path are allowed", () => {
  const { code, out } = scan("placeholder.md", ["", "Users", "<name>", "project\n"].join("/"));
  assert.equal(code, 0, out);
});
