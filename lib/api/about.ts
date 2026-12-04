import type { AboutContent } from "@/types/about";

const about: AboutContent = {
  title: "About Azure Sky Developers",
  introduction:
    "We bring planning, design, engineering and construction together for real estate and infrastructure projects.",
  image: {
    src: "/media/latitude/about-interior.webp",
    alt: "A sheltered timber terrace looking out over woodland in Wayanad",
    width: 1050,
    height: 1460,
  },
  approach: {
    title: "One team from the first decision to handover",
    introduction:
      "Based in Mananthavady, Wayanad, we help clients understand what can be built, what it takes to deliver and which decisions need to happen first.",
    stages: [
      {
        title: "Define the project",
        description:
          "We assess the site and development options, test feasibility and establish a brief, budget and programme.",
      },
      {
        title: "Coordinate design and approvals",
        description:
          "We bring architects, engineers and qualified advisers together to resolve the design and prepare the documentation and approvals.",
      },
      {
        title: "Manage delivery",
        description:
          "We support procurement, coordinate site work and track progress through construction, commissioning and handover.",
      },
    ],
  },
};

export function getAboutPage(): AboutContent {
  return about;
}
