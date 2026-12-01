import type { LandingImage, NavigationLink } from "./landing";

interface AzureService {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly scope: readonly string[];
  readonly note?: string;
}

export interface AzureServicesContent {
  readonly expertise: readonly NavigationLink[];
  readonly image: LandingImage;
  readonly services: readonly AzureService[];
}
