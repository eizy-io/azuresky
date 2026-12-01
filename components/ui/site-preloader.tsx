"use client";

import { useEffect, useState } from "react";
import { PreloaderArtwork } from "./preloader-artwork";
import styles from "./site-preloader.module.css";

export function SitePreloader() {
  const [phase, setPhase] = useState<"loading" | "revealing" | "complete">("loading");

  useEffect(() => {
    const heroImage = document.querySelector<HTMLImageElement>("#home img");
    const listeners = new AbortController();
    const options = { once: true, signal: listeners.signal };
    const reveal = () => {
      listeners.abort();
      window.clearTimeout(deadline);
      setPhase("revealing");
    };
    const deadline = window.setTimeout(reveal, 950);
    let frame: number | undefined;

    if (heroImage?.complete || (!heroImage && document.readyState === "complete")) {
      frame = window.requestAnimationFrame(reveal);
    } else if (heroImage) {
      heroImage.addEventListener("load", reveal, options);
      heroImage.addEventListener("error", reveal, options);
    } else {
      window.addEventListener("load", reveal, options);
    }

    return () => {
      listeners.abort();
      window.clearTimeout(deadline);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, []);

  if (phase === "complete") return null;

  return (
    <div
      aria-hidden="true"
      className={styles.entry}
      data-phase={phase}
      onTransitionEnd={(event) => {
        if (event.target === event.currentTarget && event.propertyName === "transform") {
          setPhase("complete");
        }
      }}
    >
      <PreloaderArtwork />
    </div>
  );
}
