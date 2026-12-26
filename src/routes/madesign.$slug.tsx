import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProjectDetail } from "@/components/architecture";
import { pageMeta, projectPath, projects } from "@/lib/portfolio";

export const Route = createFileRoute("/madesign/$slug")({
  loader: ({ params }) => {
    const project = projects.find(
      (candidate) => candidate.slug === params.slug && candidate.category === "MADesign",
    );
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) =>
    pageMeta(
      loaderData?.name ?? "Diseño no disponible",
      loaderData
        ? `Conocé ${loaderData.name}, una colección de diseño de MA Arquitectura & Construcción.`
        : "Proyectos de diseño de MA Arquitectura & Construcción.",
      loaderData ? projectPath(loaderData) : "/madesign",
      loaderData?.image,
    ),
  component: MADesignDetail,
});

function MADesignDetail() {
  const project = Route.useLoaderData();
  return <ProjectDetail key={project.slug} project={project} />;
}
