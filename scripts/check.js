import assert from "node:assert/strict";
import { existsSync, globSync, readFileSync } from "node:fs";
import matter from "gray-matter";
import languages from "../src/_data/languages.json" with { type: "json" };
import vibe from "../src/_data/vibe.json" with { type: "json" };
import { slugPattern } from "../site.js";

const ids = new Set(),
  paths = new Set(),
  groups = new Map();
for (const path of globSync("src/**/*.md")) {
  const { data: d, content } = matter(readFileSync(path, "utf8"));
  const ui = languages[d.lang];
  const check = (ok, key) => assert(ok, path + " — " + key);
  const requireText = (key) => check(typeof d[key] === "string" && d[key].trim(), key);
  for (const key of ["id", "layout", "lang"]) requireText(key);
  check(ui && path.startsWith("src" + ui.prefix), "lang");
  check(slugPattern.test(d.id), "id");
  check(existsSync("src/_includes/" + d.layout), "layout");
  if (!d.alias) {
    const key = d.lang + "/" + d.id;
    check(!ids.has(key), "duplicate id");
    ids.add(key);
    check(!groups.has(d.id) || groups.get(d.id) === d.kind, "translation kind");
    groups.set(d.id, d.kind);
  }
  if (!d.draft) for (const key of ["title", "seoTitle", "seoDescription"]) requireText(key);
  if (!d.kind) {
    check(
      (["home", "projects", "articles"].includes(d.id) && path.endsWith("/index.md")) ||
        (d.alias && path === "src/en/alias.md"),
      "page",
    );
    continue;
  }
  check(
    ["projects", "articles"].includes(d.kind) && path.startsWith("src" + ui.prefix + d.kind + "/"),
    "kind",
  );
  check(typeof d.slug === "string" && slugPattern.test(d.slug) && d.slug !== "index", "slug");
  const url = ui.prefix + d.kind + "/" + d.slug + "/";
  check(!paths.has(url) && !d.permalink && !d.alias, "url");
  paths.add(url);
  check(typeof d.draft === "boolean", "draft");
  check(d.date instanceof Date && Number.isFinite(+d.date), "date");
  const list = d.kind === "projects" ? d.technologies : d.tags;
  check(
    Array.isArray(list) && list.every((value) => typeof value === "string" && value.trim()),
    "tags/technologies",
  );
  for (const link of [d.repository, d.demo])
    if (link) check(URL.canParse(link) && new URL(link).protocol === "https:", "link");
  if (d.draft) continue;
  for (const key of ["summary", "image"]) requireText(key);
  check(d.image.startsWith("/assets/") && existsSync("src" + d.image), "image");
  check(content.trim() && list.length, "body or list");
  if (d.kind === "projects") requireText("status");
}
for (const lang of Object.keys(languages)) {
  for (const group of [
    languages,
    vibe,
    Object.fromEntries(Object.entries(vibe).map(([k, v]) => [k, v.issues])),
  ]) {
    assert.deepEqual(Object.keys(group[lang]).sort(), Object.keys(group.en).sort());
  }
  assert.equal(vibe[lang].steps.length, 8);
  const { sayings } = vibe[lang];
  assert(sayings.length >= 28 && sayings.length === vibe.ru.sayings.length, lang);
  assert(
    sayings.every((quote) => typeof quote === "string" && quote.trim()),
    lang,
  );
  assert.equal(new Set(sayings).size, sayings.length, lang);
}
console.log(ids.size, "unique localized pages and entries");
