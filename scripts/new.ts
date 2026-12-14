import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { slugPattern } from "../site.ts";
import languages from "../src/_data/languages.json" with { type: "json" };
const [kind, slug, ...extra] = process.argv.slice(2);
if (
  !["projects", "articles"].includes(kind) ||
  !slug ||
  !slugPattern.test(slug) ||
  slug === "index" ||
  extra.length
) {
  console.error(
    "Укажите slug из строчных латинских букв и цифр через дефис, например example-project. index зарезервирован.",
  );
  process.exit(1);
}
const files = Object.entries(languages).map(([lang, ui]) => ({
  lang,
  path: "src" + ui.prefix + kind + "/" + slug + ".md",
}));
for (const { path } of files)
  if (existsSync(path)) {
    console.error("Файл уже существует: " + path);
    process.exit(1);
  }
const fields =
  kind === "projects" ? 'status: ""\ntechnologies: []\nrepository: ""\ndemo: ""' : "tags: []";
for (const { lang, path } of files) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(
    path,
    `---
layout: layouts/${kind === "projects" ? "project" : "article"}.njk
kind: ${kind}
id: ${kind}-${slug}
slug: "${slug}"
lang: ${lang}
title: ""
summary: ""
date: ${new Date().toISOString().slice(0, 10)}
image: ""
${fields}
seoTitle: ""
seoDescription: ""
draft: true
---
`,
    { flag: "wx" },
  );
  console.log(path);
}
