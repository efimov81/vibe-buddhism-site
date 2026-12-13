import { base, production, absolute } from "./site.js";
import { chapters, biography } from "./scripts/journey.js";
export default function (config) {
  config.addFilter("chapters", chapters);
  config.addFilter("biography", biography);
  config.addPassthroughCopy("src/assets");
  config.addGlobalData("analyticsOrigin", production.origin);
  config.addPreprocessor("drafts", "md", (data) => {
    if (data.draft) return false;
  });
  config.addFilter("absolute", absolute);
  config.addFilter("translations", (items, id) =>
    items
      .filter((i) => i.data.id === id && !i.data.alias)
      .sort((a, b) => a.data.lang.localeCompare(b.data.lang)),
  );
  config.addFilter("listing", (items, kind, lang) =>
    items.filter((i) => i.data.kind === kind && i.data.lang === lang).reverse(),
  );
  config.addFilter("schema", (data) =>
    JSON.stringify({
      "@context": "https://schema.org",
      "@type": data.kind === "articles" ? "Article" : "WebPage",
      name: data.seoTitle,
      description: data.seoDescription,
      inLanguage: data.lang,
      url: absolute(data.canonicalPath),
      ...(data.kind === "articles"
        ? { headline: data.title, datePublished: data.page.date, image: absolute(data.image) }
        : {}),
    }).replaceAll("<", "\\u003c"),
  );
  return { dir: { input: "src" }, pathPrefix: base.pathname, markdownTemplateEngine: false };
}
