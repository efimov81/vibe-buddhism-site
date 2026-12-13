export default {
  permalink: (data) =>
    data.kind
      ? data.languages[data.lang].prefix + data.kind + "/" + data.slug + "/"
      : (data.route ?? data.permalink),
  canonicalPath: (data) => (data.id === "home" && data.lang === "en" ? "/" : data.page.url),
};
