import { ActionLink } from "@/components/ui/action";
import { ProjectEnquiryForm } from "@/components/ui/project-enquiry-form";
import type { AzureEnquiryContent, AzureEnquiryService } from "@/types/azure-enquiry";
import styles from "./azure-enquiry.module.css";

type EnquiryVariant =
  | { readonly variant?: "home"; readonly address?: never }
  | { readonly variant: "contact"; readonly address: string };

type AzureEnquiryProps = EnquiryVariant & {
  readonly content: AzureEnquiryContent;
  readonly services: readonly AzureEnquiryService[];
};

export function AzureEnquiry({ content, services, variant = "home", address }: AzureEnquiryProps) {
  const { title, introduction, contact } = content;
  const fullPage = variant === "contact";
  const Heading = fullPage ? "h1" : "h2";
  const FormHeading = fullPage ? "h2" : "h3";

  return (
    <section
      id="contact"
      className={styles.section}
      data-enquiry-page={fullPage || undefined}
      aria-labelledby="enquiry-title"
    >
      <div className={styles.layout}>
        <div className={styles.copy}>
          <Heading
            className={styles.title}
            id="enquiry-title"
            data-motion-entry={fullPage || undefined}
            data-motion-text={fullPage ? undefined : true}
          >
            {title}
          </Heading>
          <p className={styles.introduction} data-motion-text>{introduction}</p>
          <div className={styles.details}>
            <div className={styles.channels}>
              <a href={"mailto:" + contact.email}>{contact.email}</a>
              <a href={contact.phoneHref}>{contact.phone}</a>
            </div>
            {address && (
              <address className={styles.address}>
                <span>{address}</span>
                <ActionLink
                  href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address)}
                  tone="light"
                  direction="up-right"
                >
                  View on Google Maps
                </ActionLink>
              </address>
            )}
          </div>
        </div>
        <div className={styles.panel}>
          {fullPage && (
            <span id="header-transition-point" className={styles.transitionPoint} aria-hidden="true" />
          )}
          <FormHeading className={styles.formTitle} id="project-enquiry-title" data-motion-text>
            Project enquiry
          </FormHeading>
          <ProjectEnquiryForm email={contact.email} services={services} />
        </div>
      </div>
    </section>
  );
}
