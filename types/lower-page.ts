import type { LandingImage } from "@/types/landing";

export interface LowerPageContent {
  readonly careers: {
    readonly roles: readonly string[];
    readonly paragraphs: readonly string[];
    readonly image: LandingImage;
    readonly contactHref: string;
  };
  readonly video: {
    readonly poster: LandingImage;
    readonly webm: string;
    readonly mp4: string;
  };
  readonly metrics: readonly (readonly number[])[];
  readonly partners: readonly {
    readonly name: string;
    readonly image: LandingImage;
  }[];
  readonly news: readonly {
    readonly id: string;
    readonly title: string;
    readonly link?: { readonly href: string; readonly label: string };
    readonly image: LandingImage;
  }[];
}
