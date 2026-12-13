export const production = new URL("https://efimov81.github.io/vibe-buddhism-site/");
export const base =
  process.env.NODE_ENV === "production" ? production : new URL("http://localhost:8080/");
export const absolute = (path) => new URL(path.replace(/^\//, ""), base).href;
export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
