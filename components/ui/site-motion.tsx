"use client";

import { useEffect } from "react";

export function SiteMotion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let ready = document.documentElement.dataset.azureReady === "true";
    let hasIntent = window.scrollY > 0 || Boolean(window.location.hash);
    const interaction = new AbortController();
    let request = 0;
    let stop: (() => void) | undefined;

    async function syncMotion() {
      const current = ++request;
      stop?.();
      stop = undefined;

      if (!ready || !hasIntent || preference.matches) return;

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

    function handleIntent() {
      hasIntent = true;
      interaction.abort();
      void syncMotion();
    }

    if (!hasIntent) {
      const options = { passive: true, signal: interaction.signal };
      window.addEventListener("wheel", handleIntent, options);
      window.addEventListener("scroll", handleIntent, options);
      window.addEventListener("pointerdown", handleIntent, options);
      window.addEventListener("keydown", handleIntent, options);
    }

    if (ready) void syncMotion();
    else window.addEventListener("azure:ready", handleReady, { once: true });
    preference.addEventListener("change", syncMotion);

    return () => {
      request++;
      interaction.abort();
      window.removeEventListener("azure:ready", handleReady);
      preference.removeEventListener("change", syncMotion);
      stop?.();
    };
  }, []);

  return null;
}
