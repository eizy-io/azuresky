import styles from "./page-status.module.css";

export function LandingPageSkeleton() {
  return (
    <main className={styles.skeleton} id="main-content" tabIndex={-1}>
      <p className={styles.visuallyHidden} role="status">
        Loading page…
      </p>
      <div aria-hidden="true">
        <div className={styles.skeletonHeader}>
          <span className={styles.skeletonBrand} />
          <div className={styles.skeletonNav}>
            <span />
            <span />
            <span />
          </div>
        </div>
        <div className={styles.skeletonTitle}>
          <span />
          <span />
          <span />
        </div>
        <div className={styles.skeletonCarousel}>
          <div className={styles.skeletonControls}>
            <div>
              <span />
            </div>
            <div>
              <span />
            </div>
          </div>
          <div className={styles.skeletonCard}>
            <div className={styles.skeletonCopy}>
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className={styles.skeletonImage} />
          </div>
        </div>
      </div>
    </main>
  );
}

export interface PageErrorProps {
  retry: () => void;
}

export function PageError({ retry }: PageErrorProps) {
  return (
    <main className={styles.error} id="main-content" tabIndex={-1}>
      <div className={styles.errorContent}>
        <h1>Page unavailable</h1>
        <p role="alert">Something interrupted loading this page. Try again to reload it.</p>
        <button onClick={retry} type="button">
          Try again
        </button>
      </div>
    </main>
  );
}
