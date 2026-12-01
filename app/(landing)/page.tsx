import { Suspense } from "react";
import { AzureFooter } from "@/components/sections/azure-footer";
import { AzureLatitude } from "@/components/sections/azure-latitude";
import { AzureLifecycle } from "@/components/sections/azure-lifecycle";
import { AzurePortfolio } from "@/components/sections/azure-portfolio";
import { AzureServices } from "@/components/sections/azure-services";
import { CompanySection } from "@/components/sections/company-section";
import { LandingHero } from "@/components/sections/landing-hero";
import { SectionPreloader } from "@/components/ui/page-preloader";
import { SiteHeader } from "@/components/ui/site-header";
import { SiteMotion } from "@/components/ui/site-motion";
import { getAzureLatitude } from "@/lib/api/azure-latitude";
import { getAzureLifecycle } from "@/lib/api/azure-lifecycle";
import { getAzurePortfolio } from "@/lib/api/azure-portfolio";
import { getAzureServices } from "@/lib/api/azure-services";
import { getLandingPage } from "@/lib/api/landing";

export default function Page() {
  const { navigation, hero, company, footer } = getLandingPage();
  const latitude = getAzureLatitude();
  const portfolio = getAzurePortfolio();
  const services = getAzureServices();
  const lifecycle = getAzureLifecycle();

  return (
    <>
      <SiteHeader content={navigation} />
      <main id="main-content" tabIndex={-1}>
        <LandingHero content={hero} />
        <CompanySection content={company} />
        <AzureLatitude content={latitude} />
        <AzurePortfolio content={portfolio} />
        <Suspense fallback={<SectionPreloader />}>
          <AzureServices content={services} />
          <AzureLifecycle content={lifecycle} />
          <SiteMotion />
        </Suspense>
      </main>
      <AzureFooter
        content={navigation}
        address={footer.address}
        background={latitude.images.exterior}
        mobileBackground={latitude.images.exteriorMobile}
        footerBackdrop={latitude.images.amenitiesBackdrop}
      />
    </>
  );
}
