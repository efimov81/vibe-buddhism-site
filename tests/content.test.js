import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs";
import matter from "gray-matter";
import { load } from "cheerio";

test("CLI, draft exclusion, partial translations and both layouts", (t) => {
  const cwd = mkdtempSync(".fixture-");
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  for (const path of ["src", "site.js", "eleventy.config.js", "scripts", "package.json"])
    cpSync(path, cwd + "/" + path, { recursive: true });
  function run(args, success = true) {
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
    const args = ["scripts/new.js", kind, "demo"];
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
      writeFileSync(path, matter.stringify("Example body", data));
    }
    run(args, false);
  }
  run(["scripts/check.js"]);
  run(["../node_modules/@11ty/eleventy/cmd.cjs"]);
  run(["scripts/verify.js"]);
  for (const kind of ["projects", "articles"]) {
    const html = load(readFileSync(cwd + "/_site/en/" + kind + "/demo/index.html", "utf8"));
    assert(html("main").text().includes("Example body"));
    assert.equal(html('a[hreflang="zh-CN"]').length, 0);
    assert(html('a[hreflang="ru"]').attr("href").endsWith("/primer/"));
    const zh = readFileSync(cwd + "/_site/zh/" + kind + "/index.html", "utf8");
    assert(!zh.includes("/demo/"));
  }
  const first = cwd + "/src/en/projects/demo.md";
  rmSync(first);
  run(["scripts/new.js", "projects", "demo"], false);
  assert(!existsSync(first));
});
