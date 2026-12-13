import { element } from "./dom.js";
// Set only the public GA4 web stream ID. Empty means no collection or prompt.
function analytics(): NonNullable<Window["trackVibe"]> {
  const { origin, path, chapter } = element("script[data-origin]").dataset;
  const id = "G-HTQXK3ST72";
  const noop = () => {};
  if (location.origin !== origin || !/^G-[A-Z0-9]+$/.test(id)) return noop;

  const key = "vibe.analytics.v1";
  const prefs = element("#privacy");
  const panel = element("#consent");
  const status = element("#consent p");
  const landing = new URL(location.href);
  const debug = landing.searchParams.get("ga_debug") === "1";
  const page = new URL(landing.pathname, landing.origin);
  let referrer = "";
  try {
    referrer = new URL(document.referrer).origin + "/";
  } catch {
    /* Direct navigation. */
  }
  let enabled = false;
  const gtag = window.gtag;
  const track: NonNullable<Window["trackVibe"]> = (...[name, params]) => {
    if (enabled) gtag("event", name, { ...params, send_to: id });
  };
  function start() {
    if (enabled) return;
    enabled = true;
    window.dataLayer = window.dataLayer || [];
    gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    gtag("js", new Date());
    gtag("config", id, {
      page_location: page.href,
      page_referrer: referrer,
      cookie_domain: location.hostname,
      cookie_expires: 15552000,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      ...(debug ? { debug_mode: true } : {}),
    });
    if (path) track("master_path_view");
    if (chapter) track("master_chapter_open", { chapter_id: chapter });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    script.onerror = () => {
      enabled = false;
      status.textContent = panel.dataset.error ?? "";
    };
    document.head.append(script);
  }
  function choose(allow: boolean) {
    panel.hidden = true;
    window[`ga-disable-${id}`] = !allow;
    try {
      localStorage.setItem(key, JSON.stringify({ allow, expires: Date.now() + 15552000000 }));
    } catch {
      /* Session only. */
    }
    if (allow) {
      start();
      return;
    }
    window[`ga-disable-${id}`] = true;
    for (const name of ["_ga", "_ga_" + id.slice(2)]) {
      for (const domain of ["", "; Domain=" + location.hostname])
        document.cookie = name + "=; Max-Age=0; Path=/" + domain;
    }
    if (enabled) {
      enabled = false;
      location.reload();
    }
  }
  prefs.hidden = false;
  prefs.onclick = () => {
    status.textContent = (enabled ? panel.dataset.enabled : panel.dataset.disabled) ?? "";
    panel.hidden = false;
    element("#allow").focus();
  };
  element("#allow").onclick = () => choose(true);
  element("#deny").onclick = () => choose(false);
  let saved: unknown;
  try {
    saved = JSON.parse(localStorage.getItem(key) ?? "null");
  } catch {
    /* Ask again. */
  }
  if (
    saved &&
    typeof saved === "object" &&
    "expires" in saved &&
    typeof saved.expires === "number" &&
    saved.expires > Date.now() &&
    "allow" in saved &&
    typeof saved.allow === "boolean"
  ) {
    if (saved.allow) start();
  } else panel.hidden = false;
  return track;
}
window.trackVibe = analytics();
