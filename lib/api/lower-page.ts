import type { LandingImage } from "@/types/landing";
import type { LowerPageContent } from "@/types/lower-page";
import { creatorProfileUrl } from "./landing";

const welder: LandingImage = {
  src: "/media/architecture-team.webp",
  width: 1280,
  height: 1600,
  alt: "A welder at work on a steel frame",
};

const painter: LandingImage = {
  src: "/media/architecture-form.webp",
  width: 1480,
  height: 987,
  alt: "A painter working from a ladder in an unfinished room",
};

const yobbrLogo: LandingImage = {
  src: "/media/partner-yobbr.webp",
  width: 510,
  height: 510,
  alt: "",
};

const careersText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.";

const lowerPageContent: LowerPageContent = {
  careers: {
    roles: ["Bricklayers", "Project Managers", "Painters"],
    paragraphs: [careersText, careersText],
    image: welder,
    contactHref: creatorProfileUrl,
  },
  video: {
    poster: {
      src: "/media/construction-poster.webp",
      width: 1200,
      height: 675,
      alt: "",
    },
    webm: "/media/construction-video.webm",
    mp4: "/media/construction-video.mp4",
  },
  metrics: [[50, 67], [85, 23]],
  partners: [
    { name: "YOBBA", image: yobbrLogo },
    { name: "YOBBING", image: yobbrLogo },
    {
      name: "Simplifiera",
      image: {
        src: "/media/partner-simplifiera.webp",
        width: 720,
        height: 600,
        alt: "",
      },
    },
  ],
  news: [
    {
      id: "new-painters",
      title: "New painters joined our team. Welcome to Peter & Johan",
      link: { href: "#careers", label: "View careers" },
      image: painter,
    },
    {
      id: "stock-value",
      title: '200% increase in stock value the last 5 year. "A good start"',
      image: welder,
    },
    {
      id: "new-supplier",
      title: "New supplier Simplifiera joins the family.",
      link: { href: creatorProfileUrl, label: "View profile" },
      image: painter,
    },
  ],
};

export async function getLowerPage(): Promise<LowerPageContent> {
  return lowerPageContent;
}
