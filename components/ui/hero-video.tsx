"use client";

import { useEffect, useRef, useState } from "react";
import type { HeroVideoSources } from "@/types/landing";
import styles from "./hero-video.module.css";

type Playback = "pending" | "playing" | "paused" | "blocked";

interface HeroVideoProps {
  className: string;
  mobileMedia: string;
  sources: HeroVideoSources;
}

async function playVideo(video: HTMLVideoElement, onBlocked: () => void) {
  video.muted = true;

  try {
    await video.play();
  } catch (error: unknown) {
    if (error instanceof DOMException && error.name === "NotAllowedError") onBlocked();
  }
}

export function HeroVideo({ className, mobileMedia, sources }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByVisitor = useRef(false);
  const [playback, setPlayback] = useState<Playback>("pending");
  const { desktop, mobile } = sources;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const device = window.matchMedia(mobileMedia);
    const preferences = window.matchMedia("(prefers-reduced-motion: reduce), (prefers-reduced-data: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const listeners = new AbortController();
    const { signal } = listeners;
    let visible = false;
    let ready = document.documentElement.dataset.azureReady === "true";

    function syncPlayback() {
      if (!video) return;

      if (!ready || !visible || document.hidden || preferences.matches || connection?.saveData || pausedByVisitor.current) {
        video.pause();
        return;
      }

      const source = device.matches ? mobile : desktop;
      const sourceChanged = video.getAttribute("src") !== source;

      if (sourceChanged) {
        video.removeAttribute("data-frame");
        video.src = source;
      }

      if (sourceChanged || (video.paused && !video.error)) {
        void playVideo(video, () => {
          if (!signal.aborted) setPlayback("blocked");
        });
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.08;
      syncPlayback();
    }, { threshold: 0.08 });

    function prepareVideo() {
      ready = true;
      syncPlayback();
    }

    if (!ready) window.addEventListener("azure:ready", prepareVideo, { once: true, signal });
    document.addEventListener("visibilitychange", syncPlayback, { signal });
    preferences.addEventListener("change", syncPlayback, { signal });
    device.addEventListener("change", syncPlayback, { signal });
    observer.observe(video);

    return () => {
      observer.disconnect();
      listeners.abort();
      video.pause();
    };
  }, [desktop, mobile, mobileMedia]);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    pausedByVisitor.current = !video.paused;

    if (pausedByVisitor.current) video.pause();
    else void playVideo(video, () => setPlayback("blocked"));
  }

  const playing = playback === "playing";

  return (
    <>
      <video
        ref={videoRef}
        className={`${className} ${styles.video}`}
        aria-hidden="true"
        muted
        loop
        playsInline
        preload="none"
        onPlaying={({ currentTarget }) => {
          currentTarget.dataset.frame = "true";
          setPlayback("playing");
        }}
        onPause={() => setPlayback((previous) => previous === "playing" ? "paused" : previous)}
        onError={({ currentTarget }) => {
          currentTarget.removeAttribute("data-frame");
          setPlayback("pending");
        }}
      />
      {playback !== "pending" && (
        <button
          className={styles.control}
          type="button"
          aria-label={playing ? "Pause background video" : "Play background video"}
          onClick={togglePlayback}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
            {playing ? <path d="M8 5h3v14H8zm5 0h3v14h-3z" /> : <path d="M8 5v14l11-7z" />}
          </svg>
        </button>
      )}
    </>
  );
}
