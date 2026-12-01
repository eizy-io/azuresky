import type { LandingContent, LandingImage } from "@/types/landing";

export const creatorProfileUrl = "https://webflow.com/@simplifiera";

const stockholm: LandingImage = {
  src: "/media/architecture-feature.webp",
  alt: "Stockholm rooftops beneath a pink sky with a flock of birds",
  width: 1467,
  height: 2200,
};

const construction: LandingImage = {
  src: "/media/construction-feature.webp",
  alt: "A glass office building reflecting its surroundings",
  width: 1900,
  height: 1322,
};

const sampleParagraph =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.";

const landingContent: LandingContent = {
  navigation: {
    logo: {
      src: "/media/partner-simplifiera.webp",
      alt: "Simplifiera",
      width: 720,
      height: 600,
    },
    url: creatorProfileUrl,
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Contact", href: creatorProfileUrl },
    ],
  },
  hero: {
    headline: ["This site is made", "and developed by", "Simplifiera AB"],
    background: {
      src: "/media/architecture-editorial.webp",
      alt: "Stockholm’s waterfront and church spire at dusk",
      width: 1533,
      height: 2300,
    },
    slides: [
      {
        title: "Simplifiera: The modern choice for the web.",
        image: stockholm,
        href: "#about",
      },
      {
        title: "This is a cool title about the blog or info thing.",
        image: construction,
        href: "#news",
      },
    ],
  },
  energy: {
    lead: "HVAC* systems are responsible",
    heading: "for almost 50% of buildings' energy consumption, 35% of which is usually wasted.",
    note: "*ventilation, other stuff, simplifiera",
    paragraphs: [sampleParagraph, sampleParagraph],
    image: stockholm,
    gallery: [
      construction,
      {
        src: "/media/construction-detail.webp",
        alt: "A brick and glass building in the afternoon sun",
        width: 1440,
        height: 960,
      },
    ],
  },
};

export function getLandingPage(): LandingContent {
  return landingContent;
}
