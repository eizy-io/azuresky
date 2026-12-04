import Image from "next/image";
import { ActionLink } from "@/components/ui/action";
import type { LandingContent } from "@/types/landing";
import styles from "./company-section.module.css";

export function CompanySection({ content }: { content: LandingContent["company"] }) {
  return (
    <section className={styles.section} aria-labelledby="company-title">
      <div className={styles.grid}>
        <div className={styles.copy}>
          <h2 id="company-title" className={styles.title} data-motion-text>{content.heading}</h2>
          <p className={styles.intro}>{content.subheading}</p>
          <p className={styles.overview}>{content.overview}</p>
          <ActionLink className={styles.action} href="/about">About Azure Sky Developers</ActionLink>
        </div>
        <div className={styles.photo}>
          <div className={styles.photoFrame} data-motion-parallax>
            <Image {...content.image} alt={content.image.alt} sizes="(max-width: 767px) 90vw, 45vw" />
          </div>
        </div>
      </div>
    </section>
  );
}
