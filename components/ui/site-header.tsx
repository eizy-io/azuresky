"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { AzureSiteContent } from "@/types/landing";
import styles from "./site-header.module.css";

type SiteHeaderProps = Pick<AzureSiteContent, "logo" | "brand" | "links">;

export function SiteHeader({ logo, brand, links }: SiteHeaderProps) {
  const pathname = usePathname();
  const [appearance, setAppearance] = useState({ pathname, onHero: true });
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setAppearance({ pathname, onHero: entry.boundingClientRect.bottom > 60 }),
      { rootMargin: "-60px 0px 0px" },
    );

    function watchTransitionPoint() {
      const transitionPoint = document.getElementById("header-transition-point");
      if (!transitionPoint) return;

      changes.disconnect();
      observer.observe(transitionPoint);
    }

    const changes = new MutationObserver(watchTransitionPoint);
    changes.observe(document.body, { childList: true, subtree: true });
    watchTransitionPoint();

    return () => {
      observer.disconnect();
      changes.disconnect();
    };
  }, [pathname]);

  function dismissMenu(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key !== "Escape" || !menu.current?.open) return;

    menu.current.open = false;
    menu.current.querySelector("summary")?.focus();
  }

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  const navigation = links.map(({ label, href }) => ({
    label,
    href: pathname === "/" && href.startsWith("/#") ? href.slice(1) : href,
    current: pathname === href ? "page" as const : undefined,
  }));

  return (
    <header className={styles.header} data-on-hero={appearance.pathname !== pathname || appearance.onHero}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/" aria-label={`${brand} home`} onClick={closeMenu}>
          <Image {...logo} alt="" sizes="25px" loading="eager" />
          <span className={styles.brandName}>{brand}</span>
        </Link>
        <nav aria-label="Main navigation" className={styles.desktopNav}>
          {navigation.map(({ label, href, current }) => (
            <Link key={href} href={href} aria-current={current}>{label}</Link>
          ))}
        </nav>
        <details ref={menu} className={styles.mobileMenu} onKeyDown={dismissMenu}>
          <summary className={styles.toggle} aria-label="Menu">
            <span className={styles.menuIcon} aria-hidden="true" />
          </summary>
          <nav aria-label="Main navigation" className={styles.mobileNav}>
            {navigation.map(({ label, href, current }) => (
              <Link key={href} href={href} aria-current={current} onClick={closeMenu}>{label}</Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
