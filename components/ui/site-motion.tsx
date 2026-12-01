"use client";

import { useEffect } from "react";

export function SiteMotion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let ready = document.documentElement.dataset.azureReady === "true";
    let request = 0;
    let stop: (() => void) | undefined;

    async function syncMotion() {
      const current = ++request;
      stop?.();
      stop = undefined;

      if (!ready || preference.matches) return;

      try {
        const { startSiteMotion } = await import("./site-motion-effects");
        if (current === request) stop = startSiteMotion();
      } catch (error) {
        console.warn("Azure Sky motion could not be initialized.", error);
      }
    }

    const handleReady = () => {
      ready = true;
      void syncMotion();
    };

    if (ready) void syncMotion();
    else window.addEventListener("azure:ready", handleReady, { once: true });
    preference.addEventListener("change", syncMotion);

    return () => {
      request++;
      window.removeEventListener("azure:ready", handleReady);
      preference.removeEventListener("change", syncMotion);
      stop?.();
    };
  }, []);

  return null;
}
