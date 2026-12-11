// Google Analytics 4, loaded only after the visitor accepts cookies.
// Set VITE_GA_ID (e.g. G-XXXXXXXXXX) in Netlify's environment variables to enable it.
// With no ID set, everything here is a no-op.
const GA_ID = import.meta.env.VITE_GA_ID;

export const CONSENT_COOKIE = "vb-prints-consent";

let loaded = false;

export function loadAnalytics() {
  if (!GA_ID || loaded) return;
  loaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  // Page views are sent manually on each route change (see trackPageView).
  window.gtag("config", GA_ID, { send_page_view: false });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

export function trackPageView() {
  if (!loaded) return;
  window.gtag("event", "page_view", {
    page_location: window.location.href,
    page_title: document.title,
  });
}
