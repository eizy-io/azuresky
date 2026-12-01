import Image from "next/image";
import type { AzurePortfolioContent } from "@/types/azure-portfolio";
import styles from "./azure-portfolio.module.css";

export function AzurePortfolio({ content }: { readonly content: AzurePortfolioContent }) {
  return (
    <section id="selected-design-work" className={styles.section} aria-labelledby="portfolio-title">
      <div className={styles.shell}>
        <header className={styles.header} data-motion-reveal>
          <h2 id="portfolio-title" className={styles.title}>{content.title}</h2>
          <p className={styles.attribution}>{content.attribution}</p>
        </header>
        <ul className={styles.projects} role="list" data-motion-stagger>
          {content.projects.map(({ name, location, image }) => (
            <li key={image.src}>
              <figure>
                <Image
                  className={styles.image}
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 100rem) 28rem, (min-width: 48rem) 29vw, 90vw"
                  loading="lazy"
                />
                <figcaption className={styles.caption}>
                  <h3>{name}</h3>
                  <p>{location}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
