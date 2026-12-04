import type { LandingImage } from "@/types/landing";

export interface AboutContent {
  readonly title: string;
  readonly introduction: string;
  readonly image: LandingImage;
  readonly approach: {
    readonly title: string;
    readonly introduction: string;
    readonly stages: readonly {
      readonly title: string;
      readonly description: string;
    }[];
  };
}
