import type { LandingContent } from "@/types/landing";

const landingContent: LandingContent = {
  hero: {
    headline: ["Complete Project", "Consultancy &", "Development Solutions"],
    tagline: "From feasibility and approvals to construction and handover.",
    background: {
      src: "/media/latitude/hero-project.webp",
      alt: "Aerial architectural rendering of a development surrounded by forest",
      width: 2400,
      height: 1392,
    },
    mobileBackground: {
      src: "/media/latitude/hero-project-mobile.webp",
      alt: "Aerial architectural rendering of a development surrounded by forest",
      width: 1320,
      height: 2175,
    },
    // Illustrative sequence of multiple sites using Pexels clips 31740440, 13921034 and 40807461.
    video: {
      desktop: "/media/hero-construction-progression.mp4",
      mobile: "/media/hero-construction-progression-mobile.mp4",
    },
    slides: [
      {
        title: "One team for planning, architecture, engineering and construction.",
        image: {
          src: "/media/project-planning.webp",
          alt: "Hands reviewing an architectural plan on a worktable",
          width: 1400,
          height: 584,
        },
        href: "/about",
      },
      {
        title: "Make design and construction decisions together.",
        image: {
          src: "/media/design-coordination.webp",
          alt: "An architectural study model beside timber and concrete samples",
          width: 1400,
          height: 584,
        },
        href: "#services",
      },
    ],
  },
  company: {
    heading: "One team for real estate and infrastructure development.",
    subheading: "Azure Sky Developers helps landowners, developers and investors turn a site or an idea into a viable project.",
    overview: "We coordinate feasibility, planning, architecture, engineering, approvals and construction, from the first site assessment through handover.",
    image: {
      src: "/media/latitude/about-interior.webp",
      alt: "Covered timber terrace overlooking a wooded hillside",
      width: 1050,
      height: 1460,
    },
  },
};

export function getLandingPage(): LandingContent {
  return landingContent;
}
