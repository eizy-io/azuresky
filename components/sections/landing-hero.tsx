import Image from "next/image";
import { HeroCarousel } from "@/components/ui/hero-carousel";
import type { LandingContent } from "@/types/landing";
import styles from "./landing-hero.module.css";

export function LandingHero({ content }: { content: LandingContent["hero"] }) {
  return (
    <section id="home" className={styles.hero} aria-labelledby="landing-title">
      <Image
        {...content.background}
        alt={content.background.alt}
        className={styles.background}
        sizes="(max-width: 479px) 100vw, (orientation: landscape) 100vw, 130vw"
        preload
      />
      <span id="header-transition-point" aria-hidden="true" className={styles.headerTransitionPoint} />
      <div className={styles.content}>
        <div className={styles.titleArea}>
          <h1 id="landing-title" className={styles.title}>
            {content.headline.map((line) => (
              <span className={styles.titleLine} key={line}>{line}</span>
            ))}
          </h1>
        </div>
        <HeroCarousel slides={content.slides} />
      </div>
    </section>
  );
}
