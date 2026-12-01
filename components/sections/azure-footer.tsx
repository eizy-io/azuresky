import Image, { getImageProps } from "next/image";
import type { LandingContent, LandingImage } from "@/types/landing";
import styles from "./azure-footer.module.css";

export function AzureFooter({
  content,
  address,
  background,
  mobileBackground,
}: {
  readonly content: LandingContent["navigation"];
  readonly address: string;
  readonly background: LandingImage;
  readonly mobileBackground: LandingImage;
}) {
  const { props: mobile } = getImageProps({ ...mobileBackground, alt: "", sizes: "100vw" });

  return (
    <div className={styles.closing} data-footer-reveal>
      <section className={styles.invitation} aria-labelledby="footer-invitation-title">
        <div className={styles.panel} data-footer-panel>
          <picture className={styles.artwork}>
            <source media="(max-width: 600px)" srcSet={mobile.srcSet} sizes={mobile.sizes} />
            <Image {...background} alt="" sizes="100vw" />
          </picture>
          <div className={styles.invitationCopy}>
            <h2 id="footer-invitation-title">Let’s build your next project.</h2>
            <a href="#project-brief" className={styles.start}>
              Start a project <span className={styles.arrow} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <footer id="footer" className={styles.footer}>
        <div className={styles.inner} data-footer-inner>
          <div className={styles.details}>
            <a href="#home" className={styles.brand} aria-label={content.brand + " home"}>
              <Image
                src={content.logo.src}
                alt=""
                width={content.logo.width}
                height={content.logo.height}
                sizes="(max-width: 680px) 29px, 42px"
              />
              <span>{content.brand}</span>
            </a>
            <nav className={styles.navigation} aria-labelledby="footer-navigation-title">
              <h2 className={styles.label} id="footer-navigation-title">Explore</h2>
              <ul>
                {content.links.map(({ label, href }) => (
                  <li key={href}><a href={href}>{label}</a></li>
                ))}
              </ul>
            </nav>
            <div className={styles.addressBlock}>
              <h2 className={styles.label}>Find us</h2>
              <address className={styles.address}>{address}</address>
            </div>
          </div>

          <div className={styles.bottom}>
            <small>© {content.brand}</small>
            <a href="#home" className={styles.backToTop}>
              Back to top <span className={styles.up} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
