export default {
  permalink: (data) =>
    data.kind
      ? data.languages[data.lang].prefix + data.kind + "/" + data.slug + "/"
      : data.permalink,
  canonicalPath: (data) => (data.alias ? "/" : data.page.url),
};
