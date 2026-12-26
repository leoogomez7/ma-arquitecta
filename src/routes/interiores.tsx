import { createFileRoute } from "@tanstack/react-router";

import { PortfolioCategoryPage } from "@/components/architecture";
import { pageMeta, projectsForCategory } from "@/lib/portfolio";

export const Route = createFileRoute("/interiores")({
  head: () =>
    pageMeta(
      "Interiores",
      "Proyectos de cocinas y baños diseñados por MA Arquitectura & Construcción, con soluciones funcionales y materiales cuidadosamente seleccionados.",
      "/interiores",
      projectsForCategory("Interiores")[0]?.image,
    ),
  component: InteriorsPage,
});

function InteriorsPage() {
  return (
    <PortfolioCategoryPage
      category="Interiores"
      title="Interiores"
      description="Cocinas y baños."
    />
  );
}
