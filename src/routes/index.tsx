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
      "MA Arquitectura & Construcción. Espacios que inspiran. Arquitectura que trasciende. Proyectos e interiorismo con identidad.",
    ),
  component: Index,
});
function Index() {
  return (
    <SiteShell>
      <Hero />
      <StudioSection />
      <ProjectsSection />
      <ContactSection />
      <GoogleReviewsSection />
    </SiteShell>
  );
}
