"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { KeyboardEvent, TouchEvent } from "react";
import type { HeroSlide } from "@/types/landing";
import styles from "./hero-carousel.module.css";

function Arrow({ reverse = false }: { reverse?: boolean }) {
  return (
    <svg data-reverse={reverse} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M1 39 39 1M14 1h25v25" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function HeroCarousel({ slides }: { slides: readonly HeroSlide[] }) {
  const [{ active, previous }, setSelection] = useState({ active: 0, previous: -1 });
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  function move(direction: number) {
    setSelection(({ active }) => ({
      active: (active + direction + slides.length) % slides.length,
      previous: active,
    }));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (slides.length < 2) return;

    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
    }
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    if (event.touches.length !== 1) {
      touchStart.current = null;
      return;
    }

    const { clientX, clientY } = event.touches[0];
    touchStart.current = { x: clientX, y: clientY };
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;

    const { clientX, clientY } = event.changedTouches[0];
    const dx = clientX - start.x;
    const dy = clientY - start.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      move(dx < 0 ? 1 : -1);
    }
  }

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured services and project approach"
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {slides.length > 1 && (
        <div className={styles.controls}>
          <button className={styles.previous} type="button" aria-label="Previous slide" onClick={() => move(-1)}>
            <Arrow reverse />
          </button>
          <button className={styles.next} type="button" aria-label="Next slide" onClick={() => move(1)}>
            <Arrow />
          </button>
        </div>
      )}
      <div className={styles.track} aria-live="polite">
        {slides.map(({ title, image, href }, index) => (
          <article
            className={styles.slide}
            key={title}
            aria-roledescription="slide"
            aria-label={(index + 1) + " of " + slides.length}
            data-active={index === active}
            inert={index !== active}
          >
            <div className={styles.copy}>
              <h2>{title}</h2>
              <a className={styles.readMore} href={href} aria-label={"Read more: " + title}>
                <span>Read more</span>
              </a>
            </div>
            <div className={styles.media}>
              <div className={styles.picture}>
                {(index === active || index === previous) && (
                  <Image
                    {...image}
                    alt={image.alt}
                    sizes="(max-width: 479px) 86vw, (max-width: 991px) 43vw, 37vw"
                  />
                )}
                <a className={styles.pictureLink} href={href} aria-label={"Explore: " + title}>
                  <Arrow />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
