import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, StudioSection, ContactSection } from "@/components/architecture";
import { pageMeta } from "@/lib/portfolio";
export const Route = createFileRoute("/estudio")({
  head: () =>
    pageMeta(
      "El estudio",
      "La mirada de MA Arquitectura & Construcción: arquitectura, interiorismo y una forma sensible de pensar los espacios.",
    ),
  component: StudioPage,
});
function StudioPage() {
  return (
    <SiteShell>
      <div className="studio-page">
        <StudioSection full />
      </div>
      <ContactSection />
    </SiteShell>
  );
}
