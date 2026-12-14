import timeline from "../src/_data/timeline.json" with { type: "json" };
import assert from "node:assert/strict";
import { existsSync, globSync, readFileSync } from "node:fs";
import matter from "gray-matter";
import languages from "../src/_data/languages.json" with { type: "json" };
import vibe from "../src/_data/vibe.json" with { type: "json" };
import { slugPattern, language, languageCodes } from "../site.ts";

const indexLayouts = new Map([
  ["home", "vibe"],
  ["projects", "project-list"],
  ["articles", "article-list"],
  ["path", "journey"],
]);
const entryLayouts = new Map([
  ["projects", "project"],
  ["articles", "article"],
  ["path", "journey-chapter"],
]);

const orders = new Set<string>(),
  chapterGroups = new Map<string, string[]>();
const ids = new Set<string>(),
  paths = new Set<string>(),
  groups = new Map<string, string | undefined>();
for (const path of globSync("src/**/*.md")) {
  const { data: d, content } = matter(readFileSync(path, "utf8"));
  const ui = languages[language(d.lang)];
  const check = (ok: unknown, key: string) => assert(ok, path + " — " + key);
  const requireText = (key: string) => check(typeof d[key] === "string" && d[key].trim(), key);
  for (const key of ["id", "layout", "lang"]) requireText(key);
  check(ui && path.startsWith("src" + ui.prefix), "lang");
  check(slugPattern.test(d.id), "id");
  check(existsSync("src/_includes/" + d.layout), "layout");
  const layout = d.kind ? entryLayouts.get(d.kind) : indexLayouts.get(d.id);
  check(d.layout === `layouts/${layout}.njk`, "layout for page type");
  check(!d.alias, "aliases must use pagination");
  const key = d.lang + "/" + d.id;
  check(!ids.has(key), "duplicate id");
  ids.add(key);
  check(!groups.has(d.id) || groups.get(d.id) === d.kind, "translation kind");
  groups.set(d.id, d.kind);
  if (!d.draft) for (const key of ["title", "seoTitle", "seoDescription"]) requireText(key);
  if (!d.kind) {
    check(indexLayouts.has(d.id) && path.endsWith("/index.md"), "page");
    if (d.lang === "en" && d.id === "home") assert.deepEqual(d.routes, [ui.root, ui.prefix]);
    continue;
  }
  check(entryLayouts.has(d.kind) && path.startsWith("src" + ui.prefix + d.kind + "/"), "kind");
  check(typeof d.slug === "string" && slugPattern.test(d.slug) && d.slug !== "index", "slug");
  const url = ui.prefix + d.kind + "/" + d.slug + "/";
  check(!paths.has(url) && !d.permalink && !d.alias, "url");
  paths.add(url);
  check(typeof d.draft === "boolean", "draft");
  if (d.kind === "path") {
    check(Object.hasOwn(timeline, d.id), "timeline");
    for (const key of Object.keys(timeline[d.id as keyof typeof timeline]))
      check(!(key in d), "duplicate timeline field " + key);
    Object.assign(d, timeline[d.id as keyof typeof timeline]);
    const orderKey = d.lang + "/" + d.order;
    check(Number.isInteger(d.order) && d.order > 0 && !orders.has(orderKey), "order");
    orders.add(orderKey);
    for (const field of ["focus", "relatedProjects", "relatedArticles"]) {
      check(
        Array.isArray(d[field]) && d[field].every((x) => typeof x === "string" && x.trim()),
        field,
      );
    }
    for (const date of [d.start, d.end]) {
      if (date != null) check(/^\d{4}(-((0[1-9])|(1[0-2])))?$/.test(date), "period");
    }
    check(typeof d.current === "boolean" && !(d.current && d.end), "current");
    check(typeof d.temporaryDates === "boolean", "temporaryDates");
    check(!d.start || !d.end || String(d.start) <= String(d.end), "start/end");
    const facts = [d.image];
    if (chapterGroups.has(d.id)) assert.deepEqual(facts, chapterGroups.get(d.id), path);
    chapterGroups.set(d.id, facts);
    if (!d.draft) {
      for (const field of ["alt", "experience", "epigraph"]) requireText(field);
      check(d.focus.length, "focus");
    }
  } else check(d.date instanceof Date && Number.isFinite(+d.date), "date");
  const list = d.kind === "articles" ? d.tags : d.technologies;
  check(
    Array.isArray(list) && list.every((value) => typeof value === "string" && value.trim()),
    "tags/technologies",
  );
  for (const link of [d.repository, d.demo])
    if (link) check(URL.canParse(link) && new URL(link).protocol === "https:", "link");
  if (d.draft) continue;
  for (const key of ["summary", "image"]) requireText(key);
  check(d.image.startsWith("/assets/") && existsSync("src" + d.image), "image");
  check(content.trim() && (d.kind === "path" || list.length), "body or list");
  if (d.kind === "projects") requireText("status");
}
for (const lang of languageCodes) {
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
