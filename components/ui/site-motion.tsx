"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

export function WheelScroll() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | undefined;

    function syncWheel() {
      if (preference.matches) {
        lenis?.destroy();
        lenis = undefined;
        return;
      }

      lenis ??= new Lenis({
        autoRaf: true,
        lerp: 0.10,
        wheelMultiplier: 0.8,
        syncTouch: false,
        stopInertiaOnNavigate: true,
      });
    }

    function cancelWheelGlide() {
      if (lenis?.isScrolling !== "smooth") return;
      lenis.stop();
      lenis.start();
    }

    function cancelWheelForFragment(event: MouseEvent) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (event.target instanceof Element && event.target.closest('a[href^="#"]')) {
        cancelWheelGlide();
      }
    }

    function cancelWheelForDialog(event: ToggleEvent) {
      if (event.newState === "open" && event.target instanceof HTMLDialogElement) {
        cancelWheelGlide();
      }
    }

    syncWheel();
    document.addEventListener("click", cancelWheelForFragment, true);
    document.addEventListener("beforetoggle", cancelWheelForDialog, true);
    preference.addEventListener("change", syncWheel);

    return () => {
      document.removeEventListener("click", cancelWheelForFragment, true);
      document.removeEventListener("beforetoggle", cancelWheelForDialog, true);
      preference.removeEventListener("change", syncWheel);
      lenis?.destroy();
    };
  }, []);

  return null;
}

export function SiteMotion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const interaction = new AbortController();
    let ready = document.documentElement.dataset.azureReady === "true";
    let hasIntent = window.scrollY > 0 || Boolean(window.location.hash);
    let stop: (() => void) | undefined;
    let request = 0;

    async function syncMotion() {
      const current = ++request;
      stop?.();
      stop = undefined;

      if (!ready || !hasIntent || preference.matches) return;

      try {
        const { startScrollEffects } = await import("./site-motion-effects");
        if (current === request) stop = startScrollEffects();
      } catch (error) {
        console.warn("Azure Sky scroll effects could not be initialized.", error);
      }
    }

    function handleReady() {
      ready = true;
      void syncMotion();
    }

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

    if (!ready) window.addEventListener("azure:ready", handleReady, { once: true });
    preference.addEventListener("change", syncMotion);
    void syncMotion();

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
