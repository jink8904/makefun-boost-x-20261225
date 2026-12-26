// Lists the cumulative bounty posts recorded in POSTS.json after sanity-checking them.
// Runs on Node 22.18+ using only the standard library; no network access.
// As of 26/12 the list holds all 4 posts, with post 4 completing the set that day.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = process.argv[2] ?? join(here, "POSTS.json");

function fail(reason: string): never {
  console.error(`error: ${reason}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch {
  fail(`cannot read ${sourcePath}`);
}

let data: unknown;
try {
  data = JSON.parse(raw);
} catch {
  fail("POSTS.json is not valid JSON");
}

if (typeof data !== "object" || data === null || !("posts" in data)) {
  fail('expected an object shaped like {"posts": [...]}');
}

const posts = (data as { posts: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be an array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`expected between 1 and 4 posts, found ${posts.length}`);
}

const seen = new Set<string>();
const links: string[] = [];

for (const entry of posts) {
  if (typeof entry !== "string" || entry.trim() === "") {
    fail("every post must be a non-empty string");
  }
  const link = entry.trim();
  let parsed: URL;
  try {
    parsed = new URL(link);
  } catch {
    fail(`not a valid URL: ${link}`);
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    fail(`only http(s) links are allowed: ${link}`);
  }
  // Compare on a normalized form so trivial spelling differences
  // (host casing, a trailing slash) cannot sneak a duplicate past.
  const key = parsed.href.replace(/\/$/, "");
  if (seen.has(key)) {
    fail(`duplicate post: ${link}`);
  }
  seen.add(key);
  links.push(link);
}

links.forEach((link, index) => {
  console.log(`${index + 1}. ${link}`);
});
console.log(`total: ${links.length}`);
