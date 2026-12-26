import { describe, expect, it } from "vitest";
import { pageMeta, projectPath, projectsForCategory, siteOrigin } from "@/lib/portfolio";
import { contactConfig, createWhatsAppConsultationLink } from "@/lib/contact";
describe("Portfolio collections", () => {
  it("uses page-specific titles, descriptions and canonical URLs", () => {
    const meta = pageMeta("Nombre de la página", "Descripción", "/pagina");
    expect(meta.meta).toContainEqual({
      title: "Nombre de la página | MA Arquitectura & Construcción",
    });
    expect(meta.meta).toContainEqual({ name: "description", content: "Descripción" });
    expect(meta.links).toContainEqual({
      rel: "canonical",
      href: `${siteOrigin}/pagina`,
    });
  });
  it("uses the brand name as the homepage title", () => {
    const meta = pageMeta("Arquitectura & Construcción", "Descripción", "/");

    expect(meta.meta).toContainEqual({ title: "MA Arquitectura & Construcción" });
    expect(meta.meta).toContainEqual({
      property: "og:title",
      content: "MA Arquitectura & Construcción",
    });
  });
  it("lists all housing projects in the requested order with matching local images", () => {
    const projects = projectsForCategory("Proyectos");
    expect(projects.slice(0, 12).map((project) => project.name)).toEqual([
      "Lote 610",
      "Lote 629",
      "Lote 566",
      "Lote 31",
      "Lote 1191",
      "Lote 35",
      "Lote 558",
      "Lote 638",
      "Adrogué",
      "Longchamps",
      "José Mármol",
      "Fachada puesta en valor",
    ]);
    expect(projects.every((project) => project.image.length > 0)).toBe(true);
  });
  it("adds only the supplied surface, year and location data", () => {
    const homes = projectsForCategory("Proyectos");
    const detailsBySlug = Object.fromEntries(
      homes.filter((project) => project.details).map((project) => [project.slug, project.details]),
    );

    expect(detailsBySlug["lote-31"]).toMatchObject({ surface: "193 m2", year: "2021" });
    expect(detailsBySlug["lote-610"]).toMatchObject({ surface: "197 m2", year: "2022" });
    expect(detailsBySlug["lote-1191"]).toMatchObject({ surface: "194 m2", year: "2022" });
    expect(detailsBySlug["lote-638"]).toMatchObject({
      location: "Pte. Perón, Guernica",
      surface: "175 m2",
      year: "2022",
    });
    expect(detailsBySlug["lote-566"]).toMatchObject({ surface: "203 m2", year: "2021" });
    expect(detailsBySlug["lote-35"]).toMatchObject({ surface: "197 m2", year: "2021" });
    expect(detailsBySlug["lote-558"]).toMatchObject({ surface: "170 m2", year: "2020" });
    expect(detailsBySlug["lote-629"]).toMatchObject({ surface: "180 m2", year: "2019" });
    expect(detailsBySlug["jose-marmol"]).toMatchObject({ surface: "70 m2", year: "2021" });
    expect(detailsBySlug["longchamps"]).toMatchObject({ surface: "180 m2", year: "2018" });
    expect(detailsBySlug["adrogue"]).toMatchObject({
      location: "Adrogué",
      surface: "20 m2",
      year: "2025",
      typology: "Quincho",
    });
    expect(detailsBySlug["vivienda-caba"]).toMatchObject({ surface: "180 m2", year: "2026" });
    expect(detailsBySlug["fachada-puesta-en-valor"]).toMatchObject({
      location: "Burzaco",
      surface: "35 m2",
      year: "2026",
    });
    expect(detailsBySlug["lote-379"]).toMatchObject({
      surface: "150 m2",
      year: "2021",
      typology: "Vivienda unifamiliar",
    });
  });
  it("uses the supplied location and typology for every housing project", () => {
    const homes = projectsForCategory("Proyectos");

    expect(
      homes.every(
        (project) =>
          (project.details?.typology === "Vivienda unifamiliar" ||
            (project.slug === "adrogue" && project.details?.typology === "Quincho")) &&
          project.details.location !== undefined,
      ),
    ).toBe(true);
    expect(homes.find((project) => project.slug === "lote-610")?.details?.location).toBe(
      "San Vicente",
    );
    expect(homes.find((project) => project.slug === "lote-638")?.details?.location).toBe(
      "Pte. Perón, Guernica",
    );
    expect(homes.find((project) => project.slug === "longchamps")?.details?.location).toBe(
      "Longchamps",
    );
    expect(homes.find((project) => project.slug === "jose-marmol")?.details?.location).toBe(
      "José Mármol",
    );
    expect(homes.find((project) => project.slug === "vivienda-caba")?.details?.location).toBe(
      "CABA",
    );
  });
  it("stores supplied descriptions without inventing data for other projects", () => {
    const projects = projectsForCategory("Proyectos");
    const described = projects.filter((project) => project.details?.description);

    expect(described.map((project) => project.slug)).toEqual([
      "lote-610",
      "lote-629",
      "lote-566",
      "lote-31",
      "lote-1191",
      "lote-35",
      "lote-558",
      "lote-638",
      "adrogue",
      "longchamps",
      "jose-marmol",
      "vivienda-caba",
      "lote-379",
    ]);
  });
  it("lists the requested projects, interiors and design collection", () => {
    expect(projectsForCategory("Proyectos").map((project) => project.name)).toEqual([
      "Lote 610",
      "Lote 629",
      "Lote 566",
      "Lote 31",
      "Lote 1191",
      "Lote 35",
      "Lote 558",
      "Lote 638",
      "Adrogué",
      "Longchamps",
      "José Mármol",
      "Fachada puesta en valor",
      "Vivienda CABA",
      "Lote 379",
    ]);
    expect(projectsForCategory("Interiores").map((project) => project.name)).toEqual([
      "Cocinas",
      "Baños",
    ]);
    expect(projectsForCategory("MADesign").map((project) => project.name)).toEqual([
      "Lámparas de diseño",
    ]);
  });

  it("uses category-specific detail paths for interiors and MADesign", () => {
    expect(projectPath(projectsForCategory("Interiores")[0]!)).toBe("/interiores/cocinas");
    expect(projectPath(projectsForCategory("Interiores")[1]!)).toBe("/interiores/banos");
    expect(projectPath(projectsForCategory("MADesign")[0]!)).toBe("/madesign/lamparas-de-diseno");
  });

  it("orders requested images, removes the retired bathroom photo and keeps project videos", () => {
    const projectsBySlug = Object.fromEntries(
      projectsForCategory("Proyectos").map((project) => [project.slug, project]),
    );
    const interiors = projectsForCategory("Interiores");

    expect(projectsBySlug["lote-1191"]?.image).toContain("fachada%201191.jpeg");
    expect(projectsBySlug["lote-1191"]?.gallery).toEqual(
      expect.arrayContaining([
        expect.stringContaining("Copia-de-IMG_5887.jpg"),
        expect.stringContaining("IMG_5918.jpg"),
        expect.stringMatching(/\.mp4$/),
      ]),
    );
    expect(projectsBySlug["lote-31"]?.image).toContain("IMG_5868.jpg");
    expect(projectsBySlug["lote-31"]?.gallery).toEqual([
      expect.stringContaining("Lote%2031%20PA%20web.jpg"),
      expect.stringContaining("Lote%2031%20PB%20web.jpg"),
    ]);
    expect(projectsBySlug["lote-638"]?.image).toContain(
      "Fachada%20negra%20y%20piscina%20tranquila.png",
    );
    expect(projectsBySlug["lote-638"]?.gallery[0]).toContain("638.jpeg");
    expect(projectsBySlug["lote-379"]?.gallery[0]).toContain(
      "Comedor%20diagonal%20en%20planta%20arquitect%C3%B3nica.png",
    );
    expect(projectsBySlug["adrogue"]?.image).toContain("Barra%20de%20Hierro%20-%20Adrogue.jpg");
    expect(projectsBySlug["adrogue"]?.gallery[0]).toContain(
      "WhatsApp%20Image%202025-11-20%20at%2014.06.29.jpeg",
    );
    expect(projectsBySlug["longchamps"]?.image).toContain(
      "Casa%20entre%20%C3%A1rboles%20y%20paisaje.png",
    );
    expect(projectsBySlug["lote-610"]?.gallery).toContainEqual(expect.stringMatching(/\.mp4$/));
    expect(projectsBySlug["lote-638"]?.gallery).toContainEqual(expect.stringMatching(/\.mp4$/));
    expect(interiors.find((project) => project.slug === "banos")?.gallery).toHaveLength(0);
    expect(interiors.find((project) => project.slug === "banos")?.image).not.toContain(
      "20230731_122131.jpg",
    );
    expect(projectsForCategory("MADesign")[0]?.gallery).toHaveLength(2);
    expect(interiors.find((project) => project.slug === "cocinas")?.image).toContain(
      "Cocina%20+%20Isla(1).jpg",
    );
    expect(interiors.find((project) => project.slug === "cocinas")?.gallery[0]).toContain(
      "Cocina%20+%20isla.jpg",
    );
  });
});
describe("Real contact destinations", () => {
  it("uses the supplied WhatsApp number and includes all completed consultation fields", () => {
    const link = createWhatsAppConsultationLink(contactConfig.whatsapp, {
      "Nombre y apellido": "Ana Pérez",
      Email: "ana@example.com",
      "Tipo de proyecto": "Vivienda nueva",
      Ubicación: "",
      Mensaje: "Quiero construir una casa",
    });

    expect(link).toContain("https://wa.me/5491136390201?text=");
    const queryIndex = link?.indexOf("?text=");
    if (!link || queryIndex === undefined || queryIndex < 0) {
      throw new Error("El enlace de WhatsApp no contiene el parámetro text.");
    }
    const message = decodeURIComponent(link.slice(queryIndex + "?text=".length));
    expect(message).toContain("Nombre y apellido: Ana Pérez");
    expect(message).toContain("Email: ana@example.com");
    expect(message).toContain("Tipo de proyecto: Vivienda nueva");
    expect(message).toContain("Mensaje: Quiero construir una casa");
    expect(message).not.toContain("Ubicación:");
  });

  it("does not prepare a WhatsApp link without a recipient", () => {
    expect(createWhatsAppConsultationLink("", { Nombre: "Ana" })).toBeNull();
  });

  it("sets the requested Instagram profile", () => {
    expect(contactConfig.instagram).toBe("https://www.instagram.com/madesign.arq/");
  });
});
