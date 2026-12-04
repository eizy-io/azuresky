"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import styles from "./process-slider.module.css";

type SliderMove = "previous" | "next" | "first" | "last";

const keyboardMoves = new Map<string, SliderMove>([
  ["ArrowLeft", "previous"],
  ["ArrowRight", "next"],
  ["Home", "first"],
  ["End", "last"],
]);

interface ArrowProps {
  readonly direction: "left" | "right";
}

function Arrow({ direction }: ArrowProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d={direction === "left" ? "M20 12H4m0 0 6 6m-6-6 6-6" : "M4 12h16m0 0-6-6m6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProcessSlider({ children }: Readonly<{ children: ReactNode }>) {
  const track = useRef<HTMLOListElement>(null);
  const requestedLeft = useRef<number | null>(null);
  const trackId = useId();
  const [edges, setEdges] = useState({ start: true, end: false });

  function syncEdges(viewport: HTMLOListElement) {
    const { scrollLeft, scrollWidth, clientWidth } = viewport;
    const start = scrollLeft <= 1;
    const end = scrollLeft >= scrollWidth - clientWidth - 1;

    if (requestedLeft.current !== null && Math.abs(requestedLeft.current - scrollLeft) < 1) {
      requestedLeft.current = null;
    }

    setEdges((current) => current.start === start && current.end === end ? current : { start, end });
  }

  useEffect(() => {
    const viewport = track.current;
    if (!viewport) return;

    const observer = new ResizeObserver(() => {
      requestedLeft.current = null;
      syncEdges(viewport);
    });
    observer.observe(viewport);

    return () => observer.disconnect();
  }, []);

  function move(direction: SliderMove) {
    const viewport = track.current;
    const stageWidth = viewport?.firstElementChild?.getBoundingClientRect().width;
    if (!viewport || !stageWidth) return;

    const limit = viewport.scrollWidth - viewport.clientWidth;
    const from = requestedLeft.current ?? viewport.scrollLeft;
    const currentStage = Math.round(from / stageWidth);
    const step = direction === "next" ? 1 : -1;
    const adjacent = Math.min(limit, Math.max(0, (currentStage + step) * stageWidth));
    const left = direction === "first" ? 0 : direction === "last" ? limit : adjacent;
    if (Math.abs(left - from) < 1) return;

    requestedLeft.current = left;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    viewport.scrollTo({ left, behavior: reducedMotion ? "instant" : "smooth" });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLOListElement>) {
    const direction = keyboardMoves.get(event.key);
    if (!direction || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    event.preventDefault();
    move(direction);
  }

  function releaseRequestedPosition() {
    requestedLeft.current = null;
  }

  return (
    <div>
      <div className={styles.controls}>
        <button
          type="button"
          aria-label="Previous project stage"
          aria-controls={trackId}
          aria-disabled={edges.start}
          onClick={() => { if (!edges.start) move("previous"); }}
        >
          <Arrow direction="left" />
        </button>
        <button
          type="button"
          aria-label="Next project stage"
          aria-controls={trackId}
          aria-disabled={edges.end}
          onClick={() => { if (!edges.end) move("next"); }}
        >
          <Arrow direction="right" />
        </button>
      </div>
      <ol
        ref={track}
        id={trackId}
        role="list"
        aria-label="Project stages"
        className={styles.track}
        tabIndex={0}
        data-lenis-prevent-horizontal
        onScroll={(event) => syncEdges(event.currentTarget)}
        onKeyDown={handleKeyDown}
        onPointerDown={releaseRequestedPosition}
        onWheel={releaseRequestedPosition}
      >
        {children}
      </ol>
    </div>
  );
}
