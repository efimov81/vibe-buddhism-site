import { absolute } from "../site.js";
import journey from "../src/_data/journey.json" with { type: "json" };
import vibe from "../src/_data/vibe.json" with { type: "json" };
import languages from "../src/_data/languages.json" with { type: "json" };

function byline(d, ui) {
  function format(value) {
    if (!value) return "";
    if (String(value).length === 4) return String(value) + (d.lang === "zh-CN" ? "年" : "");
    return new Intl.DateTimeFormat(d.lang, {
      year: "numeric",
      month: "long",
      timeZone: "UTC",
    }).format(new Date(value + "-01"));
  }
  const dates = [format(d.start), d.current ? ui.current : format(d.end)]
    .filter(Boolean)
    .join(" – ");
  const period = d.temporaryDates && dates ? ui.temporary + " · " + dates : dates;
  return [period, d.company, d.role].filter(Boolean).join(" · ");
}

export function chapters(items, lang) {
  const local = items.filter((item) => item.data.lang === lang && !item.data.draft);
  const related = (kind, ids) =>
    local.filter((item) => item.data.kind === kind && ids.includes(item.data.id));
  return local
    .filter((item) => item.data.kind === "path")
    .map(({ data, url }) => ({ data: { ...data, ...data.timeline[data.id] }, url }))
    .sort((a, b) => a.data.order - b.data.order)
    .map(({ data: d, url }) => ({
      ...d,
      url,
      number: ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"][d.order - 1] ?? d.order,
      byline: byline(d, journey[lang]),
      related: [
        ...related("projects", d.relatedProjects),
        ...related("articles", d.relatedArticles),
      ],
    }));
}

export function biography(entries, lang, full = false) {
  const ui = journey[lang];
  const lines = [(full ? "# " : "") + vibe[lang].name];
  for (const d of entries) {
    lines.push("");
    if (full) lines.push("## " + d.title, "");
    if (d.byline) lines.push(d.byline);
    lines.push(d.summary);
    if (full)
      lines.push(
        "",
        d.page.rawInput.trim().replace(/^## /gm, "### "),
        "",
        ui.focus + " · " + d.focus.join(", "),
        "",
      );
    if (d.technologies.length) lines.push(ui.technologies + " · " + d.technologies.join(", "));
    lines.push(ui.experience + " · " + d.experience);
    if (full) {
      lines.push("", "> " + d.epigraph);
      for (const item of d.related)
        lines.push("", "[" + item.data.title + "](" + absolute(item.url) + ")");
    }
  }
  lines.push("", absolute(languages[lang].prefix + "path/"));
  return lines.join("\n").trim();
}
