import {
  useEffect,
  useRef,
  useState,
  type ImgHTMLAttributes,
  type ReactEventHandler,
  type ReactNode,
} from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  Menu,
  X,
  Instagram,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ZoomIn,
  Mail,
  Star,
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import logo from "@/assets/LOGO 2025.png";
import {
  projectsForCategory,
  projectDetailRoute,
  projectPath,
  heroImage,
  studioImage,
  type Project,
  type ProjectCategory,
} from "@/lib/portfolio";
import { contactConfig, createWhatsAppConsultationLink } from "@/lib/contact";

type NavTo = "/" | "/estudio" | "/proyectos" | "/interiores" | "/madesign" | "/contacto";
type NavItem = { label: string; to: NavTo; category?: ProjectCategory };

const nav: NavItem[] = [
  { label: "INICIO", to: "/" },
  { label: "ESTUDIO", to: "/estudio" },
  { label: "PROYECTOS", to: "/proyectos", category: "Proyectos" },
  { label: "INTERIORES", to: "/interiores", category: "Interiores" },
  { label: "MADesign", to: "/madesign", category: "MADesign" },
  { label: "CONTACTO", to: "/contacto" },
];

function categoryLinkIsActive(category: ProjectCategory, pathname: string) {
  return projectsForCategory(category).some((project) => pathname === projectPath(project));
}

