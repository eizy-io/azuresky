import type { LandingImage, NavigationLink } from "./landing";

export interface AzureService {
  readonly id: string;
  readonly title: string;
  readonly image: LandingImage;
  readonly scope: readonly string[];
  readonly note?: string;
}

export interface AzureServicesContent {
  readonly title: string;
  readonly introduction: string;
  readonly expertise: readonly NavigationLink[];
  readonly image: LandingImage;
  readonly services: readonly AzureService[];
}
