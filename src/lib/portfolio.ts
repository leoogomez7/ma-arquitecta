import fachadaPuestaEnValor from "@/assets/FACHADA PUESTA EN VALOR/Vivienda Azopardo.png";
import fachadaPuestaEnValorInterior from "@/assets/FACHADA PUESTA EN VALOR/IMG-20240503-WA0015.jpg";
import fachadaPuestaEnValorExterior from "@/assets/FACHADA PUESTA EN VALOR/IMG_20240628_180121_273.jpg";
import banoLucarna from "@/assets/INTERIORES/Baño lucarna.jpg";
import cocinaIsla from "@/assets/INTERIORES/Cocina + isla.jpg";
import cocinaIslaDetalle from "@/assets/INTERIORES/Cocina + Isla(1).jpg";
import cocinaFincas from "@/assets/INTERIORES/Cocina vivienda Fincas.jpg";
import cocinaSolano from "@/assets/INTERIORES/Cocina Vivienda S.F Solano.jpg";
import organizadorInterior from "@/assets/INTERIORES/Torre - organizador.jpg";
import joseMarmolContrafachada from "@/assets/JOSE MARMOL/Contrafachada Jose marmol.jpg";
import joseMarmolFachada from "@/assets/JOSE MARMOL/Fachada Jose marmol.jpg";
import joseMarmolLateral from "@/assets/JOSE MARMOL/vista lateral izquierda Jose marmol.jpg";
import longchampsEstructura from "@/assets/LONGCHAMPS/estructura.jpg";
import longchampsFachada from "@/assets/LONGCHAMPS/Longchamps.jpg";
import lote1191 from "@/assets/LOTE 1191 SC/fachada 1191.jpeg";
import lote31PlantaAlta from "@/assets/LOTE 31 SC/Lote 31 PA web.jpg";
import lote31PlantaBaja from "@/assets/LOTE 31 SC/Lote 31 PB web.jpg";
import lote35Implantacion from "@/assets/LOTE 35 SC/Implantacion.png";
import lote35Fachada from "@/assets/LOTE 35 SC/Fachada_.png";
import lote558 from "@/assets/LOTE 558 SC/558.jpeg";
import lote558Estructura from "@/assets/LOTE 558 SC/Estructura.jpg";
import lote558Fachada from "@/assets/LOTE 558 SC/fachada 558.jpeg";
import lote558Interior from "@/assets/LOTE 558 SC/WhatsApp Image 2023-03-24 at 15.18.29 (4).jpeg";
import lote566 from "@/assets/LOTE 566 SC/fachada 566.jpeg";
import lote566Interior from "@/assets/LOTE 566 SC/WhatsApp Image 2022-03-04 at 10.16.33 AM.jpeg";
import lote566Construccion from "@/assets/LOTE 566 SC/20210623_163125.jpg";
import lote610 from "@/assets/LOTE 610 SC/fachada 610.jpg";
import lote610Interior from "@/assets/LOTE 610 SC/WhatsApp Image 2023-04-25 at 10.48.35.jpeg";
import lote610Construccion from "@/assets/LOTE 610 SC/IMG_20240103_113309.jpg";
import lote629 from "@/assets/LOTE 629 SC/fachada 629.jpeg";
import lote629Perspectiva from "@/assets/LOTE 629 SC/Lote  629 SCL 2.jpg";
import lote629Plano from "@/assets/LOTE 629 SC/Plano arquitectónico con césped y laguna suaves.png";
import lote638 from "@/assets/LOTE 638 HS/638.jpeg";
import lote638Exterior from "@/assets/LOTE 638 HS/20231109_153754.jpg";
import lote638Interior from "@/assets/LOTE 638 HS/20231109_154005.jpg";
import lote638Perspectiva from "@/assets/LOTE 638 HS/Araujo_o.jpg";
import lamparaCristal from "@/assets/Madesign/Lampara cristal.jpg";
import lamparaOjal from "@/assets/Madesign/Lampara ojal.jpg";
import lamparasJapandi from "@/assets/Madesign/Lamparas Japandi.jpg";
import adrogueBarra from "@/assets/OBRA ADROGUE/Barra de Hierro - Adrogue.jpg";
import adrogueObra from "@/assets/OBRA ADROGUE/WhatsApp Image 2025-11-20 at 14.06.29.jpeg";
import viviendaCaba from "@/assets/PROYECTO CABA/11-11.png";
import lote1079 from "@/assets/PROYECTO SL/lote 379 vista lateral izquierda.jpg";

