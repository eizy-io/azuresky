import Image from "next/image";
import type { AzureServicesContent } from "@/types/azure-services";
import styles from "./azure-services.module.css";

export function AzureServices({ content }: { readonly content: AzureServicesContent }) {
  return (
    <>
      <section className={styles.expertise} id="expertise" aria-labelledby="expertise-title">
        <div className={styles.expertiseCopy}>
          <h2 className={styles.title} id="expertise-title">Our Expertise</h2>
          <ul className={styles.expertiseLinks}>
            {content.expertise.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>
                  {label}
                  <span className={styles.arrow} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Image
          {...content.image}
          alt={content.image.alt}
          className={styles.expertiseImage}
          sizes="(max-width: 767px) 90vw, 45vw"
        />
      </section>

      <section className={styles.directory} id="services" aria-labelledby="services-title">
        <h2 className={styles.title} id="services-title">Our Services</h2>
        <div className={styles.entries}>
          {content.services.map(({ id, index, title, scope, note }) => (
            <details className={styles.service} key={id}>
              <summary className={styles.summary}>
                <span className={styles.index} aria-hidden="true">{index}</span>
                <span>{title}</span>
                <span className={styles.icon} aria-hidden="true" />
              </summary>
              <div className={styles.scope} id={id}>
                <ul>
                  {scope.map((item) => <li key={item}>{item}</li>)}
                </ul>
                {note && <p className={styles.note}>{note}</p>}
              </div>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
