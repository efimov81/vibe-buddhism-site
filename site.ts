import languages from "./src/_data/languages.json" with { type: "json" };
export const production = new URL("https://efimov81.github.io/vibe-buddhism-site/");
export const base =
  process.env.NODE_ENV === "production" ? production : new URL("http://localhost:8080/");
export const absolute = (path: string) => new URL(path.replace(/^\//, ""), base).href;
export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export type Language = keyof typeof languages;
export const languageCodes = Object.keys(languages) as Language[];
export function language(value: unknown): Language {
  if (typeof value === "string" && Object.hasOwn(languages, value)) return value as Language;
  throw new Error("Unknown language: " + value);
}
