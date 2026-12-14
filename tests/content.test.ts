import { chromium } from "@playwright/test";
import { production } from "../site.ts";
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs";
import matter from "gray-matter";
import { load } from "cheerio";

test("CLI, draft exclusion, partial translations and technical Markdown in Chromium", async (t) => {
  const cwd = mkdtempSync(".fixture-");
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  for (const path of [
    "client",
    "tsconfig.json",
    "src",
    "site.ts",
    "eleventy.config.js",
    "scripts",
    "package.json",
  ])
    cpSync(path, cwd + "/" + path, { recursive: true });
  function run(args: string[], success = true) {
    const result = spawnSync(process.execPath, args, {
      cwd,
      encoding: "utf8",
      env: { ...process.env, NODE_ENV: "production" },
    });
    assert.ifError(result.error);
    assert.equal(result.status === 0, success, result.stdout + result.stderr);
    return result.stdout;
  }
  for (const kind of ["projects", "articles"]) {
    const args = ["scripts/new.ts", kind, "demo"];
    for (const bad of ["../demo", "Bad", "bad--slug", "index", ""])
      run([...args.slice(0, 2), bad], false);
    const output = run(args);
    for (const [dir, lang] of [
      ["en", "en"],
      ["ru", "ru"],
      ["zh", "zh-CN"],
    ]) {
      const file = "src/" + dir + "/" + kind + "/demo.md";
      assert(output.includes(file), output + file);
      const path = cwd + "/" + file;
      const { data } = matter(readFileSync(path, "utf8"));
      assert.equal(
        data.layout,
        kind === "projects" ? "layouts/project.njk" : "layouts/article.njk",
      );
      assert.equal(data.lang, lang);
      assert.equal(data.slug, "demo");
      assert.equal(data.id, kind + "-demo");
      assert.equal(data.draft, true);
      if (dir === "zh") continue;
      Object.assign(data, {
        title: "Demo",
        summary: "Sample",
        image: "/assets/zen.png",
        draft: false,
        seoTitle: kind + lang,
        seoDescription: "Example",
      });
      if (kind === "projects") Object.assign(data, { status: "active", technologies: ["JS"] });
      else data.tags = ["study"];
      if (dir === "ru") data.slug = "primer";
      writeFileSync(
        path,
        matter.stringify(
          kind === "articles" ? readFileSync("tests/article.md", "utf8") : "Example body",
          data,
        ),
      );
    }
    run(args, false);
  }
  run(["scripts/check.ts"]);
  run(["../node_modules/@11ty/eleventy/cmd.cjs"]);
  run(["scripts/verify.ts"]);
  for (const kind of ["projects", "articles"]) {
    const html = load(readFileSync(cwd + "/_site/en/" + kind + "/demo/index.html", "utf8"));
    assert(html("main").text().includes("Example body"));
    assert.equal(html('a[hreflang="zh-CN"]').length, 0);
    assert(html('a[hreflang="ru"]').attr("href")?.endsWith("/primer/"));
    const zh = readFileSync(cwd + "/_site/zh/" + kind + "/index.html", "utf8");
    assert(!zh.includes("/demo/"));
  }
  const browser = await chromium.launch();
  t.after(() => browser.close());
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("requestfailed", (request) => errors.push(request.url()));
    const base = "http://localhost" + production.pathname;
    await page.route(base + "**", (route) => {
      const path = route.request().url().slice(base.length);
      return route.fulfill({
        path: cwd + "/_site/" + path + (path.endsWith("/") ? "index.html" : ""),
      });
    });
    await page.goto(base + "en/articles/");
    await page.click('article a[href$="/articles/demo/"]');
    await page.waitForLoadState("load");
    assert.equal((await page.locator("header nav [aria-current]").innerText()).trim(), "Articles");
    assert.equal(await page.locator(".prose pre code").count(), 11);
    assert.equal(await page.locator(".prose pre:not(:has(.token))").count(), 0);
    for (const selector of ["p code", "table td", "h2", "h3", "blockquote", "ol ul li", "img"]) {
      assert(
        await page
          .locator(".prose " + selector)
          .first()
          .isVisible(),
        selector,
      );
    }
    assert(
      await page
        .locator(".prose img")
        .evaluate((img) => img instanceof HTMLImageElement && img.naturalWidth > 0),
    );
    assert(
      await page
        .locator(".prose pre")
        .first()
        .evaluate(
          (pre) => pre.scrollWidth > pre.clientWidth && getComputedStyle(pre).overflowX === "auto",
        ),
    );
    const listItem = page.locator(".prose ol ul li").first();
    assert.equal(await listItem.evaluate((li) => getComputedStyle(li).display), "list-item");
    assert.equal(await listItem.evaluate((li) => getComputedStyle(li, "::before").content), "none");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    await page.click('footer a[hreflang="ru"]');
    await page.waitForURL(base + "ru/articles/primer/");
    await page.waitForLoadState("load");
    if (width === 390) await page.click("#menu");
    await page.click("#navigation a[aria-current]");
    await page.waitForURL(base + "ru/articles/");
    assert.deepEqual(errors, []);
    await page.close();
  }
  const first = cwd + "/src/en/projects/demo.md";
  rmSync(first);
  run(["scripts/new.ts", "projects", "demo"], false);
  assert(!existsSync(first));
});
