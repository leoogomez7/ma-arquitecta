import logo from "@/assets/logo.png";
import fachadaPuestaEnValor from "@/assets/FACHADA PUESTA EN VALOR/Vivienda Azopardo.png";
import estudioPortrait from "@/assets/estudio.jpeg";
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
import longchampsPaisaje from "@/assets/LONGCHAMPS/Casa entre árboles y paisaje.png";
import lote1191 from "@/assets/LOTE 1191 SC/fachada 1191.jpeg";
import lote1191OtraVista from "@/assets/LOTE 1191 SC/Copia-de-IMG_5887.jpg";
import lote1191ContraFachada from "@/assets/LOTE 1191 SC/IMG_5918.jpg";
import lote1191Video from "@/assets/LOTE 1191 SC/20230809_125317.mp4";
import lote31Fachada from "@/assets/LOTE 31 SC/IMG_5868.jpg";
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
import lote610Video from "@/assets/LOTE 610 SC/20230816_122935.mp4";
import lote629 from "@/assets/LOTE 629 SC/fachada 629.jpeg";
import lote629Perspectiva from "@/assets/LOTE 629 SC/Lote  629 SCL 2.jpg";
import lote629Plano from "@/assets/LOTE 629 SC/Plano arquitectónico con césped y laguna suaves.png";
import lote638 from "@/assets/LOTE 638 HS/638.jpeg";
import lote638Exterior from "@/assets/LOTE 638 HS/20231109_153754.jpg";
import lote638Interior from "@/assets/LOTE 638 HS/20231109_154005.jpg";
import lote638Perspectiva from "@/assets/LOTE 638 HS/Araujo_o.jpg";
import lote638Video from "@/assets/LOTE 638 HS/20230928_134747.mp4";
import lote638FachadaNegra from "@/assets/LOTE 638 HS/Fachada negra y piscina tranquila.png";
import lamparaCristal from "@/assets/Madesign/Lampara cristal.jpg";
import lamparaOjal from "@/assets/Madesign/Lampara ojal.jpg";
import lamparasJapandi from "@/assets/Madesign/Lamparas Japandi.jpg";
import adrogueBarra from "@/assets/OBRA ADROGUE/Barra de Hierro - Adrogue.jpg";
import adrogueObra from "@/assets/OBRA ADROGUE/WhatsApp Image 2025-11-20 at 14.06.29.jpeg";
import viviendaCaba from "@/assets/PROYECTO CABA/11-11.png";
import lote379 from "@/assets/PROYECTO SL/lote 379 vista lateral izquierda.jpg";
import lote379Comedor from "@/assets/PROYECTO SL/Comedor diagonal en planta arquitectónica.png";

export { lote610 as heroImage, estudioPortrait as studioImage };

export type ProjectCategory = "Proyectos" | "Interiores" | "MADesign";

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

