import type { LandingImage } from "@/types/landing";

interface ProjectStage {
  readonly title: string;
  readonly description: string;
}

export interface AzureLifecycleContent {
  readonly title: string;
  readonly introduction: string;
  readonly stages: readonly ProjectStage[];
  readonly conclusion: string;
  readonly contact: {
    readonly title: string;
    readonly description: string;
    readonly image: LandingImage;
  };
}
