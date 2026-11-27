import { describe, expect, it } from "vitest";
import { projectsForCategory } from "@/lib/portfolio";
import { createConsultationLink } from "@/lib/contact";
describe("Portfolio collections", () => {
  it("lists the homes in the requested order with matching local images", () => {
    const homes = projectsForCategory("Viviendas");
    expect(homes.map((project) => project.name)).toEqual([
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
    expect(homes.every((project) => project.image.length > 0)).toBe(true);
  });
  it("lists the requested projects, interiors and design collection", () => {
    expect(projectsForCategory("Proyectos").map((project) => project.name)).toEqual([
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
  it("keeps a valid portfolio entry for the refacciones page", () => {
    expect(projectsForCategory("Refacciones").map((project) => project.slug)).toEqual([
      "refacciones-ampliaciones",
    ]);
  });
});
describe("Real contact destinations", () => {
  it("does not prepare a fake submission without a recipient", () => {
    expect(createConsultationLink("", { Nombre: "Ana" })).toBeNull();
  });
  it("prepares the provided real email with the consultation", () => {
    expect(createConsultationLink("estudio@example.com", { Nombre: "Ana" })).toBe(
      "mailto:estudio@example.com?subject=Consulta%20de%20proyecto%20%E2%80%94%20MA%20Arquitecta&body=Nombre%3A%20Ana",
    );
  });
});
