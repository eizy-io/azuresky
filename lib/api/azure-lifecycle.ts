import type { AzureLifecycleContent } from "@/types/azure-lifecycle";

const lifecycle: AzureLifecycleContent = {
  title: "Our Project Lifecycle",
  introduction: "We provide coordinated support across seven stages.",
  stages: [
    {
      title: "Concept & Opportunity Identification",
      description: "Understanding the client’s vision, project objectives, land availability, investment capacity and development opportunities.",
    },
    {
      title: "Feasibility & Strategic Planning",
      description: "Market research, technical feasibility, financial viability, site analysis and project development strategy.",
    },
    {
      title: "Legal & Regulatory Structuring",
      description: "Land due diligence, legal documentation, ownership verification, regulatory mapping and approval requirements.",
    },
    {
      title: "Architecture & Engineering",
      description: "Master planning, architectural concepts, engineering design, drawings, BOQs and technical specifications.",
    },
    {
      title: "Financial & Investment Planning",
      description: "Project cost estimation, financial models, investor documentation, funding strategy and partnership structuring.",
    },
    {
      title: "Approvals & Execution",
      description: "Government submissions, contractor selection, procurement, construction management, quality monitoring and project coordination.",
    },
    {
      title: "Completion & Handover",
      description: "Testing, commissioning, statutory completion documentation, operational readiness and final project handover.",
    },
  ],
  conclusion: "One coordinated team. One integrated project strategy. Complete lifecycle support",
  contact: {
    title: "Let’s Turn Your Vision Into Reality.",
    description: "Have a project, land asset, investment opportunity or development proposal? Partner with us to plan, structure and execute it.",
    image: {
      src: "/media/azure-infrastructure.webp",
      alt: "Concept rendering of a concrete and glass technology campus at dusk",
      width: 1536,
      height: 1024,
    },
  },
};

export function getAzureLifecycle(): AzureLifecycleContent {
  return lifecycle;
}
