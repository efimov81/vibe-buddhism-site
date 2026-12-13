// Set only the public GA4 web stream ID. Empty means no collection or prompt.
window.trackVibe = (() => {
  const id = "G-HTQXK3ST72";
  const noop = () => {};
  if (location.origin !== document.currentScript.dataset.origin || !/^G-[A-Z0-9]+$/.test(id))
    return noop;
  const { path, chapter } = document.currentScript.dataset;
  const key = "vibe.analytics.v1";
  const prefs = document.querySelector("#privacy");
  const panel = document.querySelector("#consent");
  const status = panel.querySelector("p");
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
  function gtag() {
    window.dataLayer.push(arguments);
  }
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
    if (path) gtag("event", "master_path_view", { send_to: id });
    if (chapter) gtag("event", "master_chapter_open", { chapter_id: chapter, send_to: id });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    script.onerror = () => {
      enabled = false;
      status.textContent = panel.dataset.error;
    };
    document.head.append(script);
  }
  function choose(allow) {
    panel.hidden = true;
    window["ga-disable-" + id] = !allow;
    try {
      localStorage.setItem(key, JSON.stringify({ allow, expires: Date.now() + 15552000000 }));
    } catch {
      /* Session only. */
    }
    if (allow) {
      start();
      return;
    }
    window["ga-disable-" + id] = true;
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
    status.textContent = enabled ? panel.dataset.enabled : panel.dataset.disabled;
    panel.hidden = false;
    panel.querySelector("button").focus();
  };
  document.querySelector("#allow").onclick = () => choose(true);
  document.querySelector("#deny").onclick = () => choose(false);
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(key));
  } catch {
    /* Ask again. */
  }
  if (saved?.expires > Date.now() && typeof saved.allow === "boolean") {
    if (saved.allow) start();
  } else panel.hidden = false;
  return (name, params = {}) => {
    if (enabled) gtag("event", name, { ...params, send_to: id });
  };
})();
