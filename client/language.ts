const preferenceKey = "vibe-language";
const links = document.querySelectorAll<HTMLAnchorElement>(".language-switcher a[hreflang]");

function preferredLanguage() {
  const available = new Map<string, HTMLAnchorElement>();
  for (const link of links) available.set(link.hreflang.split("-")[0].toLowerCase(), link);
  try {
    const saved = localStorage.getItem(preferenceKey);
    if (saved && available.has(saved)) return available.get(saved);
  } catch {
    // Storage may be disabled.
  }
  for (const locale of navigator.languages?.length ? navigator.languages : [navigator.language]) {
    const match = available.get(locale.toLowerCase().split("-")[0]);
    if (match) return match;
  }
  return undefined;
}

if (document.body.hasAttribute("data-site-root")) {
  const target = preferredLanguage();
  if (target && !target.hasAttribute("aria-current") && target.pathname !== location.pathname) {
    location.replace(target.href + location.search + location.hash);
  }
}

for (const link of links) {
  link.addEventListener("click", () => {
    try {
      localStorage.setItem(preferenceKey, link.hreflang.split("-")[0].toLowerCase());
    } catch {
      // The localized link works without persistence.
    }
  });
}
