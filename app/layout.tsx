import type { Metadata } from "next";
import type { ReactNode } from "react";
import statusStyles from "@/components/ui/page-status.module.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Corporate Landing Page | Simplifiera AB",
  description:
    "Explore Simplifiera AB, its work, partnerships, career opportunities, and news.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/media/sora-latin-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a className={statusStyles.skipLink} href="#main-content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
