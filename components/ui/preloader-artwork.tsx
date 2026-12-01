import Image from "next/image";
import styles from "./site-preloader.module.css";

export function PreloaderArtwork() {
  return (
    <div className={styles.artwork} aria-hidden="true">
      <div className={styles.guides}>
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <Image
        src="/media/azure-sky-logo.png"
        alt=""
        width={268}
        height={640}
        loading="eager"
        unoptimized
        className={styles.logo}
      />
      <div className={styles.progress} />
    </div>
  );
}
