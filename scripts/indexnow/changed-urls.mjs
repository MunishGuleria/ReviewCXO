#!/usr/bin/env node
/**
 * Works out which live URLs changed between two commits, for IndexNow.
 *
 *   node scripts/indexnow/changed-urls.mjs <base-sha> <head-sha> <sitemap-urls.txt>
 *
 * <sitemap-urls.txt> holds one URL per line from the live sitemap.xml. Prints
 * a JSON array of URLs to submit. Exit code 3 means a published question in
 * <head-sha> is not in the sitemap yet (the live site is still on the old
 * build), so the caller should wait and retry.
 *
 * Mapping:
 *   src/lib/questions.ts entry   -> that question, /questions, home, its vendors
 *   src/lib/vendors.ts entry     -> that profile, /vendors, /rankings, indexes, its comparisons
 *   src/app/<route>/...          -> that route (dynamic [slug] routes -> every URL under them)
 *   public/images/<slug>.*       -> the page with that slug
 *   other src/ or build config   -> every sitemap URL (site-wide change)
 *   docs/, scripts/, .github/, tests/, *.md -> nothing
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const [base, head, sitemapFile] = process.argv.slice(2);
if (!base || !head || !sitemapFile) {
  console.error("usage: changed-urls.mjs <base-sha> <head-sha> <sitemap-urls.txt>");
  process.exit(2);
}

const git = (...args) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
const show = (sha, path) => {
  try {
    return git("show", `${sha}:${path}`);
  } catch {
    return "";
  }
};

const sitemap = readFileSync(sitemapFile, "utf8").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
if (!sitemap.length) {
  console.error("sitemap list is empty");
  process.exit(2);
}
const SITE = new URL(sitemap[0]).origin;
const inSitemap = new Set(sitemap);
const url = (path) => SITE + (path === "/" ? "" : path);

const urls = new Set();
const removed = new Set(); // deleted pages: IndexNow accepts these too
const mustExist = new Set(); // published questions that must already be live
let full = false;

/** Splits the array literal that starts at `marker` into { key -> entry text }, plus the rest of the file. */
function entries(text, marker, key) {
  const start = text.indexOf(marker);
  if (start < 0) return { map: new Map(), outside: text };
  const end = text.indexOf("\n];", start);
  const body = text.slice(start, end);
  const map = new Map();
  for (const block of body.split(/\n  \{\n/).slice(1)) {
    const m = block.match(new RegExp(`(?:^|\\n)    ${key}: "([^"]+)"`));
    if (m) map.set(m[1], block);
  }
  return { map, outside: text.slice(0, start) + text.slice(end) };
}

function diffEntries(path, marker, key, onChange) {
  const before = entries(show(base, path), marker, key);
  const after = entries(show(head, path), marker, key);
  if (before.outside !== after.outside) full = true; // helpers or types changed
  for (const [slug, block] of after.map) {
    if (before.map.get(slug) !== block) onChange(slug, block, before.map.get(slug) ?? "");
  }
  for (const [slug, block] of before.map) {
    if (!after.map.has(slug)) onChange(slug, "", block);
  }
}

const listField = (block, field) =>
  [...(block.match(new RegExp(`${field}: \\[([^\\]]*)\\]`))?.[1] ?? "").matchAll(/"([^"]+)"/g)].map((m) => m[1]);

const changed = git("diff", "--name-only", base, head).split("\n").filter(Boolean);

for (const file of changed) {
  if (file === "src/lib/questions.ts") {
    diffEntries(file, "export const QUESTIONS", "slug", (slug, now, was) => {
      const page = `/questions/${slug}`;
      if (now && now.includes('status: "published"')) {
        urls.add(url(page));
        mustExist.add(url(page));
      } else if (was.includes('status: "published"')) {
        removed.add(url(page)); // deleted or switched back to draft
      }
      urls.add(url("/questions"));
      urls.add(url("/"));
      for (const v of new Set([...listField(now, "relatedVendors"), ...listField(was, "relatedVendors")])) {
        urls.add(url(`/vendors/${v}`));
      }
    });
  } else if (file === "src/lib/vendors.ts") {
    diffEntries(file, "export const VENDORS", "slug", (slug) => {
      for (const p of ["/vendors", "/rankings", "/compare", "/", "/indexes/ascs-scorecard-2026", "/indexes/architecture-security-index-2026"]) {
        urls.add(url(p));
      }
      urls.add(url(`/vendors/${slug}`));
      for (const u of sitemap) {
        if (u.includes(`/compare/${slug}-vs-`) || u.endsWith(`-vs-${slug}`)) urls.add(u);
      }
    });
  } else if (file.startsWith("src/app/")) {
    const rel = file.slice("src/app/".length);
    const dir = rel.includes("/") ? rel.slice(0, rel.lastIndexOf("/")) : "";
    if (dir === "") {
      if (rel === "page.tsx") urls.add(url("/"));
      else if (!["sitemap.ts", "robots.ts"].includes(rel)) full = true; // layout, globals.css, OG image
    } else if (dir.includes("[")) {
      const prefix = url("/" + dir.slice(0, dir.indexOf("[")));
      for (const u of sitemap) if (u.startsWith(prefix)) urls.add(u);
    } else {
      urls.add(url("/" + dir.replace(/\([^/]+\)\/?/g, "").replace(/\/$/, "")));
    }
  } else if (file.startsWith("public/images/")) {
    const name = file.slice("public/images/".length).replace(/\.[^.]+$/, "");
    for (const u of sitemap) if (u.endsWith(`/${name}`)) urls.add(u);
  } else if (file.startsWith("public/")) {
    // favicons, key files, static downloads: no page to re-crawl
  } else if (
    file.startsWith("src/") ||
    ["package.json", "package-lock.json", "next.config.ts", "postcss.config.mjs", "tsconfig.json"].includes(file)
  ) {
    full = true;
  }
  // docs/, scripts/, .github/, tests/, README and other repo files don't change pages.
}

const missing = [...mustExist].filter((u) => !inSitemap.has(u));
if (missing.length) {
  console.error(`not live yet: ${missing.join(", ")}`);
  process.exit(3);
}

const result = full ? sitemap : [...urls].filter((u) => inSitemap.has(u));
console.error(`${changed.length} changed files -> ${full ? "site-wide change, all" : result.length} URLs${removed.size ? ` + ${removed.size} removed` : ""}`);
console.log(JSON.stringify([...new Set([...result, ...removed])]));
