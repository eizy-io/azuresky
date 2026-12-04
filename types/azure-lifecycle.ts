interface ProjectStage {
  readonly title: string;
  readonly description: string;
}

export interface AzureLifecycleContent {
  readonly title: string;
  readonly introduction: string;
  readonly stages: readonly ProjectStage[];
}
