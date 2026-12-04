import type { NavigationLink } from "./landing";

export interface AzureContactDetails {
  readonly email: string;
  readonly phone: string;
  readonly phoneHref: `tel:${string}`;
}

export interface AzureEnquiryContent {
  readonly title: string;
  readonly introduction: string;
  readonly contact: AzureContactDetails;
}

export type AzureEnquiryService = Pick<NavigationLink, "label">;
