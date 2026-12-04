import Image, { getImageProps } from "next/image";
import { ActionLink } from "@/components/ui/action";
import { HeroCarousel } from "@/components/ui/hero-carousel";
import { HeroVideo } from "@/components/ui/hero-video";
import type { LandingContent } from "@/types/landing";
import styles from "./landing-hero.module.css";

const mobileMedia = "(max-width: 479px), (max-width: 900px) and (orientation: portrait)";

export function LandingHero({ content }: { content: LandingContent["hero"] }) {
  const { props: mobile } = getImageProps({ ...content.mobileBackground, sizes: "100vw" });

  return (
    <section id="home" className={styles.hero} aria-labelledby="landing-title">
      <picture className={styles.picture}>
        <source
          media={mobileMedia}
          srcSet={mobile.srcSet}
          sizes={mobile.sizes}
        />
        <Image
          {...content.background}
          alt={content.background.alt}
          className={styles.background}
          sizes="100vw"
          fetchPriority="high"
          loading="eager"
        />
      </picture>
      <HeroVideo className={`${styles.video} ${styles.background}`} mobileMedia={mobileMedia} sources={content.video} />
      <span id="header-transition-point" aria-hidden="true" className={styles.headerTransitionPoint} />
      <div className={styles.content}>
        <div className={styles.titleArea}>
          <h1 id="landing-title" className={styles.title}>
            {content.headline.map((line) => (
              <span className={styles.titleLine} key={line}>
                <span>{line} </span>
              </span>
            ))}
          </h1>
          <p className={styles.tagline}>{content.tagline}</p>
          <div className={styles.actions}>
            <ActionLink href="#contact" tone="sand">Contact us</ActionLink>
            <ActionLink href="#services" tone="light">Explore our services</ActionLink>
          </div>
        </div>
        <HeroCarousel slides={content.slides} />
      </div>
    </section>
  );
}
