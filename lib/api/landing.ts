import type { LandingContent, LandingImage } from "@/types/landing";

const campus: LandingImage = {
  src: "/media/azure-campus.webp",
  alt: "Concept image of a landscaped campus courtyard with a sandstone and glass facade",
  width: 1024,
  height: 1536,
};

const infrastructure: LandingImage = {
  src: "/media/azure-infrastructure.webp",
  alt: "Concept image of a technology campus beside road infrastructure at dusk",
  width: 1536,
  height: 1024,
};

const studio: LandingImage = {
  src: "/media/azure-studio.webp",
  alt: "An architectural scale model and drawings on a planning table",
  width: 1536,
  height: 1024,
};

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
      src: "/media/azure-hero.webp",
      alt: "Concept image of a waterfront business district and an illuminated tower at blue hour",
      width: 1536,
      height: 1024,
    },
    mobileBackground: {
      src: "/media/azure-hero-mobile.webp",
      alt: "Concept image of an illuminated waterfront office tower at dusk",
      width: 596,
      height: 1024,
    },
    slides: [
      {
        title: "Your Complete Partner for Projects, Infrastructure, Architecture, Construction & Development.",
        image: { ...campus, src: "/media/azure-campus-feature.webp", width: 960, height: 520 },
        href: "#about",
      },
      {
        title: "One coordinated team. One integrated project strategy.",
        image: infrastructure,
        href: "#process",
      },
    ],
  },
  company: {
    heading: "We Build More Than Projects. We Build Possibilities.",
    subheading: "We transform complex ideas into structured, feasible and executable projects.",
    overview:
      "We are a multidisciplinary project consultancy and development organisation providing integrated professional services across infrastructure, real estate, construction, architecture, engineering, legal coordination, project management, investment advisory and government liaison.",
    bridge: "One destination for every project requirement.",
    paragraphs: [
      "Our approach brings together technical experts, architects, engineers, legal professionals, financial consultants, project managers and implementation partners under one coordinated platform.",
      "Whether it is a real estate development, tourism destination, industrial facility, AI data centre, commercial complex, institutional campus or large infrastructure development, we provide end-to-end support throughout the project lifecycle.",
      "From initial concepts and feasibility studies to legal documentation, government approvals, architectural design, investment planning and construction execution, we provide integrated solutions for complex developments.",
    ],
    mission:
      "To simplify complex developments through professional planning, multidisciplinary expertise, strategic partnerships and efficient execution.",
    image: campus,
    gallery: [studio, infrastructure],
  },
};

export function getLandingPage(): LandingContent {
  return landingContent;
}
