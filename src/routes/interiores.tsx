import { createFileRoute } from "@tanstack/react-router";

import { PortfolioCategoryPage } from "@/components/architecture";
import { pageMeta } from "@/lib/portfolio";

export const Route = createFileRoute("/interiores")({
  head: () =>
    pageMeta(
      "Diseño de interiores",
      "Proyectos de cocinas y baños diseñados por MA Arquitectura & Construcción, con soluciones funcionales y materiales cuidadosamente seleccionados.",
      "/interiores",
    ),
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
