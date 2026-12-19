import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, ContactSection } from "@/components/architecture";
import { pageMeta } from "@/lib/portfolio";
export const Route = createFileRoute("/contacto")({
  head: () =>
    pageMeta(
      "Contacto",
      "Contactá a MA Arquitectura & Construcción para conversar sobre tu proyecto de vivienda, obra, reforma o diseño de interiores.",
      "/contacto",
    ),
  component: ContactPage,
});
function ContactPage() {
  return (
    <SiteShell>
      <div className="inner-page">
        <ContactSection />
      </div>
    </SiteShell>
  );
}
