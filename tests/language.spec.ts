import { test, expect } from "@playwright/test";

for (const [locale, path] of [
  ["ru-RU", "ru/"],
  ["zh-TW", "zh/"],
  ["en-GB", ""],
  ["de-DE", ""],
]) {
  test.describe(locale, () => {
    test.use({ locale });
    test("root follows browser locale", async ({ page, baseURL }) => {
      await page.goto("./?source=test#truth", { waitUntil: "commit" });
      await expect(page).toHaveURL(baseURL + path + "?source=test#truth");
      await expect(page.locator("header.interactive")).toBeVisible();
    });
  });
}

for (const width of [320, 390, 1101, 1440]) {
  test("language controls at " + width, async ({ page, baseURL }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.addInitScript(() =>
      Object.defineProperty(navigator, "languages", { value: ["de", "ru-KZ", "zh-CN"] }),
    );
    await page.goto("./", { waitUntil: "commit" });
    await expect(page).toHaveURL(baseURL + "ru/");
    const summary = page.locator("header summary");
    await expect(summary).toHaveText("Русский");
    await expect(summary).toBeInViewport({ ratio: 1 });
    expect(
      await page.locator("header").evaluate((el) => el.scrollWidth - el.clientWidth),
    ).toBeLessThanOrEqual(1);
    await summary.press("Enter");
    await page.keyboard.press("Tab");
    await expect(page.locator("header [hreflang=en]")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(summary).toBeFocused();
    await summary.press("Space");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(baseURL + "en/");
    await page.goto("./");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await page.goto("ru/articles/harness-engineering/");
    await expect(summary).toHaveText("Русский");
    await page.locator('footer [hreflang="zh-CN"]').click();
    await expect(page).toHaveURL(baseURL + "zh/articles/harness-engineering/");
    await page.goto("./", { waitUntil: "commit" });
    await expect(page).toHaveURL(baseURL + "zh/");
  });
}

test("fallback locale and blocked storage", async ({ page, baseURL }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "languages", { value: undefined });
    Object.defineProperty(navigator, "language", { value: "zh-Hant" });
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("blocked");
      },
    });
  });
  await page.goto("./", { waitUntil: "commit" });
  await expect(page).toHaveURL(baseURL + "zh/");
  await page.click("header summary");
  await page.click("header [hreflang=en]");
  await expect(page).toHaveURL(baseURL + "en/");
});

test.describe("native language dropdown", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 320, height: 800 } });
  test("article translations", async ({ page, baseURL }) => {
    await page.goto("en/articles/harness-engineering/");
    await page.click("header summary");
    await page.click("header [hreflang=ru]");
    await expect(page).toHaveURL(baseURL + "ru/articles/harness-engineering/");
  });
});
