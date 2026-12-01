"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { LandingContent } from "@/types/landing";
import styles from "./site-header.module.css";

export function SiteHeader({ content }: { content: LandingContent["navigation"] }) {
  const [onHero, setOnHero] = useState(true);
  const menu = useRef<HTMLDetailsElement>(null);
  const scrollProgress = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const transitionPoint = document.getElementById("header-transition-point");
    if (!transitionPoint) return;

    const observer = new IntersectionObserver(
      ([entry]) => setOnHero(entry.boundingClientRect.bottom > 60),
      { rootMargin: "-60px 0px 0px" },
    );
    observer.observe(transitionPoint);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const track = scrollProgress.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!track) return;

    let disposed = false;
    let unsubscribe: (() => void) | undefined;

    const start = () => {
      if (reducedMotion.matches) return;
      void import("framer-motion/dom").then(({ scroll }) => {
        if (disposed) return;
        unsubscribe = scroll((progress) => {
          track.style.transform = "scaleX(" + progress + ")";
        });
      }).catch(() => undefined);
    };

    if (window.scrollY > 0) start();
    else window.addEventListener("scroll", start, { once: true, passive: true });

    return () => {
      disposed = true;
      window.removeEventListener("scroll", start);
      unsubscribe?.();
    };
  }, []);

  function dismissMenu(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key !== "Escape" || !menu.current?.open) return;

    menu.current.open = false;
    menu.current.querySelector("summary")?.focus();
  }

  return (
    <header className={styles.header} data-on-hero={onHero}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#home" aria-label={content.brand + " home"}>
          <Image {...content.logo} alt="" sizes="25px" loading="eager" />
          <span className={styles.brandName}>{content.brand}</span>
        </a>
        <nav aria-label="Main navigation" className={styles.desktopNav}>
          {content.links.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <details ref={menu} className={styles.mobileMenu} onKeyDown={dismissMenu}>
          <summary className={styles.toggle} aria-label="Menu">
            <span className={styles.menuIcon} aria-hidden="true" />
          </summary>
          <nav aria-label="Main navigation" className={styles.mobileNav}>
            {content.links.map(({ label, href }) => (
              <a key={href} href={href} onClick={() => { if (menu.current) menu.current.open = false; }}>
                {label}
              </a>
            ))}
          </nav>
        </details>
      </div>
      <span aria-hidden="true" className={styles.scrollProgress} ref={scrollProgress} />
    </header>
  );
}
