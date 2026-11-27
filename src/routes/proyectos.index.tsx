import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "@/components/architecture";
import { pageMeta } from "@/lib/portfolio";
export const Route = createFileRoute("/proyectos/")({
  head: () => pageMeta("Proyectos", "Vivienda CABA y Lote 1079 del portfolio de MA Arquitecta."),
  component: ProjectsPage,
});
