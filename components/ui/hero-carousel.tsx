"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, TouchEvent } from "react";
import { ActionLink } from "@/components/ui/action";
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
  const [{ active, previous, direction }, setSelection] = useState({ active: 0, previous: -1, direction: 1 });
  const track = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (previous < 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const current = track.current?.querySelector('[data-active="true"]');
    const copy = current?.querySelector<HTMLElement>("[data-slide-copy]");
    const picture = current?.querySelector<HTMLElement>("[data-slide-picture]");
    if (!copy || !picture) return;

    const ease = [.16, 1, .3, 1] as const;
    const tweens: { cancel: () => void }[] = [];
    let disposed = false;

    void import("framer-motion/dom").then(({ animateMini }) => {
      if (disposed) return;
      tweens.push(
        animateMini(copy, {
          transform: ["translate3d(" + (direction * 14) + "px, 26px, 0)", "translate3d(0, 0, 0)"],
          opacity: [.27, 1],
        }, { duration: .74, ease, delay: .12 }),
        animateMini(picture, {
          clipPath: ["inset(7% 0 12% 0 round 4px)", "inset(0% 0 0% 0 round 4px)"],
          opacity: [.3, 1],
        }, { duration: .78, ease, delay: .1 }),
      );
    }).catch(() => undefined);

    return () => {
      disposed = true;
      tweens.forEach((tween) => tween.cancel());
    };
  }, [active, direction, previous]);

  function move(direction: number) {
    setSelection(({ active }) => ({
      active: (active + direction + slides.length) % slides.length,
      previous: active,
      direction,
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
      <div className={styles.track} ref={track} aria-live="polite">
        {slides.map(({ title, image, href }, index) => (
          <article
            className={styles.slide}
            key={title}
            aria-roledescription="slide"
            aria-label={(index + 1) + " of " + slides.length}
            data-active={index === active}
            inert={index !== active}
          >
            <div className={styles.copy} data-slide-copy>
              <h2>{title}</h2>
              <ActionLink href={href} aria-label={"Read more: " + title}>Read more</ActionLink>
            </div>
            <div className={styles.media}>
              <div className={styles.picture} data-slide-picture>
                {(index === active || index === previous) && (
                  <Image
                    {...image}
                    alt={image.alt}
                    sizes="(max-width: 479px) 86vw, (max-width: 991px) 43vw, 37vw"
                  />
                )}
                <ActionLink
                  className={styles.pictureLink}
                  href={href}
                  tone="light"
                  direction="up-right"
                  iconOnly
                  aria-label={"Explore: " + title}
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
