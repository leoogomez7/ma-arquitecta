import { createFileRoute } from "@tanstack/react-router";
import {
  SiteShell,
  Hero,
  StudioSection,
  ProjectsSection,
  ContactSection,
  GoogleReviewsSection,
} from "@/components/architecture";
import { pageMeta } from "@/lib/portfolio";

export const Route = createFileRoute("/")({
  head: () =>
    pageMeta(
      "Arquitectura & Construcción",
      "Estudio de arquitectura y construcción. Diseñamos viviendas, espacios interiores y proyectos con identidad, funcionalidad y atención al detalle.",
      "/",
    ),
  component: Index,
});
function Index() {
  return (
    <>
      <SiteShell>
        <Hero />
        <StudioSection />
        <ProjectsSection />
        <ContactSection />
      </SiteShell>
      <GoogleReviewsSection />
    </>
  );
}