function isVideoMedia(media: string) {
  return /\.(mp4|webm|mov)(?:$|[?#])/i.test(media);
}

function isHeicMedia(media: string) {
  return /\.heic(?:$|[?#])/i.test(media);
}

function PortfolioImage({ src, alt, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const [convertedSrc, setConvertedSrc] = useState<string | null>(null);
  const [conversionFailed, setConversionFailed] = useState(false);

  useEffect(
    () => () => {
      if (convertedSrc) URL.revokeObjectURL(convertedSrc);
    },
    [convertedSrc],
  );

  const handleError: ReactEventHandler<HTMLImageElement> = async (event) => {
    props.onError?.(event);
    if (!src || !isHeicMedia(src) || convertedSrc || conversionFailed) return;

    try {
      const response = await fetch(src);
      if (!response.ok) throw new Error(`No se pudo leer la imagen HEIC: ${response.status}`);
      const { default: heic2any } = await import("heic2any");
      const converted = await heic2any({
        blob: await response.blob(),
        toType: "image/jpeg",
        quality: 0.9,
      });
      const jpeg = Array.isArray(converted) ? converted[0] : converted;
      if (!jpeg) throw new Error("La conversión HEIC no generó una imagen.");
      setConvertedSrc(URL.createObjectURL(jpeg));
    } catch (error) {
      console.error("No se pudo convertir una imagen HEIC del portfolio.", error);
      setConversionFailed(true);
    }
  };

  return (
    <img
      {...props}
      src={convertedSrc ?? src}
      alt={conversionFailed ? `${alt ?? ""} (no disponible)` : alt}
      onError={handleError}
    />
  );
}

function navItemIsActive(item: NavItem, pathname: string) {
  return (
    pathname === item.to ||
    (item.category !== undefined && categoryLinkIsActive(item.category, pathname))
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduced ? 0.01 : 0.75, delay }}
    >
      {children}
    </motion.div>
  );
}

function Brand() {
  return (
    <Link to="/" className="brand" aria-label="MA Arquitectura & Construcción — Inicio">
      <img src={logo} alt="Logo MA Arquitectura & Construcción" width={68} height={68} />
      <span className="brand-name">
        MA<span className="brand-sub">Arquitectura & Construcción</span>
      </span>
    </Link>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.4-4.8a8.5 8.5 0 1 1 16.1-4.1Z" />
      <path d="M8 7.5c-.8.7-.7 2 .2 3.7 1.2 2.3 3.4 4 5.4 4.2 1.1.1 2-.6 2.1-1.5l-2.5-1.2-1 1c-1.4-.7-2.6-1.8-3.3-3.2l.9-.9L8.8 7.4Z" />
    </svg>
  );
}

export function SiteShell({
  children,
  compactFooter = false,
}: {
  children: ReactNode;
  compactFooter?: boolean;
}) {
  const pathname = useLocation({ select: (l) => l.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [openCategory, setOpenCategory] = useState<ProjectCategory | null>(null);
  const [missing, setMissing] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 45);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    setMenu(false);
    setOpenCategory(null);
  }, [pathname]);
  useEffect(() => {
    if (!menu) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", close);
    };
  }, [menu]);
  useEffect(() => {
    if (!openCategory || menu) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target))
        setOpenCategory(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenCategory(null);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menu, openCategory]);
  const activeCategory = nav.find((item) => item.category === openCategory);
  const social = (kind: "WhatsApp" | "Instagram") => {
    const value = kind === "WhatsApp" ? contactConfig.whatsapp : contactConfig.instagram;
    if (value)
      window.open(
        kind === "WhatsApp" ? `https://wa.me/${value}` : value,
        "_blank",
        "noopener,noreferrer",
      );
    else setMissing(kind);
  };
  return (
    <>
      <header className={`site-header ${scrolled || pathname !== "/" || menu ? "scrolled" : ""}`}>
        <div className="page-width header-inner">
          <Brand />
          <nav ref={navRef} className="desktop-nav" aria-label="Navegación principal">
            {nav.map((n) => {
              if (n.category) {
                const category = n.category;
                return (
                  <button
                    key={n.to}
                    type="button"
                    className={`nav-trigger ${navItemIsActive(n, pathname) ? "active" : ""}`}
                    aria-expanded={openCategory === category}
                    aria-controls={`nav-panel-${category}`}
                    onClick={() => setOpenCategory(openCategory === category ? null : category)}
                  >
                    {n.label}
                    <ChevronDown size={12} aria-hidden="true" />
                  </button>
                );
              }
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`${pathname === n.to ? "active " : ""}${n.to === "/contacto" ? "contact-nav" : ""}`}
                >
                  {n.label}
                </Link>
              );
            })}
            <AnimatePresence>
              {activeCategory?.category && (
                <motion.div
                  id={`nav-panel-${activeCategory.category}`}
                  className="nav-panel"
                  initial={{ opacity: 0, y: reducedMotion ? 0 : -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reducedMotion ? 0 : -8 }}
                  transition={{ duration: reducedMotion ? 0.01 : 0.18 }}
                >
                  <div className="nav-panel-heading">
                    <span>{activeCategory.label}</span>
                    <Link
                      to={activeCategory.to}
                      onClick={() => setOpenCategory(null)}
                      className="nav-panel-all"
                    >
                      VER COLECCIÓN <ArrowUpRight size={13} />
                    </Link>
                  </div>
                  <div className="nav-panel-items">
                    {projectsForCategory(activeCategory.category).map((project) => (
                      <Link
                        key={project.slug}
                        to={projectDetailRoute(project)}
                        params={{ slug: project.slug }}
                        onClick={() => setOpenCategory(null)}
                        className="nav-panel-item"
                      >
                        {project.name}
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </nav>
          <Button
            variant="editorial"
            size="icon"
            className="mobile-toggle"
            aria-label={menu ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menu}
            onClick={() => {
              setMenu(!menu);
              setOpenCategory(null);
            }}
          >
            {menu ? <X /> : <Menu />}
          </Button>
        </div>
      </header>
      <AnimatePresence>
        {menu && (
          <motion.nav
            className="mobile-menu"
            aria-label="Navegación móvil"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
          >
            {nav.map((n, i) => {
              const category = n.category ?? null;
              const isActive = navItemIsActive(n, pathname);
              return (
                <motion.div
                  key={n.to}
                  className="mobile-nav-item"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {category ? (
                    <>
                      <button
                        type="button"
                        className={`mobile-nav-trigger ${isActive ? "active" : ""}`}
                        aria-expanded={openCategory === category}
                        aria-controls={`mobile-panel-${category}`}
                        onClick={() => setOpenCategory(openCategory === category ? null : category)}
                      >
                        {n.label}
                        <ChevronDown size={22} aria-hidden="true" />
                      </button>
                      <AnimatePresence initial={false}>
                        {openCategory === category && (
                          <motion.div
                            id={`mobile-panel-${category}`}
                            className="mobile-submenu"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: reducedMotion ? 0.01 : 0.2 }}
                          >
                            <Link
                              to={n.to}
                              onClick={() => {
                                setMenu(false);
                                setOpenCategory(null);
                              }}
                            >
                              Ver colección
                            </Link>
                            {projectsForCategory(category).map((project) => (
                              <Link
                                key={project.slug}
                                to={projectDetailRoute(project)}
                                params={{ slug: project.slug }}
                                onClick={() => {
                                  setMenu(false);
                                  setOpenCategory(null);
                                }}
                              >
                                {project.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to={n.to}
                      className={isActive ? "active" : ""}
                      onClick={() => setMenu(false)}
                    >
                      {n.label}
                    </Link>
                  )}
                </motion.div>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
      <main>{children}</main>
      <aside className="floating-contact" aria-label="Contactos rápidos">
        <Button
          variant="floating"
          aria-label="WhatsApp"
          title="WhatsApp"
          onClick={() => social("WhatsApp")}
        >
          <WhatsAppIcon />
        </Button>
        <Button
          variant="floating"
          aria-label="Instagram"
          title="Instagram"
          onClick={() => social("Instagram")}
        >
          <Instagram size={18} />
        </Button>
        {pathname === "/" || pathname === "/contacto" ? (
          <Button
            variant="floating"
            className="consult"
            aria-label="Consultas"
            title="Consultas"
            onClick={() =>
              document.getElementById("consulta")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <MessageSquare size={18} />
          </Button>
        ) : (
          <Button variant="floating" className="consult" asChild>
            <Link to="/contacto" aria-label="Consultas" title="Consultas">
              <MessageSquare size={18} />
            </Link>
          </Button>
        )}
      </aside>
      <footer className={`site-footer${compactFooter ? " compact-footer" : ""}`}>
        <div className="page-width">
          <div className="footer-top">
            <Brand />
            <p>
              Arquitectura & Construcción.
              <br />
              Diseñamos espacios con identidad.
            </p>
            <div className="footer-links">
              <Link to="/">Inicio</Link>
              <Link to="/estudio">Estudio</Link>
              <Link to="/proyectos">Proyectos</Link>
              <Link to="/interiores">Interiores</Link>
              <Link to="/madesign">MADesign</Link>
              <Link to="/contacto">Contacto</Link>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} MA Arquitectura & Construcción. Todos los derechos
              reservados.
            </span>
            <div className="flex gap-4">
              <Button
                variant="editorial"
                aria-label="Instagram del estudio"
                onClick={() => social("Instagram")}
              >
                <Instagram />
              </Button>
              <Button
                variant="editorial"
                aria-label="WhatsApp del estudio"
                onClick={() => social("WhatsApp")}
              >
                <WhatsAppIcon />
              </Button>
              <Button variant="editorial" asChild>
                <Link to="/contacto" aria-label="Email y consultas">
                  <Mail />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </footer>
      <Dialog
        open={missing !== null}
        onOpenChange={(open) => {
          if (!open) setMissing(null);
        }}
      >
        <DialogContent>
          <DialogTitle>{missing} del estudio</DialogTitle>
          <DialogDescription>
            El contacto oficial todavía no fue proporcionado. Este acceso se activará cuando MA
            Arquitecta confirme sus datos.
          </DialogDescription>
          <Button variant="architectural" asChild>
            <Link to="/contacto" onClick={() => setMissing(null)}>
              IR A CONTACTO <ArrowUpRight />
            </Link>
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}

function ElfsightGoogleReviews() {
  useEffect(() => {
    const scriptSrc = "https://elfsightcdn.com/platform.js";
    if (document.querySelector(`script[src="${scriptSrc}"]`)) return;

    const script = document.createElement("script");
    script.src = scriptSrc;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="google-reviews-widget">
      <div
        className="elfsight-app-7bc8b5ad-b67f-45e7-9403-12dc735a8598"
        data-elfsight-app-lazy=""
      />
    </div>
  );
}

export function GoogleReviewsSection() {
  return (
    <section className="google-reviews-section" aria-label="Opiniones de Google">
      <div className="page-width">
        <ElfsightGoogleReviews />
      </div>
    </section>
  );
}

export function Hero() {
  const reduced = useReducedMotion();
  return (
    <>
      <section className="hero" aria-label="MA Arquitectura & Construcción">
        <img
          className="hero-image"
          src={heroImage}
          alt="Fachada de la vivienda Lote 610"
          width={1920}
          height={1088}
          fetchPriority="high"
        />
        <div className="page-width hero-content">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="eyebrow"
          >
            ARQUITECTURA · CONSTRUCCIÓN
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: reduced ? 0 : 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15 }}
          >
            Espacios que inspiran.
            <br />
            <em>Arquitectura que</em>
            <br />
            <em>trasciende.</em>
          </motion.h1>
          <motion.p
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Diseñamos espacios únicos, combinando creatividad, funcionalidad y una mirada
            arquitectónica contemporánea.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: reduced ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button variant="architectural" asChild>
              <Link to="/proyectos">
                EXPLORAR PROYECTOS <ArrowUpRight />
              </Link>
            </Button>
            <Button variant="transparent" asChild>
              <Link to="/estudio">
                CONOCER EL ESTUDIO <ArrowUpRight />
              </Link>
            </Button>
          </motion.div>
        </div>
        <div className="page-width hero-bottom">
          <a href="#el-estudio" className="scroll-link">
            <span className="scroll-line" />
            DESCUBRIR <ArrowDown size={12} />
          </a>
          <span className="hero-project-caption">LA FORMA DE HABITAR, REIMAGINADA.</span>
          <div className="hero-index">
            <b className="text-primary">01</b>
            <span />
            03
          </div>
        </div>
      </section>
      <div className="intro-strip">
        <div className="page-width">
          <p>Una mirada sensible. Una arquitectura con identidad.</p>
          <div className="disciplines">
            <span>ARQUITECTURA</span>
            <span>INTERIORISMO</span>
            <span>DISEÑO INTEGRAL</span>
          </div>
          <a
            className="google-rating-link"
            href="https://www.google.com/maps/place/MA+arquitectura+%26+construcci%C3%B3n/@-38.45155,-63.5989752,4z/data=!4m8!3m7!1s0xa1d33941e5a99a6d:0x22e619e85efe18c3!8m2!3d-38.45155!4d-63.5989752!9m1!1b1!16s%2Fg%2F11whhq271z?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="5 estrellas y 3 opiniones en Google. Ver las reseñas."
          >
            <span className="google-rating-stars" aria-hidden="true">
              {Array.from({ length: 5 }, (_, index) => (
                <Star key={index} size={13} fill="currentColor" />
              ))}
            </span>
            <span>5 estrellas · 3 opiniones</span>
          </a>
        </div>
      </div>
    </>
  );
}

export function StudioSection({ full = false }: { full?: boolean }) {
  return (
    <section className="section paper-section" id="el-estudio">
      <div className="page-width studio-grid">
        <Reveal>
          <img
            className="studio-image"
            src={studioImage}
            alt="Mercedes Araujo, arquitecta responsable de MA Arquitectura"
            width={1440}
            height={1088}
            loading="lazy"
          />
          <p className="studio-caption">Mercedes Araujo · Arquitecta</p>
        </Reveal>
        <Reveal className="studio-text" delay={0.15}>
          <div className="eyebrow">EL ESTUDIO</div>
          <h2 className="section-title">
            Una forma de mirar.
            <br />
            <em>Una manera de habitar.</em>
          </h2>
          {full ? (
            <>
              <div className="studio-bio">
                <h3>Sobre mí</h3>
                <p className="section-copy">
                  Soy Mercedes Araujo, arquitecta graduada de la Facultad de Arquitectura, Diseño y
                  Urbanismo de la Universidad de Buenos Aires (FADU – UBA).
                </p>
                <p className="section-copy mt-5">
                  Mi pasión por la arquitectura nace de la posibilidad de transformar ideas y
                  necesidades en espacios que mejoren la calidad de vida de las personas.
                </p>
              </div>
              <div className="studio-bio">
                <h3>Nuestro estudio</h3>
                <p className="section-copy">
                  Somos un estudio de arquitectura especializado en el diseño de viviendas
                  unifamiliares y arquitectura de interiores.
                </p>
                <p className="section-copy mt-5">
                  Entendemos que cada cliente es único y, por lo tanto, cada proyecto debe tener su
                  propia identidad. Diseñamos espacios funcionales, cálidos y personalizados,
                  prestando especial atención a los detalles, la materialidad, la iluminación
                  natural, el asoleamiento y el confort.
                </p>
                <p className="section-copy mt-5">
                  Buscamos un equilibrio entre la estética, la funcionalidad y las necesidades de
                  quienes habitarán cada espacio.
                </p>
                <p className="section-copy mt-5">
                  Nuestro compromiso es acompañarte de principio a fin, desde las primeras ideas
                  hasta la materialización de tu proyecto.
                </p>
              </div>
              <Button variant="editorial" asChild>
                <Link to="/contacto">
                  CONVERSEMOS SOBRE TU PROYECTO <ArrowUpRight />
                </Link>
              </Button>
            </>
          ) : (
            <>
              <p className="section-copy">
                Soy Mercedes Araujo, arquitecta graduada de la Facultad de Arquitectura, Diseño y
                Urbanismo de la Universidad de Buenos Aires (FADU – UBA).
              </p>
              <p className="section-copy mt-5">
                Mi pasión por la arquitectura nace de la posibilidad de transformar ideas y
                necesidades en espacios que mejoren la calidad de vida de las personas.
              </p>
              <Button variant="editorial" asChild>
                <Link to="/estudio">
                  CONOCER NUESTRA MIRADA <ArrowUpRight />
                </Link>
              </Button>
            </>
          )}
        </Reveal>
      </div>
      {full && (
        <div className="page-width studio-process">
          <Reveal>
            <div className="eyebrow">EL PROCESO</div>
            <h2 className="process-title">¿Cómo trabajamos?</h2>
          </Reveal>
          <div className="process-grid">
            {[
              {
                number: "01",
                phase: "INICIO",
                title: "Nos conocemos",
                copy: "Escuchamos tus necesidades, ideas y expectativas para comprender tu manera de habitar y comenzar a construir juntos tu proyecto.",
              },
              {
                number: "02",
                phase: "ANTEPROYECTO",
                title: "Diseñamos tus ideas",
                copy: "Desarrollamos una propuesta personalizada mediante planos, croquis, volumetrías e imágenes 3D, contemplando tus necesidades y presupuesto de inversión.",
              },
              {
                number: "03",
                phase: "PROYECTO",
                title: "Definimos cada detalle",
                copy: "Elaboramos la documentación técnica necesaria para la ejecución de la obra y gestionamos los trámites municipales correspondientes.",
              },
              {
                number: "04",
                phase: "CONSTRUCCIÓN",
                title: "Hacemos realidad tu proyecto",
                copy: "Nos encargamos de la ejecución, coordinación y seguimiento de la obra, cuidando cada detalle y respetando la esencia del diseño proyectado.",
              },
              {
                number: "05",
                phase: "POSOBRA",
                title: "Seguimos acompañándote",
                copy: "Nuestro compromiso no termina con la entrega. Continuamos acompañándote para atender los ajustes que puedan surgir y contribuir a que disfrutes plenamente de tu nuevo espacio.",
              },
            ].map((step, index) => (
              <Reveal className="process-step" delay={index * 0.07} key={step.number}>
                <span className="process-number">{step.number}</span>
                <p className="process-phase">{step.phase}</p>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export function ProjectItem({ project, index = 0 }: { project: Project; index?: number }) {
  const [slide, setSlide] = useState<number | null>(null);
  const gallery = [project.image, ...project.gallery];

  return (
    <Reveal className="project-item" delay={index * 0.07}>
      <button
        type="button"
        className="project-image-link"
        aria-label={`Ampliar imágenes de ${project.name}`}
        onClick={() => setSlide(0)}
      >
        <PortfolioImage
          src={project.image}
          alt={project.name}
          width={1440}
          height={1088}
          loading="lazy"
        />
        <span className="image-arrow">
          <ZoomIn size={20} />
        </span>
      </button>
      {project.category === "MADesign" && (
        <div className="project-extra-gallery">
          {project.gallery.map((image, imageIndex) => (
            <button
              key={image}
              type="button"
              className="gallery-button"
              aria-label={`Ampliar imagen ${imageIndex + 2} de ${gallery.length} de ${project.name}`}
              onClick={() => setSlide(imageIndex + 1)}
            >
              <PortfolioImage
                src={image}
                alt={`${project.name}, vista ${imageIndex + 2}`}
                width={720}
                height={544}
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}
      <div className="project-info">
        <h3>
          <Link to={projectDetailRoute(project)} params={{ slug: project.slug }}>
            {project.name}
          </Link>
        </h3>
        {project.category === "Proyectos" && (
          <dl className="project-facts">
            <div>
              <dt>UBICACIÓN</dt>
              <dd>{project.details?.location || "A completar"}</dd>
            </div>
            <div>
              <dt>SUPERFICIE</dt>
              <dd>{project.details?.surface || "A completar"}</dd>
            </div>
            <div>
              <dt>AÑO</dt>
              <dd>{project.details?.year || "A completar"}</dd>
            </div>
            <div>
              <dt>TIPOLOGÍA</dt>
              <dd>{project.details?.typology || "A completar"}</dd>
            </div>
          </dl>
        )}
      </div>
      <ProjectLightbox
        projectName={project.name}
        media={gallery}
        index={slide}
        onIndexChange={setSlide}
      />
    </Reveal>
  );
}

export function ProjectsSection() {
  const items = projectsForCategory("Proyectos").slice(0, 2);

  return (
    <section className="section">
      <div className="page-width">
        <Reveal className="section-heading">
          <div>
            <div className="eyebrow">PROYECTOS</div>
            <h2 className="section-title">
              Arquitectura para <em>habitar.</em>
            </h2>
          </div>
          <Button variant="editorial" asChild>
            <Link to="/proyectos">
              EXPLORAR PROYECTOS <ArrowUpRight />
            </Link>
          </Button>
        </Reveal>
        <div className="project-grid">
          {items.map((project, index) => (
            <ProjectItem key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState("");
  return (
    <section className={`section${compact ? " contact-section-compact" : ""}`} id="consulta">
      <div className="page-width contact-grid">
        <Reveal>
          <div className="eyebrow">CONTACTO</div>
          <h2 className="section-title">
            Tu próximo proyecto
            <br />
            comienza con <em>una idea.</em>
          </h2>
          <p className="section-copy">
            Contanos qué estás imaginando. Estamos para ayudarte a hacerlo realidad.
          </p>
          <p className="reference-note">
            Se abrirá WhatsApp con los datos de tu consulta. Revisá el mensaje y presioná Enviar
            para completar el envío.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const values = Object.fromEntries(
                [...data.entries()].map(([k, v]) => [k, String(v)]),
              );
              const link = createWhatsAppConsultationLink(contactConfig.whatsapp, values);
              if (!link) {
                setStatus("No se pudo preparar WhatsApp. Volvé a intentarlo más tarde.");
                return;
              }
              window.location.href = link;
            }}
          >
            <div className="field">
              <label htmlFor="name">Nombre y apellido *</label>
              <input
                id="name"
                name="Nombre y apellido"
                autoComplete="name"
                required
                minLength={3}
                placeholder="Tu nombre"
              />
            </div>
            <div className="field">
              <label htmlFor="email">Email *</label>
              <input
                id="email"
                name="Email"
                type="email"
                autoComplete="email"
                required
                placeholder="tu@email.com"
              />
            </div>
            <div className="field">
              <label htmlFor="phone">Teléfono</label>
              <input
                id="phone"
                name="Teléfono"
                type="tel"
                autoComplete="tel"
                placeholder="Código de área y número"
              />
            </div>
            <div className="field">
              <label htmlFor="type">Tipo de proyecto *</label>
              <select id="type" name="Tipo de proyecto" required defaultValue="">
                <option value="" disabled>
                  Seleccionar
                </option>
                <option>Vivienda nueva</option>
                <option>Refacción / ampliación</option>
                <option>Interiorismo</option>
                <option>Otro proyecto</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="location">Ubicación</label>
              <input id="location" name="Ubicación" placeholder="Ciudad o localidad" />
            </div>
            <div className="field">
              <label htmlFor="area">Superficie aproximada (m²)</label>
              <input
                id="area"
                name="Superficie aproximada"
                type="number"
                min="1"
                placeholder="m²"
              />
            </div>
            <div className="field full-field">
              <label htmlFor="message">Mensaje *</label>
              <textarea
                id="message"
                name="Mensaje"
                required
                minLength={10}
                placeholder="Contanos sobre tu idea…"
              />
            </div>
            <div className="full-field">
              <Button type="submit" variant="architectural">
                ENVIAR CONSULTA <ArrowUpRight />
              </Button>
            </div>
            {status && (
              <p role="status" className="form-status full-field">
                {status}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export function ProjectsPage() {
  return (
    <PortfolioCategoryPage
      category="Proyectos"
      title="Proyectos"
      description="Explorá nuestra colección de proyectos de arquitectura, donde cada diseño refleja nuestra pasión por crear espacios funcionales y estéticamente atractivos."
    />
  );
}

export function PortfolioCategoryPage({
  category,
  title,
  description,
}: {
  category: ProjectCategory;
  title: string;
  description: string;
}) {
  const items = projectsForCategory(category);
  return (
    <SiteShell>
      <section
        className={`inner-page section portfolio-category-list${category === "Proyectos" ? " projects-page" : ""}`}
      >
        <div className="page-width">
          <Reveal>
            <div className="eyebrow">PORTFOLIO / {category.toUpperCase()}</div>
            <h1 className="page-title">{title}</h1>
            <p className="section-copy page-description">{description}</p>
          </Reveal>
          <div className="project-grid collection-grid">
            {items.map((p, i) => (
              <ProjectItem key={p.slug} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>
      <ContactSection compact />
    </SiteShell>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  const [slide, setSlide] = useState<number | null>(null);
  const gallery = [project.image, ...project.gallery];
  const hasPropertyDetails = project.category === "Proyectos";
  const collectionRoute = {
    Proyectos: "/proyectos",
    Interiores: "/interiores",
    MADesign: "/madesign",
  } satisfies Record<ProjectCategory, NavTo>;
  return (
    <SiteShell compactFooter>
      <article className="inner-page section project-detail">
        <div className="page-width">
          <Button variant="editorial" asChild>
            <Link to={collectionRoute[project.category]}>
              <ChevronLeft /> VOLVER A {project.category.toUpperCase()}
            </Link>
          </Button>
          <h1 className="page-title">{project.name}</h1>
          <p className="eyebrow mt-6 mb-10">{project.category.toUpperCase()}</p>
        </div>
        <button
          type="button"
          className="detail-cover-trigger"
          aria-label={`Ampliar imagen principal de ${project.name}`}
          onClick={() => setSlide(0)}
        >
          <PortfolioImage
            className="detail-cover"
            src={project.image}
            alt={project.name}
            width={1920}
            height={1088}
            loading="eager"
            fetchPriority="high"
          />
        </button>
        <div className="page-width">
          {hasPropertyDetails && (
            <dl className="detail-data">
              <div>
                <dt>UBICACIÓN</dt>
                <dd>{project.details?.location || "A completar"}</dd>
              </div>
              <div>
                <dt>SUPERFICIE</dt>
                <dd>{project.details?.surface || "A completar"}</dd>
              </div>
              <div>
                <dt>AÑO</dt>
                <dd>{project.details?.year || "A completar"}</dd>
              </div>
              <div>
                <dt>TIPOLOGÍA</dt>
                <dd>{project.details?.typology || "A completar"}</dd>
              </div>
            </dl>
          )}
          {project.gallery.length > 0 && (
            <div className="detail-gallery">
              {project.gallery.map((media, i) =>
                isVideoMedia(media) ? (
                  <video
                    key={media}
                    className="gallery-video"
                    src={media}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={`${project.name}, video ${i + 2}`}
                  />
                ) : (
                  <Button
                    key={media}
                    variant="editorial"
                    className="gallery-button"
                    aria-label={`Ampliar imagen ${i + 2} de ${gallery.length}`}
                    onClick={() => setSlide(i + 1)}
                  >
                    <PortfolioImage
                      src={media}
                      alt={`${project.name}, vista ${i + 2}`}
                      width={1440}
                      height={1088}
                      loading="lazy"
                    />
                  </Button>
                ),
              )}
            </div>
          )}
          {hasPropertyDetails && (
            <section className="project-description">
              <div className="eyebrow">INFORMACIÓN DEL PROYECTO</div>
              <p className="section-copy">
                {project.details?.description ||
                  "La información de este proyecto se completará próximamente."}
              </p>
            </section>
          )}
        </div>
      </article>
      <ContactSection compact />
      <ProjectLightbox
        projectName={project.name}
        media={gallery}
        index={slide}
        onIndexChange={setSlide}
      />
    </SiteShell>
  );
}

function ProjectLightbox({
  projectName,
  media,
  index,
  onIndexChange,
}: {
  projectName: string;
  media: string[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
}) {
  const activeMedia = index === null ? undefined : media[index];

  useEffect(() => {
    if (index === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") onIndexChange((index + 1) % media.length);
      if (event.key === "ArrowLeft") {
        onIndexChange((index - 1 + media.length) % media.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [media.length, index, onIndexChange]);

  return (
    <Dialog
      open={index !== null}
      onOpenChange={(open) => {
        if (!open) onIndexChange(null);
      }}
    >
      <DialogContent fullscreen showCloseButton={false}>
        <DialogTitle className="sr-only">Galería de {projectName}</DialogTitle>
        <DialogDescription className="sr-only">
          Imagen o video ampliado de {projectName}
        </DialogDescription>
        {index !== null && activeMedia !== undefined && (
          <div className="lightbox">
            <Button
              variant="floating"
              className="lightbox-close"
              aria-label="Cerrar galería"
              onClick={() => onIndexChange(null)}
            >
              <X />
            </Button>
            <Button
              variant="floating"
              className="lightbox-prev"
              aria-label="Imagen anterior"
              onClick={() => onIndexChange((index - 1 + media.length) % media.length)}
            >
              <ChevronLeft />
            </Button>
            {isVideoMedia(activeMedia) ? (
              <video
                src={activeMedia}
                controls
                autoPlay
                playsInline
                aria-label={`${projectName}, video ${index + 1}`}
              />
            ) : (
              <PortfolioImage src={activeMedia} alt={`${projectName}, vista ${index + 1}`} />
            )}
            <Button
              variant="floating"
              className="lightbox-next"
              aria-label="Imagen siguiente"
              onClick={() => onIndexChange((index + 1) % media.length)}
            >
              <ChevronRight />
            </Button>
            <div className="lightbox-count">
              {index + 1} / {media.length}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
