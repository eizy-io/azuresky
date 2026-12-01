import { PreloaderArtwork } from "./preloader-artwork";
import styles from "./site-preloader.module.css";

export function PagePreloader() {
  return (
    <main id="main-content" className={styles.pagePreloader} tabIndex={-1}>
      <PreloaderArtwork />
      <p className={styles.status} role="status">Loading Azure Sky Developers…</p>
      <noscript><p className={styles.status}>Enable JavaScript to open Azure Sky Developers.</p></noscript>
    </main>
  );
}

export function SectionPreloader() {
  return (
    <div className={styles.sectionPreloader}>
      <PreloaderArtwork />
      <p className={styles.status} role="status">Loading services and project lifecycle…</p>
      <noscript><p className={styles.status}>Enable JavaScript to view services and the project lifecycle.</p></noscript>
    </div>
  );
}
