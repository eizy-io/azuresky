import type { LandingContent } from "@/types/landing";
import { technixItParkImage } from "./azure-portfolio";

const landingContent: LandingContent = {
  navigation: {
    logo: {
      src: "/media/azure-sky-mark.png",
      alt: "",
      width: 98,
      height: 200,
    },
    brand: "Azure Sky Developers",
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Latitude", href: "#latitude" },
      { label: "Services", href: "#services" },
      { label: "Process", href: "#process" },
      { label: "Contact", href: "#contact" },
    ],
  },
  footer: {
    address: "Kartikulam Road, Mananthavady, Wayanad, Kerala 670645, India.",
  },
  hero: {
    headline: ["Complete Project", "Consultancy &", "Development Solutions"],
    tagline: "From Vision to Execution. One Partner for Every Stage.",
    background: {
      src: "/media/latitude/hero-project.webp",
      alt: "Aerial rendering of Latitude Wayanad’s apartments and homes surrounded by forest",
      width: 2400,
      height: 1392,
    },
    mobileBackground: {
      src: "/media/latitude/hero-project-mobile.webp",
      alt: "Aerial rendering of Latitude Wayanad’s apartments and homes surrounded by forest",
      width: 1320,
      height: 2175,
    },
    slides: [
      {
        title: "Your Complete Partner for Projects, Infrastructure, Architecture, Construction & Development.",
        image: {
          src: "/media/latitude/hero-villas.webp",
          alt: "Rendering of a Latitude Wayanad villa frontage at dusk",
          width: 2160,
          height: 1100,
        },
        href: "#about",
      },
      {
        title: "One coordinated team. One integrated project strategy.",
        image: technixItParkImage,
        href: "#process",
      },
    ],
  },
  company: {
    heading: "We Build More Than Projects. We Build Possibilities.",
    subheading: "We guide real estate and infrastructure projects from feasibility to construction.",
    overview: "Our team brings together planning, design, engineering, approvals and delivery.",
    image: {
      src: "/media/latitude/about-interior.webp",
      alt: "Covered terrace with timber seating overlooking woodland at Latitude Wayanad",
      width: 1050,
      height: 1460,
    },
    gallery: [
      {
        src: "/media/latitude/gallery-villa.webp",
        alt: "Latitude Wayanad villa frontage with timber screens and private entrances",
        width: 1440,
        height: 1440,
      },
      {
        src: "/media/latitude/gallery-clubhouse.webp",
        alt: "Latitude Wayanad clubhouse exterior with timber and glass details",
        width: 1440,
        height: 1440,
      },
    ],
  },
};

export function getLandingPage(): LandingContent {
  return landingContent;
}
