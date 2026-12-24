import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { base, production, absolute } from "./site.ts";
import { chapters, chapterPage, biography } from "./scripts/journey.ts";
export default function (config) {
  config.addPlugin(syntaxHighlight, { templateFormats: ["md"], preAttributes: { tabindex: 0 } });
  config.amendLibrary("md", (md) => {
    const normalize = md.normalizeLink.bind(md);
    md.normalizeLink = (href) =>
      normalize(/^\/(?!\/)/.test(href) ? base.pathname + href.slice(1) : href);
  });

  config.setWatchJavaScriptDependencies(false);

  config.addWatchTarget("site.ts", { resetConfig: true });
  config.addWatchTarget("scripts/journey.ts", { resetConfig: true });
  config.addWatchTarget("client/");
  config.addWatchTarget("src/styles/");

  config.on("eleventy.before", () =>
    execFileSync(
      process.execPath,
      [fileURLToPath(import.meta.resolve("typescript/bin/tsc")), "-p", "client"],
      { stdio: "inherit" },
    ),
  );
  config.addFilter("chapters", chapters);
  config.addFilter("chapterPage", chapterPage);
  config.addFilter("biography", biography);
  config.addPassthroughCopy("src/assets");
  config.addGlobalData("analyticsOrigin", production.origin);
  config.addPreprocessor("drafts", "md", (data) => {
    if (data.draft) return false;
  });
  config.addFilter("absolute", absolute);
  config.addFilter("splitGalleryContent", (content) =>
    String(content).split("<!-- project-gallery -->"),
  );
  config.addFilter("translations", (items, id) =>
    items.filter((i) => i.data.id === id).sort((a, b) => a.data.lang.localeCompare(b.data.lang)),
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
