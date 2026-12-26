import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "@/components/architecture";
import { pageMeta, projectsForCategory } from "@/lib/portfolio";
export const Route = createFileRoute("/proyectos/")({
  head: () =>
    pageMeta(
      "Proyectos",
      "Conocé viviendas y obras de MA Arquitectura & Construcción: proyectos arquitectónicos pensados para cada cliente y su forma de habitar.",
      "/proyectos",
      projectsForCategory("Proyectos")[0]?.image,
    ),
  component: ProjectsPage,
});
