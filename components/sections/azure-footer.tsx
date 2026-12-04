import Image from "next/image";
import Link from "next/link";
import { ActionLink } from "@/components/ui/action";
import backdropStyles from "@/components/ui/forest-backdrop.module.css";
import type { AzureContactDetails } from "@/types/azure-enquiry";
import type { AzureSiteContent } from "@/types/landing";
import styles from "./azure-footer.module.css";

export function AzureFooter({
  logo,
  brand,
  links,
  address,
  footerBackdrop,
  contact,
}: Readonly<AzureSiteContent & { contact: AzureContactDetails }>) {
  return (
    <footer id="footer" className={styles.footer} data-footer-reveal>
      <div className={backdropStyles.surface} data-footer-frame>
        <Image {...footerBackdrop} alt="" className={backdropStyles.image} sizes="100vw" />
        <div className={styles.inner}>
          <div className={styles.details}>
            <Link href="/" className={styles.brand} aria-label={`${brand} home`}>
              <Image {...logo} alt="" sizes="(max-width: 680px) 29px, 42px" />
              <span>{brand}</span>
            </Link>
            <nav className={styles.navigation} aria-labelledby="footer-navigation-title">
              <h2 className={styles.label} id="footer-navigation-title">Explore</h2>
              <ul>
                {links.map(({ label, href }) => (
                  <li key={href}><Link href={href}>{label}</Link></li>
                ))}
              </ul>
            </nav>
            <div>
              <h2 className={styles.label}>Contact</h2>
              <address className={styles.address}>
                <span>{address}</span>
                <a href={contact.phoneHref}>{contact.phone}</a>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </address>
            </div>
          </div>

          <div className={styles.bottom}>
            <small>© {brand}</small>
            <ActionLink href="#top" tone="light" direction="up">Back to top</ActionLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
