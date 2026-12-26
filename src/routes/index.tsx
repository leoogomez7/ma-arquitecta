import { createFileRoute } from "@tanstack/react-router";
import {
  SiteShell,
  Hero,
  StudioSection,
  ProjectsSection,
  ContactSection,
} from "@/components/architecture";
import logo from "../assets/LOGO 2025.png";
import { pageMeta, siteOrigin } from "@/lib/portfolio";

export const Route = createFileRoute("/")({
  head: () => {
    const metadata = pageMeta(
      "Arquitectura & Construcción",
      "Estudio de arquitectura y construcción. Diseñamos viviendas, espacios interiores y proyectos con identidad, funcionalidad y atención al detalle.",
      "/",
    );
    const logoUrl = new URL(logo, siteOrigin).toString();

    return {
      ...metadata,
      meta: [
        ...metadata.meta,
        { property: "og:site_name", content: "MA Arquitectura & Construcción" },
        { property: "og:image", content: logoUrl },
        { name: "twitter:image", content: logoUrl },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "MA Arquitectura & Construcción",
            url: siteOrigin,
          }),
        },
      ],
    };
  },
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
    </>
  );
}
