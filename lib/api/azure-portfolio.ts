import type { AzurePortfolioContent } from "@/types/azure-portfolio";

const portfolio: AzurePortfolioContent = {
  title: "Selected design work",
  attribution: "Azure BuiltCon Designs portfolio",
  projects: [
    {
      name: "Sky Siera",
      location: "Kottapadi, Wayanad",
      image: {
        src: "/media/builtcon/sky-siera.webp",
        alt: "Photograph of Sky Siera’s curved white facade",
        width: 678,
        height: 452,
      },
    },
    {
      name: "Technix IT Park",
      location: "United Arab Emirates",
      image: {
        src: "/media/builtcon/technix-it-park.webp",
        alt: "Rendering of the glass Technix IT Park buildings beside a reflecting pool at dusk",
        width: 909,
        height: 499,
      },
    },
    {
      name: "RACU Cultural University",
      location: "Villupuram, Tamil Nadu",
      image: {
        src: "/media/builtcon/racu-university.webp",
        alt: "Rendering of RACU Cultural University’s domed campus",
        width: 1600,
        height: 900,
      },
    },
  ],
};

export function getAzurePortfolio(): AzurePortfolioContent {
  return portfolio;
}
