"use client";

import { useEffect, useState } from "react";
import { PreloaderArtwork } from "./preloader-artwork";
import styles from "./site-preloader.module.css";

const introDuration = 440;
const maximumWait = 1_050;
const revealDuration = 680;

export function SitePreloader() {
  const [phase, setPhase] = useState<"loading" | "revealing" | "complete">("loading");

  useEffect(() => {
    if (phase !== "complete") return;

    const { dataset } = document.documentElement;
    if (dataset.azureLoaderCompletedAt !== undefined) return;

    dataset.azureLoaderCompletedAt = String(performance.now());
    window.dispatchEvent(new Event("azure:loader-complete"));
  }, [phase]);

  useEffect(() => {
    const startTime = performance.now();
    const listeners = new AbortController();
    const { signal } = listeners;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let started = false;
    let introTimer: number | undefined;
    let completionTimer: number | undefined;

    function finish() {
      listeners.abort();
      window.clearTimeout(completionTimer);
      setPhase("complete");
    }

    function reveal(skipMotion = false) {
      if (started) {
        if (skipMotion) finish();
        return;
      }

      started = true;
      observer.disconnect();
      window.clearTimeout(deadline);
      window.clearTimeout(introTimer);

      document.documentElement.dataset.azureReady = "true";
      window.dispatchEvent(new CustomEvent("azure:ready"));
      if (skipMotion) {
        finish();
        return;
      }

      setPhase("revealing");
      completionTimer = window.setTimeout(finish, revealDuration);
    }

    function scheduleReveal() {
      if (started || introTimer !== undefined) return;
      const timeLeft = Math.max(0, introDuration - (performance.now() - startTime));
      introTimer = window.setTimeout(() => reveal(motionPreference.matches), timeLeft);
    }

    function watchHeroImage() {
      const hero = document.querySelector<HTMLImageElement>("#home img");
      if (!hero) return;

      observer.disconnect();
      if (hero.complete) {
        scheduleReveal();
        return;
      }

      hero.addEventListener("load", scheduleReveal, { once: true, signal });
      hero.addEventListener("error", scheduleReveal, { once: true, signal });
    }

    const observer = new MutationObserver(watchHeroImage);
    const deadline = window.setTimeout(() => reveal(motionPreference.matches), maximumWait);
    const skip = () => reveal(true);
    const initialSkip = motionPreference.matches ? window.setTimeout(skip, 0) : undefined;

    if (!motionPreference.matches) {
      observer.observe(document.body, { childList: true, subtree: true });
      watchHeroImage();
      if (document.readyState === "complete") scheduleReveal();
      else window.addEventListener("load", scheduleReveal, { once: true, signal });
    }

    motionPreference.addEventListener("change", () => {
      if (motionPreference.matches) skip();
    }, { signal });

    window.addEventListener("pointerdown", skip, { once: true, passive: true, signal });
    window.addEventListener("focusin", ({ target }) => {
      if (target instanceof Element && target.matches(":focus-visible")) skip();
    }, { signal });

    return () => {
      listeners.abort();
      observer.disconnect();
      window.clearTimeout(deadline);
      window.clearTimeout(introTimer);
      window.clearTimeout(completionTimer);
      window.clearTimeout(initialSkip);
    };
  }, []);

  if (phase === "complete") return null;

  return (
    <div aria-hidden="true" className={styles.entry} data-phase={phase}>
      <div className={styles.panels}>
        <span />
        <span />
        <span />
      </div>
      <PreloaderArtwork />
    </div>
  );
}
