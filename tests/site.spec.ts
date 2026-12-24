import { test, expect } from "@playwright/test";
import languages from "../src/_data/languages.json" with { type: "json" };
import vibe from "../src/_data/vibe.json" with { type: "json" };
import { production, languageCodes } from "../site.ts";
for (const width of [390, 1440])
  for (const lang of languageCodes) {
    const ui = languages[lang];
    test(lang + " " + width, async ({ page, baseURL }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("response", (response) => {
        if (response.status() >= 400) errors.push(response.url());
      });
      page.on("requestfailed", (request) => errors.push(request.url()));
      page.on("request", (request) => {
        if (request.url().includes("google")) errors.push(request.url());
      });
      await page.setViewportSize({ width, height: 900 });
      await page.goto("./");
      await page.locator('footer a[hreflang="' + lang + '"]').click();
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator(".hero")).toBeVisible();
      const openMenu = async () => {
        if (width < 1101) await page.click("#menu");
      };
      await openMenu();
      await page.getByText(ui.articles, { exact: true }).first().click();
      await expect(page).toHaveURL(baseURL + ui.prefix.slice(1) + "articles/");
      await expect(page.locator("header nav [aria-current]")).toHaveText(ui.articles);
      await openMenu();
      await page.getByText(ui.projects, { exact: true }).first().click();
      await page.locator('article a[href$="/vibe-buddhism/"]').click();
      await expect(page.locator("header nav [aria-current]")).toHaveText(ui.projects);
      await expect(page.locator(".prose h2")).toHaveCount(3);
      await expect(page.locator(".hero")).toHaveCount(0);
      await page.locator("header .brand").click();
      const v = vibe[lang];
      await expect(page.locator(".hero img")).toHaveJSProperty("complete", true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      await page.locator("#sound").click();
      await expect(page.locator("#sound")).toHaveAttribute("aria-pressed", "true");
      await page.locator("#sound").click();
      await expect(page.locator("#sound")).toHaveAttribute("aria-pressed", "false");
      await page.locator('.hero a[href="#truth"]').click();
      await expect(page.locator("#truth")).toBeInViewport();
      await page.goto(ui.root.slice(1) + "#path");
      await expect(page).toHaveURL(/#path$/);
      await expect(page.locator("#path li")).toHaveCount(8);
      const quote = page.locator("#wisdom span:visible");
      const seen = [];
      for (let i = 1; i <= v.sayings.length; i++) {
        await expect(page.locator("#wisdom output")).toHaveText(
          String(i).padStart(2, "0") + " / " + v.sayings.length,
        );
        seen.push(await quote.innerText());
        await page.click("#next");
      }
      expect(new Set(seen)).toEqual(new Set(v.sayings));
      await expect(quote).toHaveText(seen[0]);
      await page.click("#prev");
      await expect(quote).toHaveText(seen[seen.length - 1]);
      await page.click("#next");
      await expect(quote).toHaveText(seen[0]);
      for (const [id, issue] of Object.entries(v.issues)) {
        await page.selectOption("#issue", id);
        await expect(page.locator("#oracle blockquote")).toHaveText(issue.answer);
      }
      for (const [button, message] of [
        ["release", v.released],
        ["finish", v.browser],
      ]) {
        await page.click("#" + button);
        await expect(page.locator("dialog p")).toHaveText(message);
        await page.click("dialog button");
      }
      await page.locator("footer").scrollIntoViewIfNeeded();
      const backToTop = page.locator(".back-to-top");
      await expect(backToTop).toBeVisible();
      await backToTop.click();
      await expect(backToTop).toBeHidden();
      await expect(page.locator("header")).toBeInViewport();
      await page.locator('footer a[hreflang="en"]').click();
      await expect(page).toHaveURL(baseURL + "en/");
      expect(errors).toEqual([]);
    });
  }
test("consent and event delivery with intercepted GA", async ({ page, baseURL }) => {
  let loads = 0;
  await page.route(production.href + "**", async (route) => {
    const local = route
      .request()
      .url()
      .replace(production.href, baseURL ?? "");
    await route.fulfill({ response: await page.request.get(local) });
  });
  await page.route("https://www.googletagmanager.com/**", (route) => {
    loads++;
    return route.fulfill({ body: "", contentType: "application/javascript" });
  });
  await page.goto(production.href + "ru/?utm_source=private");
  await page.click("#deny");
  expect(loads).toBe(0);
  await page.click("#privacy");
  await page.click("#allow");
  await page.click("#privacy");
  await page.click("#allow");
  await page.click("#next");
  await expect.poll(() => loads).toBe(1);
  const events = await page.evaluate(() =>
    (window.dataLayer ?? []).map((item) => Array.from(item)),
  );
  expect(events.filter((e) => e[0] === "config")).toHaveLength(1);
  expect(JSON.stringify(events)).not.toContain("private");
  expect(events.at(-1)?.[1]).toBe("wisdom_next");
});
test.describe("Static HTML", () => {
  test.use({ javaScriptEnabled: false });
  test("content and translations work without scripts", async ({ page }) => {
    await page.goto("ru/");
    await expect(page.locator("li")).toHaveCount(8);
    await expect(page.locator("#wisdom span").first()).toHaveText(vibe.ru.sayings[0]);
    await page.locator('footer a[hreflang="zh-CN"]').click();
    await expect(page.locator("#founder h2")).toHaveText(vibe["zh-CN"].name);
  });
});
test("project remains usable when analytics is blocked", async ({ page }) => {
  await page.route("**/assets/analytics.js", (route) => route.abort());
  await page.goto("en/");
  await page.click("#release");
  await expect(page.locator("dialog p")).toHaveText(vibe.en.released);
  await page.click("dialog button");
  const quote = page.locator("#wisdom span:visible");
  const first = await quote.innerText();
  await page.click("#next");
  await expect(quote).not.toHaveText(first);
});

test("legacy project anchors reach the localized teaching", async ({ page, baseURL }) => {
  await page.goto("ru/projects/vibe-buddhism/#oracle");
  await expect(page).toHaveURL(baseURL + "ru/#oracle");
  await expect(page.locator("#issue")).toBeVisible();
});