const projectEntries: Project[] = [
  {
    slug: "lote-610",
    name: "Lote 610",
    category: "Proyectos",
    image: lote610,
    gallery: [lote610Interior, lote610Construccion, lote610Video],
    details: {
      surface: "197 m2",
      year: "2022",
      description:
        "Implantada sobre un terreno con borde a la laguna, la vivienda fue diseñada a partir de la premisa de potenciar las visuales hacia el paisaje, generando una conexión entre la arquitectura y su entorno natural.\n\nEl proyecto se desarrolla en dos plantas, estableciendo una relación entre los espacios interiores y exteriores. La piscina de borde infinito genera una continuidad visual con la laguna, integrándose de manera armónica con el paisaje. En planta alta, una amplia terraza invita a la contemplación del entorno y al disfrute de los atardeceres.\n\nCada ambiente fue diseñado en respuesta a las necesidades y al estilo de vida de sus propietarios, priorizando la funcionalidad, el confort, la iluminación natural y el aprovechamiento de las visuales.\n\nLa propuesta arquitectónica busca alcanzar un equilibrio entre espacialidad, materialidad y naturaleza, dando lugar a una vivienda de identidad propia, donde el paisaje se convierte en el protagonista del proyecto.",
    },
  },
  {
    slug: "lote-629",
    name: "Lote 629",
    category: "Proyectos",
    image: lote629,
    gallery: [lote629Perspectiva, lote629Plano],
    details: {
      surface: "180 m2",
      year: "2019",
      description:
        "Vivienda de estilo campo, diseñada a partir de su relación con la naturaleza y las visuales del entorno. Su morfología en abanico responde a la geometría del terreno, abriéndose hacia la laguna y la piscina, y potenciando la conexión con el paisaje.\n\nEl programa se resuelve en una única planta, integrada por dos habitaciones, una suite, un estudio, un área social y una amplia galería que articula los espacios interiores con el exterior.\n\nLa propuesta arquitectónica conjuga funcionalidad, confort y calidez, logrando una integración armónica con el entorno natural.",
    },
  },
  {
    slug: "lote-566",
    name: "Lote 566",
    category: "Proyectos",
    image: lote566,
    gallery: [lote566Interior, lote566Construccion],
    details: {
      surface: "203 m2",
      year: "2021",
      description:
        "La propuesta arquitectónica parte de un concepto minimalista, caracterizado por líneas puras, amplios ventanales y detalles en madera que aportan calidez y equilibrio a la composición.\n\nLa vivienda se desarrolla en dos plantas. En planta baja se ubica el área social, diseñada bajo un concepto abierto e integrado, en conexión directa con la galería, generando una continuidad espacial entre el interior y el exterior.\n\nEn planta alta se desarrolla el área privada, compuesta por dos dormitorios, una suite y una amplia terraza apergolada, que invita al descanso y al disfrute del entorno.\n\nEl proyecto conjuga simplicidad, funcionalidad y calidez, priorizando la iluminación natural y la calidad espacial.",
    },
  },
  {
    slug: "lote-31",
    name: "Lote 31",
    category: "Proyectos",
    image: lote31Fachada,
    gallery: [lote31PlantaAlta, lote31PlantaBaja],
    details: {
      surface: "193 m2",
      year: "2021",
      description:
        "Diseñada como una vivienda de fin de semana, la propuesta arquitectónica responde a las necesidades de sus propietarios, priorizando la calma, el descanso y el disfrute de cada espacio.\n\nLa vivienda se desarrolla en dos plantas. En planta baja se ubica el área social, en conexión directa con la galería y el jardín, mientras que la suite se dispone en un sector independiente, privilegiando la intimidad.\n\nEn planta alta se encuentran dos dormitorios y una amplia terraza, pensada como un espacio de contemplación y disfrute de los atardeceres.\n\nEl proyecto conjuga funcionalidad, confort y conexión con la naturaleza, dando lugar a una arquitectura pensada para desconectarse de la rutina y disfrutar del tiempo compartido.",
    },
  },
  {
    slug: "lote-1191",
    name: "Lote 1191",
    category: "Proyectos",
    image: lote1191,
    gallery: [lote1191OtraVista, lote1191ContraFachada, lote1191Video],
    details: {
      surface: "194 m2",
      year: "2022",
      description:
        "El proyecto se desarrolla en dos plantas, diferenciando las áreas sociales de las privadas.\n\nEn planta baja, el área social se caracteriza por la amplitud espacial y los grandes ventanales, que permiten una integración fluida entre el interior y el exterior, favoreciendo el ingreso de luz natural y la apertura hacia el paisaje. El muelle privado se convierte en un espacio de encuentro con la naturaleza, invitando a disfrutar de la tranquilidad del entorno y la calidez de cada atardecer.\n\nEn planta alta se desarrolla el área privada, donde todas las habitaciones cuentan con terrazas y visuales directas hacia la laguna, privilegiando la intimidad, el confort y la contemplación del paisaje.\n\nEl resultado es una vivienda donde la arquitectura trasciende sus límites físicos, incorporando la naturaleza como parte esencial de la experiencia de habitar.",
    },
  },
  {
    slug: "lote-35",
    name: "Lote 35",
    category: "Proyectos",
    image: lote35Fachada,
    gallery: [lote35Implantacion],
    details: {
      surface: "197 m2",
      year: "2021",
      description:
        "La propuesta arquitectónica se define a partir de dos volúmenes, uno de ellos girado estratégicamente para optimizar el asoleamiento y favorecer el ingreso de luz natural, generando una composición dinámica y de carácter propio.\n\nLa vivienda se desarrolla en dos plantas. En planta baja se ubican el estudio, un dormitorio de huéspedes y el área social, en estrecha vinculación con la galería y la piscina, potenciando la integración interior-exterior.\n\nEn planta alta se desarrolla el área privada, compuesta por una habitación y una suite con balcón, concebido como un espacio de contemplación y disfrute de los atardeceres.\n\nEl proyecto conjuga morfología, orientación y funcionalidad, logrando espacios que privilegian el confort y la calidad espacial.",
    },
  },
  {
    slug: "lote-558",
    name: "Lote 558",
    category: "Proyectos",
    image: lote558Fachada,
    gallery: [lote558, lote558Estructura, lote558Interior],
    details: {
      surface: "170 m2",
      year: "2020",
      description:
        "La propuesta arquitectónica explora el juego entre las líneas puras y las diagonales, rompiendo con la ortogonalidad tradicional para generar una composición dinámica y de marcada identidad volumétrica.\n\nLa vivienda se desarrolla en una única planta, compuesta por dos habitaciones, una suite y un área social que se integra con la galería y la piscina, favoreciendo la continuidad espacial entre el interior y el exterior.\n\nEl proyecto conjuga geometría, funcionalidad y confort, dando lugar a una arquitectura contemporánea de carácter propio.",
    },
  },
  {
    slug: "lote-638",
    name: "Lote 638",
    category: "Proyectos",
    image: lote638FachadaNegra,
    gallery: [lote638, lote638Exterior, lote638Interior, lote638Perspectiva, lote638Video],
    details: {
      location: "Pte. Perón, Guernica",
      surface: "175 m2",
      year: "2022",
      description:
        "La propuesta arquitectónica se diseñó a partir del aprovechamiento del asoleamiento, incorporando líneas diagonales y un volumen cúbico de mayor altura que jerarquiza la fachada y otorga identidad al proyecto.\n\nEn este volumen se desarrolla el área privada, compuesta por un dormitorio, una suite y un estudio. El área social se plantea bajo un concepto abierto e integrado, con amplios ventanales de piso a techo que favorecen el ingreso de luz natural y desdibujan los límites entre el interior y el exterior, generando una continuidad espacial hacia la piscina y el entorno natural.\n\nEl proyecto conjuga geometría, funcionalidad y luminosidad, logrando una arquitectura contemporánea en permanente diálogo con la naturaleza.",
    },
  },
  {
    slug: "adrogue",
    name: "Adrogué",
    category: "Proyectos",
    image: adrogueBarra,
    gallery: [adrogueObra],
    details: {
      location: "Adrogué",
      surface: "20 m2",
      year: "2025",
      typology: "Quincho",
      description:
        "Se pensó en un espacio de recreación con estructura de hierro negro y una barra de madera de eucalipto, junto a un área de servicio.",
    },
  },
  {
    slug: "longchamps",
    name: "Longchamps",
    category: "Proyectos",
    image: longchampsPaisaje,
    gallery: [longchampsEstructura],
    details: {
      surface: "180 m2",
      year: "2018",
      description:
        "Una arquitectura pensada desde el asoleamiento. La búsqueda culminó en una linealidad diagonal hacia la mejor orientación, para que cada espacio reciba luz de forma natural. Una casa sustentable realizada en Steel Frame con vidrios DVH, aislación acústica y térmica, altamente confortable para el habitar de la familia.\n\nEsta vivienda fue destacada por el Colegio de Técnicos de la Provincia de Buenos Aires y publicada en la Revista Espacio & Confort.",
    },
  },
  {
    slug: "jose-marmol",
    name: "José Mármol",
    category: "Proyectos",
    image: joseMarmolFachada,
    gallery: [joseMarmolContrafachada, joseMarmolLateral],
    details: {
      surface: "70 m2",
      year: "2021",
      description:
        "El proyecto de ampliación surge de la necesidad de adaptar la vivienda existente a los requerimientos de una familia numerosa, buscando una integración armónica tanto funcional como espacial.\n\nLa propuesta incorpora tres dormitorios, un área de servicio destinada al lavadero y un patio con deck, pensado como un espacio de encuentro, descanso y disfrute al aire libre.\n\nLa intervención prioriza la funcionalidad, el confort y la continuidad arquitectónica con la vivienda existente, respondiendo a las nuevas necesidades de sus propietarios.",
    },
  },
  {
    slug: "fachada-puesta-en-valor",
    name: "Fachada puesta en valor",
    category: "Proyectos",
    image: fachadaPuestaEnValor,
    gallery: [fachadaPuestaEnValorInterior, fachadaPuestaEnValorExterior],
    details: {
      location: "Burzaco",
      surface: "35 m2",
      year: "2026",
    },
  },
  {
    slug: "vivienda-caba",
    name: "Vivienda CABA",
    category: "Proyectos",
    image: viviendaCaba,
    gallery: [],
    details: {
      surface: "180 m2",
      year: "2026",
      description:
        "Vivienda entre medianeras, organizada en torno a un patio central que favorece el ingreso de luz natural y la ventilación de los ambientes, incorporando una cochera pasante.\n\nEl proyecto se desarrolla en tres plantas. En planta baja se ubica el área social, pensada bajo un concepto abierto e integrado, en vinculación con el patio.\n\nEn el primer piso se desarrolla el área privada, compuesta por cuatro dormitorios y un balcón hacia el frente. En el segundo piso se encuentra el salón de usos múltiples (SUM), en conexión con una amplia terraza apergolada, pensada para el encuentro y el disfrute al aire libre.\n\nLa propuesta arquitectónica busca optimizar el aprovechamiento del terreno, conjugando funcionalidad, luminosidad y calidad espacial dentro del entorno urbano.",
    },
  },
  {
    slug: "lote-379",
    name: "Lote 379",
    category: "Proyectos",
    image: lote379,
    gallery: [lote379Comedor],
    details: {
      surface: "150 m2",
      year: "2021",
      typology: "Vivienda unifamiliar",
      description:
        "Este proyecto fue concebido para una pareja que decidió dejar atrás el ritmo de la ciudad y comenzar una nueva etapa en contacto con la naturaleza, buscando un lugar cálido, tranquilo y confortable.\n\nLa vivienda se desarrolla íntegramente en una planta y cuenta con dos dormitorios, uno de ellos en suite. El área social integra la cocina y el comedor en un espacio abierto, en conexión directa con la galería y la piscina.\n\nEl diseño busca generar una relación fluida entre el interior y el exterior, privilegiando el confort y el disfrute cotidiano del entorno natural.",
    },
  },
  {
    slug: "cocinas",
    name: "Cocinas",
    category: "Interiores",
    image: cocinaIslaDetalle,
    gallery: [cocinaIsla, cocinaFincas, cocinaSolano, organizadorInterior],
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
];

const projectLocationOverrides: Record<string, string> = {
  longchamps: "Longchamps",
  "jose-marmol": "José Mármol",
  "vivienda-caba": "CABA",
};

export const projects = projectEntries.map((project) => {
  if (project.category !== "Proyectos") return project;

  return {
    ...project,
    details: {
      ...project.details,
      location:
        project.details?.location ?? projectLocationOverrides[project.slug] ?? "San Vicente",
      typology: project.details?.typology ?? "Vivienda unifamiliar",
    },
  };
});

export const projectsForCategory = (category: ProjectCategory) =>
  projects.filter((project) => project.category === category);

export const projectDetailRoute = (
  project: Project,
): "/proyectos/$slug" | "/interiores/$slug" | "/madesign/$slug" => {
  switch (project.category) {
    case "Interiores":
      return "/interiores/$slug";
    case "MADesign":
      return "/madesign/$slug";
    default:
      return "/proyectos/$slug";
  }
};

export const projectPath = (project: Project) => {
  const categoryPath: Record<ProjectCategory, string> = {
    Proyectos: "proyectos",
    Interiores: "interiores",
    MADesign: "madesign",
  };
  return `/${categoryPath[project.category]}/${project.slug}`;
};

export const siteOrigin = "https://www.madesignarq.com.ar";

export const pageMeta = (
  title: string,
  description: string,
  pathname: string,
  socialImage = logo,
) => {
  const pageTitle =
    pathname === "/"
      ? "MA Arquitectura & Construcción"
      : `${title} | MA Arquitectura & Construcción`;
  const canonicalUrl = new URL(pathname, siteOrigin).toString();
  const socialImageUrl = new URL(socialImage, siteOrigin).toString();
  return {
    meta: [
      { title: pageTitle },
      { name: "description", content: description },
      { property: "og:site_name", content: "MA Arquitectura & Construcción" },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl },
      { property: "og:image", content: socialImageUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: socialImageUrl },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
  };
};
