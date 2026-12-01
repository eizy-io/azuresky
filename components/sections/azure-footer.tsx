import Image from "next/image";
import type { LandingContent } from "@/types/landing";
import styles from "./azure-footer.module.css";

export function AzureFooter({
  content,
  address,
}: {
  content: LandingContent["navigation"];
  address: string;
}) {
  return (
    <footer id="footer" className={styles.footer} data-footer-reveal>
      <div className={styles.inner} data-footer-inner>
        <div className={styles.top}>
          <div>
            <a href="#home" className={styles.brand} aria-label={content.brand + " home"}>
              <Image
                src={content.logo.src}
                alt=""
                width={content.logo.width}
                height={content.logo.height}
                sizes="(max-width: 479px) 24px, 32px"
              />
              <span>{content.brand}</span>
            </a>
            <address className={styles.address}>{address}</address>
          </div>
          <nav className={styles.navigation} aria-label="Footer navigation">
            <ul>
              {content.links.map(({ label, href }) => (
                <li key={href}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </nav>
        </div>

        <a href="#project-brief" className={styles.start}>
          Start a project
          <span className={styles.arrowDisc} aria-hidden="true">
            <span className={styles.arrow} />
          </span>
        </a>

        <div className={styles.bottom}>
          <small>© {content.brand}</small>
          <a href="#home" className={styles.backToTop}>
            Back to top <span className={styles.up} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
