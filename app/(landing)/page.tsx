import { Suspense } from "react";
import { AzureFooter } from "@/components/sections/azure-footer";
import { AzureLifecycle } from "@/components/sections/azure-lifecycle";
import { AzureServices } from "@/components/sections/azure-services";
import { CompanySection } from "@/components/sections/company-section";
import { LandingHero } from "@/components/sections/landing-hero";
import { SectionPreloader } from "@/components/ui/page-preloader";
import { SiteHeader } from "@/components/ui/site-header";
import { SiteMotion } from "@/components/ui/site-motion";
import { getAzureLifecycle } from "@/lib/api/azure-lifecycle";
import { getAzureServices } from "@/lib/api/azure-services";
import { getLandingPage } from "@/lib/api/landing";

export default function Page() {
  const { navigation, hero, company, footer } = getLandingPage();
  const services = getAzureServices();
  const lifecycle = getAzureLifecycle();

  return (
    <>
      <SiteHeader content={navigation} />
      <main id="main-content" tabIndex={-1}>
        <LandingHero content={hero} />
        <CompanySection content={company} />
        <Suspense fallback={<SectionPreloader />}>
          <AzureServices content={services} />
          <AzureLifecycle content={lifecycle} />
          <SiteMotion />
        </Suspense>
      </main>
      <AzureFooter content={navigation} address={footer.address} />
    </>
  );
}
