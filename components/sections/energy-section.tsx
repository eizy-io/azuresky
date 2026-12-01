import Image from "next/image";
import type { LandingContent } from "@/types/landing";
import styles from "./energy-section.module.css";

export function EnergySection({ content }: { content: LandingContent["energy"] }) {
  return (
    <>
      <section id="about" className={styles.problem} aria-labelledby="energy-title">
        <div className={styles.grid}>
          <div className={styles.copy}>
            <h2 id="energy-title" className={styles.title}>
              {content.lead}{" "}{content.heading}
            </h2>
            <p className={styles.note}>{content.note}</p>
            <div className={styles.details}>
              {content.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
            <a className={styles.action} href="#efficiency">Learn More</a>
          </div>
          <div className={styles.photo}>
            <Image {...content.image} alt={content.image.alt} sizes="(max-width: 767px) 90vw, 45vw" />
          </div>
        </div>
      </section>
      <div className={styles.gallery}>
        {content.gallery.map((image) => (
          <Image {...image} alt={image.alt} key={image.src} sizes="40vw" />
        ))}
      </div>
    </>
  );
}
