"use client";

import { PageError, type PageErrorProps } from "@/components/ui/page-status";
import styles from "@/components/ui/page-status.module.css";

export default function GlobalError({ retry }: PageErrorProps) {
  return (
    <html lang="en">
      <body className={styles.errorDocument}>
        <title>Page unavailable | Simplifiera AB</title>
        <PageError retry={retry} />
      </body>
    </html>
  );
}