export { lote610 as heroImage, cocinaIsla as studioImage, fachadaPuestaEnValor as renovationImage };

export type ProjectCategory = "Viviendas" | "Proyectos" | "Refacciones" | "Interiores" | "MADesign";

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  image: string;
  gallery: string[];
  details?: {
    location?: string;
    surface?: string;
    year?: string;
    typology?: string;
    description?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "lote-610",
    name: "Lote 610",
    category: "Viviendas",
    image: lote610,
    gallery: [lote610Interior, lote610Construccion],
  },
  {
    slug: "lote-629",
    name: "Lote 629",
    category: "Viviendas",
    image: lote629,
    gallery: [lote629Perspectiva, lote629Plano],
  },
  {
    slug: "lote-566",
    name: "Lote 566",
    category: "Viviendas",
    image: lote566,
    gallery: [lote566Interior, lote566Construccion],
  },
  {
    slug: "lote-31",
    name: "Lote 31",
    category: "Viviendas",
    image: lote31PlantaBaja,
    gallery: [lote31PlantaAlta],
  },
  {
    slug: "lote-1191",
    name: "Lote 1191",
    category: "Viviendas",
    image: lote1191,
    gallery: [],
  },
  {
    slug: "lote-35",
    name: "Lote 35",
    category: "Viviendas",
    image: lote35Fachada,
    gallery: [lote35Implantacion],
  },
  {
    slug: "lote-558",
    name: "Lote 558",
    category: "Viviendas",
    image: lote558Fachada,
    gallery: [lote558, lote558Estructura, lote558Interior],
  },
  {
    slug: "lote-638",
    name: "Lote 638",
    category: "Viviendas",
    image: lote638,
    gallery: [lote638Exterior, lote638Interior, lote638Perspectiva],
  },
  {
    slug: "adrogue",
    name: "Adrogué",
    category: "Viviendas",
    image: adrogueObra,
    gallery: [adrogueBarra],
  },
  {
    slug: "longchamps",
    name: "Longchamps",
    category: "Viviendas",
    image: longchampsFachada,
    gallery: [longchampsEstructura],
  },
  {
    slug: "jose-marmol",
    name: "José Mármol",
    category: "Viviendas",
    image: joseMarmolFachada,
    gallery: [joseMarmolContrafachada, joseMarmolLateral],
  },
  {
    slug: "fachada-puesta-en-valor",
    name: "Fachada puesta en valor",
    category: "Viviendas",
    image: fachadaPuestaEnValor,
    gallery: [fachadaPuestaEnValorInterior, fachadaPuestaEnValorExterior],
  },
  {
    slug: "vivienda-caba",
    name: "Vivienda CABA",
    category: "Proyectos",
    image: viviendaCaba,
    gallery: [],
  },
  {
    slug: "lote-1079",
    name: "Lote 1079",
    category: "Proyectos",
    image: lote1079,
    gallery: [],
  },
  {
    slug: "cocinas",
    name: "Cocinas",
    category: "Interiores",
    image: cocinaIsla,
    gallery: [cocinaIslaDetalle, cocinaFincas, cocinaSolano, organizadorInterior],
  },
  {
    slug: "banos",
    name: "Baños",
    category: "Interiores",
    image: banoLucarna,
    gallery: [],
  },
  {
    slug: "lamparas-de-diseno",
    name: "Lámparas de diseño",
    category: "MADesign",
    image: lamparasJapandi,
    gallery: [lamparaCristal, lamparaOjal],
  },
  {
    slug: "refacciones-ampliaciones",
    name: "Refacciones y ampliaciones",
    category: "Refacciones",
    image: fachadaPuestaEnValor,
    gallery: [fachadaPuestaEnValorInterior, fachadaPuestaEnValorExterior],
  },
];

export const projectsForCategory = (category: ProjectCategory) =>
  projects.filter((project) => project.category === category);

export const pageMeta = (title: string, description: string) => ({
  meta: [
    { title: `${title} | MA Arquitecta` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | MA Arquitecta` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
