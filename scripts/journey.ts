import { absolute, type Language } from "../site.ts";
import journey from "../src/_data/journey.json" with { type: "json" };
import vibe from "../src/_data/vibe.json" with { type: "json" };
import languages from "../src/_data/languages.json" with { type: "json" };

interface Period {
  start: string | null;
  end: string | null;
  order: number;
  current: boolean;
  temporaryDates: boolean;
}
interface PageData {
  id: string;
  title: string;
  lang: Language;
  kind?: string;
  draft?: boolean;
}
export interface Chapter extends PageData {
  kind: "path";
  timeline: Record<string, Period>;
  company: string;
  role: string;
  summary: string;
  epigraph: string;
  focus: string[];
  experience: string;
  technologies: string[];
  relatedArticles: string[];
  relatedProjects: string[];
  page: { rawInput: string };
}
interface Entry<T extends PageData = PageData> {
  data: T;
  url: string;
}

function byline(d: Chapter & Period, ui: (typeof journey)[Language]) {
  function format(value: string | null) {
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

export function chapters(items: Entry[], lang: Language) {
  const local = items.filter((item) => item.data.lang === lang && !item.data.draft);
  const related = (kind: string, ids: string[]) =>
    local.filter((item) => item.data.kind === kind && ids.includes(item.data.id));
  return local
    .filter((item): item is Entry<Chapter> => item.data.kind === "path")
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

export function chapterPage(items: Entry[], lang: Language, id: string) {
  const entries = chapters(items, lang);
  const index = entries.findIndex((entry) => entry.id === id);
  if (index < 0) throw new Error(`Missing published chapter: ${lang}/${id}`);
  return {
    current: entries[index],
    previous: entries[index - 1],
    next: entries[index + 1],
  };
}

export function biography(entries: ReturnType<typeof chapters>, lang: Language, full = false) {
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
