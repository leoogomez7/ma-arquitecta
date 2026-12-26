import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProjectDetail } from "@/components/architecture";
import { pageMeta, projectPath, projects } from "@/lib/portfolio";

export const Route = createFileRoute("/interiores/$slug")({
  loader: ({ params }) => {
    const project = projects.find(
      (candidate) => candidate.slug === params.slug && candidate.category === "Interiores",
    );
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) =>
    pageMeta(
      loaderData?.name ?? "Interior no disponible",
      loaderData
        ? `Conocé ${loaderData.name}, un proyecto de interiorismo de MA Arquitectura & Construcción.`
        : "Proyectos de interiorismo de MA Arquitectura & Construcción.",
      loaderData ? projectPath(loaderData) : "/interiores",
      loaderData?.image,
    ),
  component: InteriorDetail,
});

function InteriorDetail() {
  const project = Route.useLoaderData();
  return <ProjectDetail key={project.slug} project={project} />;
}
