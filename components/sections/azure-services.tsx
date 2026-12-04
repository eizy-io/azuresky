import { ServicePreviews } from "@/components/ui/service-previews";
import type { AzureServicesContent } from "@/types/azure-services";
import styles from "./azure-services.module.css";

export function AzureServices({ content }: { readonly content: AzureServicesContent }) {
  return (
    <section className={styles.directory} id="services" aria-labelledby="services-title">
      <ServicePreviews
        intro={(
          <div className={styles.intro}>
            <h2 className={styles.title} id="services-title" data-motion-text>{content.title}</h2>
            <p>{content.introduction}</p>
          </div>
        )}
        defaultImage={content.image}
        services={content.services.map(({ id, image }) => ({ id, image }))}
      >
        {content.services.map(({ id, title, scope, note }) => (
          <details className={styles.service} id={id} key={id}>
            <summary className={styles.summary} data-service-preview={id}>
              <span>{title}</span>
              <span className={styles.icon} aria-hidden="true" />
            </summary>
            <div className={styles.panel}>
              <div className={styles.scope}>
                <ul>
                  {scope.map((item) => <li key={item}>{item}</li>)}
                </ul>
                {note && <p className={styles.note}>{note}</p>}
              </div>
            </div>
          </details>
        ))}
      </ServicePreviews>
    </section>
  );
}
