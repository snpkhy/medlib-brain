#!/usr/bin/env node
// Mechanical checks of the wiki: frontmatter, unique names, links, index coverage.
// Usage: node scripts/lint.mjs   (exit code 1 on problems)
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dirname, "..");
const wikiDir = path.join(root, "wiki");
const TYPES = new Set(["product", "domain", "architecture", "decision", "gotcha", "runbook"]);
const STATUSES = new Set(["draft", "verified", "stale"]);
const SECRET_PATTERNS = [
  /\b\d{9,}:[A-Za-z0-9_-]{30,}\b/, // Telegram bot token
  /-100\d{6,}/, // real Telegram channel id
  /gh[pousr]_[A-Za-z0-9]{30,}/, // GitHub token
  /[A-Za-z0-9._%+-]+@(?!example\.)[A-Za-z0-9.-]+\.[a-z]{2,}/, // an email address
];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = path.join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".md") ? [p] : [];
  });
}

function frontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return null;
  const fields = {};
  let list = null;
  for (const line of m[1].split("\n")) {
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item && list) {
      fields[list].push(item[1]);
      continue;
    }
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (!kv) continue;
    const value = kv[2].replace(/\s+#.*$/, "").replace(/^"(.*)"$/, "$1");
    if (value === "") {
      fields[kv[1]] = [];
      list = kv[1];
    } else {
      fields[kv[1]] = value;
      list = null;
    }
  }
  return fields;
}

const problems = [];
const files = walk(wikiDir);
const pages = new Map();
for (const file of files) {
  const name = path.basename(file, ".md");
  const rel = path.relative(root, file).replaceAll("\\", "/");
  if (pages.has(name)) problems.push(`${rel}: name "${name}" is also used by ${pages.get(name).rel}`);
  pages.set(name, { rel, text: readFileSync(file, "utf8").replaceAll("\r\n", "\n") });
}

for (const [name, { rel, text }] of pages) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) problems.push(`${rel}: file name is not kebab-case`);
  const fm = frontmatter(text);
  if (!fm) {
    problems.push(`${rel}: missing frontmatter`);
  } else {
    for (const key of ["title", "type", "status", "updated", "sources"]) {
      if (!(key in fm)) problems.push(`${rel}: frontmatter has no "${key}"`);
    }
    if (fm.type && !TYPES.has(fm.type)) problems.push(`${rel}: unknown type "${fm.type}"`);
    if (fm.status && !STATUSES.has(fm.status)) problems.push(`${rel}: unknown status "${fm.status}"`);
    if (fm.updated && !/^\d{4}-\d{2}-\d{2}$/.test(fm.updated)) problems.push(`${rel}: "updated" is not YYYY-MM-DD`);
    if (Array.isArray(fm.sources) && fm.sources.length === 0) problems.push(`${rel}: no sources`);
    if (fm.type === "decision" && !name.match(/^\d{4}-/)) problems.push(`${rel}: a decision is named NNNN-…`);
  }
  for (const [, target] of text.matchAll(/\[\[([^\]|#]+)(?:[|#][^\]]*)?\]\]/g)) {
    if (!pages.has(target.trim())) problems.push(`${rel}: broken link [[${target}]]`);
  }
  for (const pattern of SECRET_PATTERNS) {
    if (pattern.test(text)) problems.push(`${rel}: looks like it contains a secret or a personal email (${pattern})`);
  }
}

const index = pages.get("index");
const linkedFromIndex = new Set([...(index?.text ?? "").matchAll(/\[\[([^\]|#]+)/g)].map((m) => m[1].trim()));
const linkedAnywhere = new Set(
  [...pages.values()].flatMap(({ text }) => [...text.matchAll(/\[\[([^\]|#]+)/g)].map((m) => m[1].trim())),
);
for (const [name, { rel }] of pages) {
  if (name === "index" || name === "log") continue;
  if (!linkedFromIndex.has(name)) problems.push(`${rel}: not listed in wiki/index.md`);
  if (!linkedAnywhere.has(name)) problems.push(`${rel}: orphan, nothing links to it`);
}

for (const [, { rel, text }] of pages) {
  for (const [, src] of text.matchAll(/^\s+-\s+(raw\/\S+)$/gm)) {
    try {
      statSync(path.join(root, src));
    } catch {
      problems.push(`${rel}: source ${src} does not exist`);
    }
  }
}

if (problems.length > 0) {
  console.error(problems.map((p) => `✗ ${p}`).join("\n"));
  console.error(`\n${problems.length} problem(s) in ${pages.size} pages.`);
  process.exit(1);
}
console.log(`✓ ${pages.size} pages, no problems.`);
