import { describe, expect, it } from "vitest";
import { projectsForCategory } from "@/lib/portfolio";
import { contactConfig, createWhatsAppConsultationLink } from "@/lib/contact";
describe("Portfolio collections", () => {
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
      "Lote 1079",
    ]);
    expect(projectsForCategory("Interiores").map((project) => project.name)).toEqual([
      "Cocinas",
      "Baños",
    ]);
    expect(projectsForCategory("MADesign").map((project) => project.name)).toEqual([
      "Lámparas de diseño",
    ]);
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
