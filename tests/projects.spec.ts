import { test, expect } from "@playwright/test";
import languages from "../src/_data/languages.json" with { type: "json" };
import { languageCodes } from "../site.ts";
const projects = ["devboard", "ai-companion", "video-quality-analyzer"];

for (const width of [390, 1440]) {
  for (const lang of languageCodes) {
    test(`Project catalog and translations in ${lang} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      const catalog = languages[lang].prefix.slice(1) + "projects/";
      await page.goto(catalog);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      for (const card of await page.locator("main article").all()) {
        await expect(card.locator("time")).toBeVisible();
        const image = await card.locator("img").boundingBox();
        const title = await card.locator("h2").boundingBox();
        if (!image || !title) throw new Error("Missing project image or title");
        if (width === 390) expect(title.y).toBeGreaterThanOrEqual(image.y + image.height);
        else expect(title.x).toBeGreaterThanOrEqual(image.x + image.width);
      }
      for (const slug of projects) {
        await expect(page.locator(`article a[href$="/projects/${slug}/"]`)).toBeVisible();
      }
      for (const slug of projects) {
        await page.goto(catalog + slug + "/");
        await expect(page.locator("html")).toHaveAttribute("lang", lang);
        await expect(page.locator(".prose h2")).toHaveCount(4);
        const cover = page.locator("main > img");
        expect(await cover.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(
          0,
        );
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
        const gallery = page.locator("[data-project-gallery]");
        await expect(gallery).toHaveCount(1);
        await expect(gallery.locator("h2")).not.toBeEmpty();
        await expect(gallery.locator("figure")).toHaveCount(1);
        await expect(gallery.locator("img[loading=lazy][alt]")).toHaveCount(1);
        const columns = await gallery
          .locator(".project-gallery-grid")
          .evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").length);
        expect(columns).toBe(width < 640 ? 1 : 2);
        await gallery.locator(".project-gallery-grid").evaluate((grid) => {
          const secondItem = grid.firstElementChild!.cloneNode(true) as HTMLElement;
          secondItem.querySelector("a")!.dataset.caption = "Second gallery item";
          grid.append(secondItem);
        });
        const firstImage = gallery.locator("a").first();
        await firstImage.click();
        const lightbox = page.locator(".pswp");
        await expect(lightbox).toBeVisible();
        const caption = lightbox.locator(".pswp-project-caption");
        await expect(caption).not.toBeEmpty();
        const initialCaption = await caption.innerText();
        await page.keyboard.press("ArrowRight");
        await expect(caption).not.toHaveText(initialCaption);
        await page.keyboard.press("Escape");
        await expect(lightbox).toBeHidden();
        for (const target of languageCodes) {
          if (target === lang) continue;
          const link = page.locator(`footer a[hreflang="${target}"]`);
          expect(await link.getAttribute("href")).toMatch(
            new RegExp(languages[target].prefix + "projects/" + slug + "/$"),
          );
        }
      }
      await page.goto(catalog + "vibe-buddhism/");
      await expect(page.locator("[data-project-gallery]")).toHaveCount(0);
      await expect(page.locator("#project-gallery-title")).toHaveCount(0);
    });
  }
}
