import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OrbisOfferDialog } from "@/components/ui/orbis-offer-dialog";
import { WheelScroll } from "@/components/ui/site-motion";
import { SitePreloader } from "@/components/ui/site-preloader";
import statusStyles from "@/components/ui/page-status.module.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Azure Sky Developers | Project Consultancy & Development",
  description:
    "Azure Sky Developers provides integrated project consultancy, architecture, engineering, and execution support from feasibility through handover.",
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
        <WheelScroll />
        <SitePreloader />
        {children}
        <OrbisOfferDialog />
      </body>
    </html>
  );
}
