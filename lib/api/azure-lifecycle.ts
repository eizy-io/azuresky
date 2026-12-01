import type { AzureLifecycleContent } from "@/types/azure-lifecycle";

const lifecycle: AzureLifecycleContent = {
  title: "Our Project Lifecycle",
  introduction: "We provide coordinated support across seven stages.",
  stages: [
    {
      title: "Concept & Opportunity Identification",
      description: "Define the project goals, site, budget and development opportunities.",
    },
    {
      title: "Feasibility & Strategic Planning",
      description: "Assess the market, site, technical feasibility and financial viability.",
    },
    {
      title: "Legal & Regulatory Structuring",
      description: "Review land title, legal documents and approval requirements.",
    },
    {
      title: "Architecture & Engineering",
      description: "Develop the master plan, engineering designs, drawings and specifications.",
    },
    {
      title: "Financial & Investment Planning",
      description: "Estimate costs, plan funding and structure investment partnerships.",
    },
    {
      title: "Approvals & Execution",
      description: "Coordinate approvals, contractors, procurement and construction quality.",
    },
    {
      title: "Completion & Handover",
      description: "Complete testing, commissioning, statutory paperwork and handover.",
    },
  ],
  conclusion: "One coordinated team. One integrated project strategy. Complete lifecycle support",
  contact: {
    title: "Let’s Turn Your Vision Into Reality.",
    description: "Tell us about your site, development idea or investment proposal.",
    image: {
      src: "/media/latitude/contact-exterior.webp",
      alt: "Evening rendering of the commercial frontage at Latitude Wayanad",
      width: 1350,
      height: 1350,
    },
  },
};

export function getAzureLifecycle(): AzureLifecycleContent {
  return lifecycle;
}
