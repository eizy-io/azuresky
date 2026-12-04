import type { Metadata } from "next";
import { AzureLatitude } from "@/components/sections/azure-latitude";
import { AzurePortfolio } from "@/components/sections/azure-portfolio";
import { ProjectsIntro } from "@/components/sections/projects-page";
import { getAzureLatitude } from "@/lib/api/azure-latitude";
import { getAzurePortfolio } from "@/lib/api/azure-portfolio";

export const metadata: Metadata = {
  title: "Projects | Azure Sky Developers",
  description:
    "Explore architectural work from the Azure BuiltCon Designs portfolio and find floor plans, amenities and location details for Latitude Wayanad.",
};

export default function ProjectsRoute() {
  const portfolio = getAzurePortfolio();
  const latitude = getAzureLatitude();

  return (
    <main id="main-content" tabIndex={-1}>
      <ProjectsIntro />
      <AzurePortfolio content={portfolio} />
      <AzureLatitude content={latitude} />
    </main>
  );
}
