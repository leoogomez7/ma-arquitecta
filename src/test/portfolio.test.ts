import { describe, expect, it } from "vitest";
import { projectsForCategory } from "@/lib/portfolio";
import { contactConfig, createWhatsAppConsultationLink } from "@/lib/contact";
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
  it("uses the supplied WhatsApp number and includes all completed consultation fields", () => {
    const link = createWhatsAppConsultationLink(contactConfig.whatsapp, {
      "Nombre y apellido": "Ana Pérez",
      Email: "ana@example.com",
      "Tipo de proyecto": "Vivienda nueva",
      Ubicación: "",
      Mensaje: "Quiero construir una casa",
    });

    expect(link).toContain("https://wa.me/5491136390201?text=");
    const message = decodeURIComponent(link!.split("?text=")[1]);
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
