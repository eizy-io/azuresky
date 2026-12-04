import type { Metadata } from "next";
import { AboutPage } from "@/components/sections/about-page";
import { getAboutPage } from "@/lib/api/about";

export const metadata: Metadata = {
  title: "About | Azure Sky Developers",
  description:
    "Meet the Wayanad team coordinating real estate and infrastructure projects from feasibility and design through construction and handover.",
};

export default function AboutRoute() {
  const content = getAboutPage();

  return (
    <main id="main-content" tabIndex={-1}>
      <AboutPage content={content} />
    </main>
  );
}
