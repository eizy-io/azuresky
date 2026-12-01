import Image from "next/image";
import type { AzureLifecycleContent } from "@/types/azure-lifecycle";
import styles from "./azure-lifecycle.module.css";

export function AzureLifecycle({ content }: { readonly content: AzureLifecycleContent }) {
  const { contact, title, introduction, stages, conclusion } = content;

  return (
    <>
      <section id="process" className={styles.process} aria-labelledby="process-title">
        <div className={styles.processIntro}>
          <h2 id="process-title" className={styles.sectionTitle}>{title}</h2>
          <p>{introduction}</p>
        </div>
        <ol className={styles.stageGrid} role="list">
          {stages.map((stage, index) => (
            <li className={styles.stage} key={stage.title}>
              <div className={styles.stageFigure}>
                <h3 className={styles.stageTitle}>{stage.title}</h3>
                <span className={styles.stageNumber} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <p className={styles.stageDescription}>{stage.description}</p>
            </li>
          ))}
        </ol>
        <p className={styles.conclusion}>{conclusion}</p>
      </section>

      <section id="contact" className={styles.contact} aria-labelledby="contact-title">
        <div className={styles.contactCopy}>
          <h2 id="contact-title" className={styles.contactTitle}>{contact.title}</h2>
          <p>{contact.description}</p>
          <a className={styles.contactLink} href="#services">
            Explore our services
            <span className={styles.arrow} aria-hidden="true" />
          </a>
        </div>
        <Image
          className={styles.contactImage}
          src={contact.image.src}
          alt={contact.image.alt}
          width={contact.image.width}
          height={contact.image.height}
          sizes="(max-width: 767px) 90vw, 43vw"
        />
      </section>
    </>
  );
}
