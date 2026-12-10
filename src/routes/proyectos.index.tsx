import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "@/components/architecture";
import { pageMeta } from "@/lib/portfolio";
export const Route = createFileRoute("/proyectos/")({
  head: () =>
    pageMeta(
      "Proyectos",
      "Viviendas, estudios y proyectos arquitectónicos del portfolio de MA Arquitectura & Construcción.",
    ),
  component: ProjectsPage,
});
