import type { LandingImage } from "@/types/landing";

interface LatitudeHome {
  readonly count: number;
  readonly label: string;
}

interface LatitudePlan {
  readonly id: string;
  readonly label: string;
  readonly builtUpSqFt: number;
  readonly carpetSqFt: number;
  readonly image: LandingImage;
}

interface LatitudeAmenityGroup {
  readonly title: string;
  readonly items: readonly string[];
}

export interface AzureLatitudeContent {
  readonly title: string;
  readonly place: string;
  readonly overview: string;
  readonly homes: readonly LatitudeHome[];
  readonly images: {
    readonly aerial: LandingImage;
    readonly foliage: LandingImage;
    readonly foliageOutline: LandingImage;
    readonly exterior: LandingImage;
    readonly exteriorMobile: LandingImage;
    readonly amenitiesBackdrop: LandingImage;
    readonly pool: LandingImage;
    readonly clubhouse: LandingImage;
    readonly villa: LandingImage;
    readonly masterPlan: LandingImage;
    readonly construction: LandingImage;
  };
  readonly plans: readonly LatitudePlan[];
  readonly amenities: readonly LatitudeAmenityGroup[];
  readonly location: {
    readonly address: string;
    readonly directionsUrl: string;
    readonly mapImage: LandingImage;
    readonly landmarks: readonly string[];
  };
}
