import { ActionButton } from "./action";
import styles from "./page-status.module.css";

export interface PageErrorProps {
  retry: () => void;
}

export function PageError({ retry }: PageErrorProps) {
  return (
    <main className={styles.error} id="main-content" tabIndex={-1}>
      <div className={styles.errorContent}>
        <h1>Page unavailable</h1>
        <p role="alert">Something interrupted loading this page. Try again to reload it.</p>
        <ActionButton onClick={retry}>Try again</ActionButton>
      </div>
    </main>
  );
}
