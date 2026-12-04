import Image from "next/image";
import { ActionLink } from "@/components/ui/action";
import type { AboutContent } from "@/types/about";
import sharedStyles from "./interior-pages.module.css";
import styles from "./about-page.module.css";

export function AboutPage({ content }: { readonly content: AboutContent }) {
  const { title, introduction, image, approach } = content;

  return (
    <>
      <section className={sharedStyles.surface} aria-labelledby="about-page-title">
        <div className={`${sharedStyles.shell} ${styles.hero}`}>
          <div className={styles.heroCopy}>
            <h1 id="about-page-title" className={sharedStyles.title} data-motion-entry>{title}</h1>
            <p>{introduction}</p>
          </div>
          <figure className={styles.heroMedia}>
            <Image {...image} alt={image.alt} sizes="(min-width: 48rem) 42vw, 90vw" preload />
          </figure>
        </div>
        <span id="header-transition-point" className={sharedStyles.transitionPoint} aria-hidden="true" />
      </section>

      <section className={`${sharedStyles.shell} ${styles.approach}`} aria-labelledby="about-approach-title">
        <div className={styles.approachCopy}>
          <h2 id="about-approach-title" data-motion-text>{approach.title}</h2>
          <p>{approach.introduction}</p>
          <ActionLink href="/#services">Explore our services</ActionLink>
        </div>
        <ol className={styles.stages} data-motion-stagger>
          {approach.stages.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
