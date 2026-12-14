import { readFileSync, existsSync, globSync } from "node:fs";
import assert from "node:assert/strict";
import { load } from "cheerio";
import matter from "gray-matter";
import { base, absolute, language } from "../site.ts";
import languages from "../src/_data/languages.json" with { type: "json" };
const read = (path: string) => readFileSync("_site/" + path, "utf8");
const pages = new Map<
    string,
    { alias?: boolean; id: string; lang: string; seoTitle: string; seoDescription: string }
  >(),
  titles = new Set();
for (const file of globSync("src/**/*.md")) {
  const { data: d } = matter(readFileSync(file, "utf8"));
  const ui = languages[language(d.lang)];
  const path =
    d.routes?.[0] ||
    d.permalink ||
    ui.prefix + (d.kind ? d.kind + "/" + d.slug + "/" : d.id === "home" ? "" : d.id + "/");
  if (d.draft) {
    assert(!existsSync("_site" + path + "index.html"), path);
    continue;
  }
  assert(!pages.has(absolute(path)), path);
  const metadata = {
    id: d.id,
    lang: d.lang,
    seoTitle: d.seoTitle,
    seoDescription: d.seoDescription,
  };
  pages.set(absolute(path), metadata);
  if (d.routes)
    for (const route of d.routes.slice(1)) pages.set(absolute(route), { ...metadata, alias: true });
}
assert.equal(globSync("_site/**/*.html").length, pages.size);
const sitemap = load(read("sitemap.xml"), { xml: true });
assert.deepEqual(
  sitemap("loc")
    .toArray()
    .map((el) => sitemap(el).text())
    .sort(),
  [...pages.keys()].filter((url) => !pages.get(url)?.alias).sort(),
);
assert(read("robots.txt").includes(absolute("/sitemap.xml")));
for (const [url, d] of pages) {
  const $ = load(read(url.slice(base.href.length) + "index.html"));
  const canonical = d.alias ? base.href : url;
  assert.equal($("html").attr("lang"), d.lang);
  for (const selector of [
    "header",
    "#navigation",
    "#menu",
    "main",
    "footer",
    "h1",
    "header [aria-current]:not([hreflang])",
    "header [hreflang][aria-current]",
    "footer [aria-current]",
    "script[data-origin]",
  ]) {
    assert.equal($(selector).length, 1, url + " " + selector);
  }
  assert.equal($("title").text(), d.seoTitle);
  if (!d.alias) {
    assert(!titles.has(d.seoTitle), d.seoTitle);
    titles.add(d.seoTitle);
  }
  assert.equal($("meta[name=description]").attr("content"), d.seoDescription);
  assert.equal($("[rel=canonical]").attr("href"), canonical);
  assert.equal($('[property="og:url"]').attr("content"), canonical);
  assert.equal(JSON.parse($('script[type="application/ld+json"]').text()).url, canonical);
  const versions = [...pages]
    .filter(([, p]) => p.id === d.id && !p.alias)
    .sort((a, b) => a[1].lang.localeCompare(b[1].lang));
  assert.equal($("link[hreflang]").length, versions.length + 1);
  assert.equal($("a[hreflang]").length, 2 * versions.length);
  assert.equal($("[hreflang=x-default]").attr("href"), versions[0][0]);
  for (const [target, p] of versions) {
    assert.equal($('link[hreflang="' + p.lang + '"]').attr("href"), target);
    for (const region of ["header", "footer"]) {
      const link = $(region + ' a[hreflang="' + p.lang + '"]');
      assert.equal(link.length, 1);
      assert.equal(
        link.attr("href"),
        new URL(target === base.href ? absolute(languages.en.prefix) : target).pathname,
      );
    }
  }
  for (const el of $("[href],[src],[property='og:image']").toArray()) {
    const raw = el.attribs.href ?? el.attribs.src ?? el.attribs.content;
    const target = new URL(raw, url);
    if (target.origin !== base.origin) continue;
    assert(target.href.startsWith(base.href), raw);
    const path = target.pathname.slice(base.pathname.length);
    const file = !path || path.endsWith("/") ? path + "index.html" : path;
    assert(existsSync("_site/" + file), url + " -> " + raw);
    if (target.hash) assert(load(read(file))(target.hash).length, url + " -> " + raw);
  }
}
console.log(pages.size, "pages verified at", base.href);
