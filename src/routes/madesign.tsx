import { createFileRoute } from "@tanstack/react-router";

import { PortfolioCategoryPage } from "@/components/architecture";
import { pageMeta, projectsForCategory } from "@/lib/portfolio";

export const Route = createFileRoute("/madesign")({
  head: () =>
    pageMeta(
      "MADesign",
      "Lámparas de diseño creadas por MA Arquitectura & Construcción para sumar identidad, luz y carácter a cada espacio.",
      "/madesign",
      projectsForCategory("MADesign")[0]?.image,
    ),
  component: MADesignPage,
});

function MADesignPage() {
  return (
    <PortfolioCategoryPage category="MADesign" title="MADesign" description="Lámparas de diseño." />
  );
}
