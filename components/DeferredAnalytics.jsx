"use client";

import { useEffect } from "react";

export default function DeferredAnalytics({ gaId }) {
  useEffect(() => {
    if (typeof window === "undefined" || !gaId) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag =
      window.gtag ||
      function gtag() {
        window.dataLayer.push(arguments);
      };

    let loaded = false;
    let timerId = null;
    const events = ["pointerdown", "keydown", "scroll", "touchstart"];

    const loadScripts = () => {
      if (loaded) return;
      loaded = true;
      if (timerId !== null) clearTimeout(timerId);
      events.forEach((ev) => window.removeEventListener(ev, loadScripts));

      if (
        !document.querySelector(`script[src*="googletagmanager.com/gtag/js"]`)
      ) {
        const gtagScript = document.createElement("script");
        gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
        gtagScript.async = true;
        document.body.appendChild(gtagScript);
        window.gtag("js", new Date());
        window.gtag("config", gaId);
      }
    };

    events.forEach((ev) =>
      window.addEventListener(ev, loadScripts, { once: true, passive: true }),
    );
    timerId = window.setTimeout(loadScripts, 4000);

    return () => {
      if (timerId !== null) clearTimeout(timerId);
      events.forEach((ev) => window.removeEventListener(ev, loadScripts));
    };
  }, [gaId]);

  return null;
}
