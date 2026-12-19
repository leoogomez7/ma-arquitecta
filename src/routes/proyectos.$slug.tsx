import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProjectDetail } from "@/components/architecture";
import { projects, pageMeta } from "@/lib/portfolio";
export const Route = createFileRoute("/proyectos/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) =>
    pageMeta(
      loaderData?.name ?? "Proyecto no disponible",
      loaderData
        ? `Conocé ${loaderData.name}, un proyecto de arquitectura de MA Arquitectura & Construcción${loaderData.details?.location ? ` en ${loaderData.details.location}` : ""}.`
        : "Proyectos de arquitectura y construcción de MA Arquitectura & Construcción.",
      loaderData ? `/proyectos/${loaderData.slug}` : "/proyectos",
    ),
  component: Detail,
});
function Detail() {
  const project = Route.useLoaderData();
  return <ProjectDetail key={project.slug} project={project} />;
}
