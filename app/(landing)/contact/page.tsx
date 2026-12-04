import type { Metadata } from "next";
import { AzureEnquiry } from "@/components/sections/azure-enquiry";
import { getAzureEnquiry } from "@/lib/api/azure-enquiry";
import { getAzureServices } from "@/lib/api/azure-services";
import { getAzureSite } from "@/lib/api/azure-site";

export const metadata: Metadata = {
  title: "Contact | Azure Sky Developers",
  description:
    "Contact Azure Sky Developers in Wayanad about project consultancy, design, construction, or development.",
};

export default function ContactPage() {
  const content = getAzureEnquiry();
  const { expertise } = getAzureServices();
  const { address } = getAzureSite();

  return (
    <main id="main-content" tabIndex={-1}>
      <AzureEnquiry content={content} services={expertise} variant="contact" address={address} />
    </main>
  );
}
