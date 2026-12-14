import type { Chapter } from "../scripts/journey.ts";
import timeline from "../src/_data/timeline.json" with { type: "json" };
import { test, expect } from "@playwright/test";
import { readFileSync, globSync } from "node:fs";
import matter from "gray-matter";
import { production, languageCodes } from "../site.ts";
import languages from "../src/_data/languages.json" with { type: "json" };
import journey from "../src/_data/journey.json" with { type: "json" };
import vibe from "../src/_data/vibe.json" with { type: "json" };

test.use({ permissions: ["clipboard-read", "clipboard-write"] });
for (const lang of languageCodes) {
  const ui = languages[lang];
  const prefix = ui.prefix.slice(1);
  const chapters = globSync("src/" + prefix + "path/*.md")
    .map((file) => matter(readFileSync(file, "utf8")))
    .filter((m) => m.data.kind === "path")
    .map(({ data, content }) => ({
      data: { ...(data as Chapter), ...timeline[data.id as keyof typeof timeline] },
      content,
    }))
    .sort((a, b) => a.data.order - b.data.order);
  const live = chapters.filter((m) => !m.data.draft);
  for (const width of [390, 1440]) {
    test(lang + " path " + width, async ({ page, baseURL }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("response", (r) => {
        if (r.status() >= 400) errors.push(r.url());
      });
      await page.setViewportSize({ width, height: 900 });
      await page.goto(prefix + "projects/vibe-buddhism/");
      if (width === 390) await page.click("#menu");
      await page.locator("#navigation").getByText(journey[lang].title).click();
      const overview = baseURL + prefix + "path/";
      await expect(page).toHaveURL(overview);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      await expect(page.locator("article h2")).toHaveText(live.map((m) => m.data.title));
      await page.click("#copy-path");
      await expect(page.locator("#copy-status")).toHaveText(journey[lang].copied);
      const copied = await page.evaluate(() => navigator.clipboard.readText());
      expect(copied).toContain(vibe[lang].name);
      expect(copied).toContain(production.href + prefix + "path/");
      const download = page.waitForEvent("download");
      await page.click("[download]");
      const file = await download;
      expect(file.suggestedFilename()).toBe("biography.md");
      const full = readFileSync(await file.path(), "utf8");
      for (const { data: d, content } of chapters) {
        expect(full.includes("## " + d.title + "\n")).toBe(!d.draft);
        expect(copied.includes(d.summary)).toBe(!d.draft);
        if (d.draft) {
          expect(full).not.toContain(content.trim());
          continue;
        }
        expect(full).toContain(content.trim().split("\n")[0]);
        expect(copied).not.toContain(d.epigraph);
        if (d.temporaryDates) expect(copied).toContain(journey[lang].temporary);
        for (const value of [d.company, d.role, ...d.technologies].filter(Boolean))
          expect(copied).toContain(value);
      }
      await page.locator("article .read").first().click();
      for (const [index, { data: d }] of live.entries()) {
        if (index) await page.click('a[rel="next"]');
        await expect(page.locator("h1")).toHaveText(d.title);
        if (d.relatedProjects.includes("vibe-buddhism"))
          await expect(page.locator('.story a[href$="/vibe-buddhism/"]')).toBeVisible();
        if (d.start) await expect(page.locator(".period")).toContainText(d.start.slice(0, 4));
        await expect(page.locator('a[rel="prev"]')).toHaveCount(index ? 1 : 0);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      }
      await expect(page.locator('a[rel="next"]')).toHaveCount(0);

      await page.click('a[rel="prev"]');
      await expect(page.locator("h1")).toHaveText(live[live.length - 2].data.title);
      const translation = page.locator("footer a[hreflang]:not([aria-current])").first();
      const translatedURL = await translation.getAttribute("href");
      if (!translatedURL) throw Error("Missing translation");
      await translation.click();
      await expect(page).toHaveURL(new URL(translatedURL, baseURL).href);
      await expect(page.locator("[data-chapter]")).toHaveAttribute(
        "data-chapter",
        live[live.length - 2].data.id,
      );
      await page.click(".chapter-nav a:not([rel])");
      await expect(page.locator(".summit")).toBeVisible();
      expect(errors).toEqual([]);
    });
  }
}
test("consented path analytics excludes biography text", async ({ page, baseURL }) => {
  await page.route(production.href + "**", async (route) => {
    const local = route
      .request()
      .url()
      .replace(production.href, baseURL ?? "");
    await route.fulfill({ response: await page.request.get(local) });
  });
  await page.route("https://www.googletagmanager.com/**", (route) =>
    route.fulfill({ body: "", contentType: "application/javascript" }),
  );
  await page.goto(production.href + "ru/path/");
  await page.click("#allow");
  await page.click("#copy-path");
  await expect(page.locator("#copy-status")).toHaveText(journey.ru.copied);
  const download = page.waitForEvent("download");
  await page.click("[download]");
  await download;
  const events = () =>
    page.evaluate(() =>
      (window.dataLayer ?? [])
        .filter((e) => e[0] === "event")
        .map((e) => [e[1], Object.keys(e[2]).sort()]),
    );
  expect(await events()).toEqual(
    ["master_path_view", "master_path_copy", "master_biography_download"].map((name) => [
      name,
      ["send_to"],
    ]),
  );
  await page.locator("article .read").first().click();
  await page.waitForLoadState("load");
  expect(await events()).toEqual([["master_chapter_open", ["chapter_id", "send_to"]]]);
});
test("chronology and Markdown remain available without scripts", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto(baseURL + "ru/path/");
  await expect(page.locator("article").first()).toContainText("PHP");
  await expect(page.locator("[download]")).toBeVisible();
  await page.locator("article .read").first().click();
  await expect(page.locator(".story")).toContainText("Gang of Four");
  await page.close();
});
test("manual copy fallback when browser denies clipboard access", async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await page.goto("en/path/");
  await page.click("#copy-path");
  await expect(page.locator("#copy-status")).toHaveText(journey.en.manual);
  await expect(page.locator("textarea")).toBeVisible();
  await expect(page.locator("textarea")).toHaveValue(/PHP/);
});
