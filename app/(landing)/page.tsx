import { AzureEnquiry } from "@/components/sections/azure-enquiry";
import { AzureLifecycle } from "@/components/sections/azure-lifecycle";
import { AzureServices } from "@/components/sections/azure-services";
import { CompanySection } from "@/components/sections/company-section";
import { LandingHero } from "@/components/sections/landing-hero";
import { getAzureEnquiry } from "@/lib/api/azure-enquiry";
import { getAzureLifecycle } from "@/lib/api/azure-lifecycle";
import { getAzureServices } from "@/lib/api/azure-services";
import { getLandingPage } from "@/lib/api/landing";

export default function Page() {
  const { hero, company } = getLandingPage();
  const services = getAzureServices();
  const lifecycle = getAzureLifecycle();
  const enquiry = getAzureEnquiry();

  return (
    <main id="main-content" tabIndex={-1}>
      <LandingHero content={hero} />
      <CompanySection content={company} />
      <AzureServices content={services} />
      <AzureLifecycle content={lifecycle} />
      <AzureEnquiry content={enquiry} services={services.expertise} />
    </main>
  );
}
