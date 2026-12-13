import { compile } from "sass";

export const data = { permalink: "assets/style.css", eleventyExcludeFromCollections: true };

export function render() {
  return compile("src/styles/main.scss").css;
}
