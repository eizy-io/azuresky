import type { LandingImage } from "@/types/landing";

interface AzurePortfolioProject {
  readonly name: string;
  readonly location: string;
  readonly image: LandingImage;
}

export interface AzurePortfolioContent {
  readonly title: string;
  readonly attribution: string;
  readonly projects: readonly AzurePortfolioProject[];
}
