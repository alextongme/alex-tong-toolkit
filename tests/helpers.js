// Shared by the test files. No dependencies: Node's built-in modules only.
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const exists = (rel) => fs.existsSync(path.join(ROOT, rel));
const readJson = (rel) => JSON.parse(read(rel));

// The `key: value` lines between the two `---` fences at the top of a file.
// Enough for this repo's pages and skills; folded values (`description: >`)
// come back as ">" and inline lists as an array.
function frontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return null;
  const out = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([A-Za-z_-]+):\s*(.*)$/);
    if (!kv) continue;
    const value = kv[2].trim();
    const list = value.match(/^\[(.*)\]$/);
    out[kv[1]] = list
      ? list[1].split(",").map((s) => s.trim().replace(/^["']|["']$/g, "")).filter(Boolean)
      : value;
  }
  return out;
}

// Markdown with fenced code blocks and inline code removed, so a rule about
// prose is not tripped by an example inside a code block.
const prose = (md) => md.replace(/^```[\s\S]*?^```/gm, "").replace(/`[^`\n]*`/g, "");

// Every package folder: a top-level directory that carries a VERSION file.
const packages = () =>
  fs.readdirSync(ROOT, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith(".") && exists(`${e.name}/VERSION`))
    .map((e) => e.name)
    .sort();

module.exports = { ROOT, read, exists, readJson, frontmatter, prose, packages };
