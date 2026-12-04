import type { ReactNode } from "react";
import { AzureFooter } from "@/components/sections/azure-footer";
import { SiteHeader } from "@/components/ui/site-header";
import { SiteMotion } from "@/components/ui/site-motion";
import { getAzureEnquiry } from "@/lib/api/azure-enquiry";
import { getAzureSite } from "@/lib/api/azure-site";

export default function SiteLayout({ children }: Readonly<{ children: ReactNode }>) {
  const { logo, brand, links, address, footerBackdrop } = getAzureSite();
  const { contact } = getAzureEnquiry();

  return (
    <div id="top">
      <SiteHeader logo={logo} brand={brand} links={links} />
      {children}
      <AzureFooter
        logo={logo}
        brand={brand}
        links={links}
        address={address}
        footerBackdrop={footerBackdrop}
        contact={contact}
      />
      <SiteMotion />
    </div>
  );
}
