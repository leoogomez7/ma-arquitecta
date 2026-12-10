import { createFileRoute } from "@tanstack/react-router";

import { PortfolioCategoryPage } from "@/components/architecture";
import { pageMeta } from "@/lib/portfolio";

export const Route = createFileRoute("/interiores")({
  head: () => pageMeta("Interiores", "Cocinas y baños del portfolio de MA Arquitectura & Construcción."),
  component: InteriorsPage,
});

function InteriorsPage() {
  return (
    <PortfolioCategoryPage
      category="Interiores"
      title="Interiores."
      description="Cocinas y baños."
    />
  );
}
