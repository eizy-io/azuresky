"use client";

import { PageError, type PageErrorProps } from "@/components/ui/page-status";

export default function ErrorBoundary({ retry }: PageErrorProps) {
  return <PageError retry={retry} />;
}
