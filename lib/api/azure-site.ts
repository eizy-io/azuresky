import type { AzureSiteContent } from "@/types/landing";

const site: AzureSiteContent = {
  logo: {
    src: "/media/azure-sky-mark.png",
    alt: "",
    width: 98,
    height: 200,
  },
  brand: "Azure Sky Developers",
  links: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Services", href: "/#services" },
    { label: "Process", href: "/#process" },
    { label: "Contact", href: "/contact" },
  ],
  address: "Kartikulam Road, Mananthavady, Wayanad, Kerala 670645, India.",
  footerBackdrop: {
    src: "/media/latitude/amenities-forest.webp",
    alt: "",
    width: 1600,
    height: 925,
  },
};

export function getAzureSite(): AzureSiteContent {
  return site;
}
