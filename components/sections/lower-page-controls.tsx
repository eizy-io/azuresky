"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import type { LowerPageContent } from "@/types/lower-page";
import styles from "./lower-page.module.css";

const reducedMotion = "(prefers-reduced-motion: reduce)";

export function ConstructionVideo({ webm, mp4, children }: Omit<LowerPageContent["video"], "poster"> & { readonly children: ReactNode }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playPreference = useRef<boolean | null>(null);
  const [isPlaying, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.dataset.enhanced = "";
    const motion = window.matchMedia(reducedMotion);
    let isVisible = false;

    function syncPlayback() {
      if (isVisible && (playPreference.current ?? !motion.matches)) {
        void video?.play().catch(() => setPlaying(false));
      } else {
        video?.pause();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.intersectionRatio >= 0.35;
      syncPlayback();
    }, { threshold: 0.35 });
    observer.observe(video);
    motion.addEventListener("change", syncPlayback);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncPlayback);
      delete video.dataset.enhanced;
      video.pause();
    };
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    playPreference.current = video.paused;
    if (video.paused) {
      void video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  }

  return (
    <div className={styles.breaker}>
      {children}
      <video
        ref={videoRef}
        preload="none"
        loop
        muted
        playsInline
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPlaying={(event) => { event.currentTarget.dataset.firstFrame = ""; }}
        onPause={() => setPlaying(false)}
      >
        <source src={webm} type="video/webm" />
        <source src={mp4} type="video/mp4" />
      </video>
      <button
        type="button"
        className={`${styles.motionButton} ${styles.videoButton}`}
        aria-label={isPlaying ? "Pause construction video" : "Play construction video"}
        onClick={togglePlayback}
      >
        <span className={isPlaying ? styles.pauseIcon : styles.playIcon} aria-hidden="true" />
      </button>
    </div>
  );
}

function moveCarousel(track: HTMLOListElement, direction: -1 | 1) {
  const cards = Array.from(track.querySelectorAll<HTMLLIElement>(":scope > li"));
  if (cards.length < 2) return;

  const firstOffset = cards[0].offsetLeft;
  const offsets = cards.map((card) => card.offsetLeft - firstOffset);
  const current = offsets.reduce((nearest, offset, index) => (
    Math.abs(offset - track.scrollLeft) < Math.abs(offsets[nearest] - track.scrollLeft) ? index : nearest
  ), 0);
  const next = (current + direction + cards.length) % cards.length;
  const behavior = window.matchMedia(reducedMotion).matches ? "instant" : "smooth";
  track.scrollTo({ left: offsets[next], behavior });
}

export function PartnerCarousel({ children }: { readonly children: ReactNode }) {
  const trackRef = useRef<HTMLOListElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const interaction = useRef({ hovered: false, focused: false });
  const [allowRotation, setAllowRotation] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const listId = useId();

  useEffect(() => {
    const preference = window.matchMedia(reducedMotion);
    const syncPreference = () => setPrefersReducedMotion(preference.matches);
    syncPreference();
    preference.addEventListener("change", syncPreference);
    return () => preference.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    const carousel = carouselRef.current;
    const track = trackRef.current;
    if (!carousel || !track || !allowRotation || prefersReducedMotion) return;

    let frame: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(frame);
      if (entry.intersectionRatio >= 0.35) {
        frame = window.setInterval(() => {
          if (!interaction.current.hovered && !interaction.current.focused && !document.hidden) {
            moveCarousel(track, 1);
          }
        }, 4000);
      }
    }, { threshold: 0.35 });
    observer.observe(carousel);

    return () => {
      observer.disconnect();
      window.clearInterval(frame);
    };
  }, [allowRotation, prefersReducedMotion]);

  function navigate(direction: -1 | 1) {
    if (trackRef.current) moveCarousel(trackRef.current, direction);
  }

  return (
    <div
      ref={carouselRef}
      className={styles.carousel}
      onPointerEnter={(event) => { interaction.current.hovered = event.pointerType === "mouse"; }}
      onPointerLeave={() => { interaction.current.hovered = false; }}
      onFocus={() => { interaction.current.focused = true; }}
      onBlur={(event) => { interaction.current.focused = event.currentTarget.contains(event.relatedTarget); }}
    >
      <ol id={listId} ref={trackRef} className={styles.partnerTrack} aria-label="Partners">
        {children}
      </ol>
      <div className={styles.carouselControls}>
        <button type="button" aria-controls={listId} aria-label="Previous partner" onClick={() => navigate(-1)}>
          <span className={`${styles.arrowIcon} ${styles.previousArrow}`} aria-hidden="true" />
        </button>
        <button type="button" aria-controls={listId} aria-label="Next partner" onClick={() => navigate(1)}>
          <span className={styles.arrowIcon} aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-controls={listId}
          aria-label={allowRotation ? "Pause partner rotation" : "Resume partner rotation"}
          className={`${styles.motionButton} ${styles.carouselMotionButton}`}
          onClick={() => setAllowRotation((allowed) => !allowed)}
        >
          <span className={allowRotation ? styles.pauseIcon : styles.playIcon} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
