import type { AzureEnquiryContent } from "@/types/azure-enquiry";

const phone = "+91 9207154002";

const enquiry: AzureEnquiryContent = {
  title: "Let’s talk about your project.",
  introduction: "Tell us about your site, development idea, or investment proposal and where you need support.",
  contact: {
    email: "ram@azureskyindia.com",
    phone,
    phoneHref: `tel:${phone.replace(/\s/g, "")}`,
  },
};

export function getAzureEnquiry(): AzureEnquiryContent {
  return enquiry;
}
