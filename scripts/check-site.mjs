#!/usr/bin/env node
// Checks the built site in out/. Run after `npm run build`. It catches four things:
// a broken internal link or anchor, an old URL that leads nowhere, a wrong command, and v23 leftovers.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const { pathToRegexp, compile } = createRequire(import.meta.url)("next/dist/compiled/path-to-regexp");
const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "out");
const json = (p) => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
const errors = [];

const pages = new Map();
for (const file of fs.readdirSync(out, { recursive: true }).filter((f) => f.endsWith(".html"))) {
  const html = fs.readFileSync(path.join(out, file), "utf8");
  const url = "/" + file.replace(/\.html$/, "").replace(/^index$/, "");
  // Drop script bodies: Next repeats the page in them.
  pages.set(url, { html, body: html.replace(/<script\b[\s\S]*?<\/script>/g, ""), ids: new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])) });
}

/** Null if `target` is a page (and anchor) or file that exists, otherwise the reason it isn't. */
function problem(target) {
  const url = new URL(target, "https://voidforge.build");
  if (url.origin !== "https://voidforge.build") return null;
  const page = pages.get(url.pathname);
  if (!page) return fs.existsSync(path.join(out, url.pathname)) && url.pathname !== "/" ? null : "no such page";
  return url.hash && !page.ids.has(url.hash.slice(1)) ? `no ${url.hash} on that page` : null;
}

for (const [url, { body }] of pages) {
  for (const [, href] of body.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
    const why = problem(new URL(href.replaceAll("&amp;", "&"), `https://voidforge.build${url}`).href);
    if (why) errors.push(`${url}: link to ${href}: ${why}`);
  }
  for (const [, src, srcSet] of body.matchAll(/<img\b[^>]*?\ssrc="([^"]+)"|\ssrcSet="([^"]+)"/gi)) {
    for (const file of src ? [src] : srcSet.split(",").map((s) => s.trim().split(" ")[0])) {
      if (!fs.existsSync(path.join(out, file))) errors.push(`${url}: no image at ${file}`);
    }
  }
}

const redirects = json("vercel.json").redirects.filter((r) => !r.has);
for (const old of json("scripts/old-urls.json")) {
  const hit = redirects.map((r) => {
    const keys = [];
    const m = pathToRegexp(r.source, keys, { strict: true }).exec(old);
    if (!m) return null;
    const params = Object.fromEntries(keys.map((k, i) => [k.name, k.modifier === "*" ? m[i + 1]?.split("/") : m[i + 1]]));
    const [to, hash] = r.destination.split("#");
    return (/^https?:/.test(to) ? to : compile(to)(params)) + (hash ? "#" + compile(hash)(params) : "");
  }).find(Boolean);
  const why = problem(hit ?? old);
  if (why) errors.push(`old URL ${old} -> ${hit ?? "(no redirect)"}: ${why}`);
}
for (const r of json("vercel.json").redirects.filter((r) => r.has)) {
  const why = problem(r.destination);
  if (why) errors.push(`redirect to ${r.destination}: ${why}`);
}

const data = json("src/data/voidforge.json");
const text = (html) => html.replace(/<[^>]+>/g, "").replaceAll("&quot;", '"').replaceAll("&#x27;", "'").replaceAll("&amp;", "&");
const install = text(pages.get("/install")?.body ?? "");
for (const command of data.install) if (!install.includes(command)) errors.push(`/install does not show: ${command}`);
const lessonPages = [...pages.keys()].filter((p) => /^\/lessons\/vf-\d+$/.test(p)).length;
const lessons = data.areas.reduce((n, a) => n + a.lessons.length, 0);
if (lessonPages !== lessons) errors.push(`${lessons} lessons but ${lessonPages} lesson pages`);

// The changelog quotes history, so it is the one place these may appear.
for (const [url, { body }] of pages) {
  const old = url !== "/changelog" && text(body).match(/npx voidforge-build|\b26[04]\+? agents|33 commands|silver surfer|holocron/i);
  if (old) errors.push(`${url}: still says "${old[0]}"`);
}

if (errors.length) {
  console.error(errors.join("\n") + `\n\n${errors.length} problem(s)`);
  process.exit(1);
}
console.log(`${pages.size} pages, every link and old URL resolves`);
