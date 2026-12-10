import { createFileRoute } from "@tanstack/react-router";

import { PortfolioCategoryPage } from "@/components/architecture";
import { pageMeta } from "@/lib/portfolio";

export const Route = createFileRoute("/madesign")({
  head: () => pageMeta("MADesign", "Lámparas de diseño del portfolio de MA Arquitectura & Construcción."),
  component: MADesignPage,
});

function MADesignPage() {
  return (
    <PortfolioCategoryPage
      category="MADesign"
      title="MADesign."
      description="Lámparas de diseño."
    />
  );
}
