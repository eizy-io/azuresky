import Image from "next/image";
import type { LandingContent } from "@/types/landing";
import styles from "./company-section.module.css";

export function CompanySection({ content }: { content: LandingContent["company"] }) {
  return (
    <section id="about" className={styles.section} aria-labelledby="company-title">
      <div className={styles.grid}>
        <div className={styles.copy}>
          <h2 id="company-title" className={styles.title} data-motion-reveal>{content.heading}</h2>
          <p className={styles.intro}>{content.subheading}</p>
          <p className={styles.overview}>{content.overview}</p>
          <div className={styles.details} data-motion-stagger>
            {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p><strong>Our mission:</strong> {content.mission}</p>
          </div>
          <p className={styles.bridge}>{content.bridge}</p>
          <a className={styles.action} href="#services">Explore our services</a>
        </div>
        <div className={styles.photo}>
          <div className={styles.photoFrame} data-motion-parallax>
            <Image {...content.image} alt={content.image.alt} sizes="(max-width: 767px) 90vw, 45vw" />
          </div>
        </div>
      </div>
      <div className={styles.gallery}>
        {content.gallery.map((image, index) => (
          <figure className={styles.galleryFrame} key={image.src} data-motion-gallery-reveal={index === 0 ? "down" : "up"}>
            <Image {...image} alt={image.alt} sizes="(max-width: 767px) 77vw, 40vw" />
          </figure>
        ))}
      </div>
    </section>
  );
}
