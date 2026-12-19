import { createFileRoute } from "@tanstack/react-router";

import { PortfolioCategoryPage } from "@/components/architecture";
import { pageMeta } from "@/lib/portfolio";

export const Route = createFileRoute("/madesign")({
  head: () =>
    pageMeta(
      "MADesign | Lámparas de diseño",
      "Lámparas de diseño creadas por MA Arquitectura & Construcción para sumar identidad, luz y carácter a cada espacio.",
      "/madesign",
    ),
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
