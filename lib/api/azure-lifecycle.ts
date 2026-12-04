import type { AzureLifecycleContent } from "@/types/azure-lifecycle";

const lifecycle: AzureLifecycleContent = {
  title: "How we take a project from idea to handover",
  introduction: "Each stage gives you the information and coordination needed for the next decision.",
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
};

export function getAzureLifecycle(): AzureLifecycleContent {
  return lifecycle;
}
