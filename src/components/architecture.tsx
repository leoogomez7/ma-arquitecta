import { useEffect, useRef, useState, type ReactNode } from "react";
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
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import logo from "@/assets/LOGO 2025.jpg";
import {
  projectsForCategory,
  heroImage,
  renovationImage,
  studioImage,
  type Project,
  type ProjectCategory,
} from "@/lib/portfolio";
import { contactConfig, createWhatsAppConsultationLink } from "@/lib/contact";

type NavTo =
  | "/"
  | "/estudio"
  | "/viviendas"
  | "/proyectos"
  | "/refacciones"
  | "/interiores"
  | "/madesign"
  | "/contacto";
type NavItem = { label: string; to: NavTo; category?: ProjectCategory };

const nav: NavItem[] = [
  { label: "INICIO", to: "/" },
  { label: "ESTUDIO", to: "/estudio" },
  { label: "VIVIENDAS", to: "/viviendas", category: "Viviendas" },
  { label: "PROYECTOS", to: "/proyectos", category: "Proyectos" },
  { label: "REFACCIONES", to: "/refacciones" },
  { label: "INTERIORES", to: "/interiores", category: "Interiores" },
  { label: "MADesign", to: "/madesign", category: "MADesign" },
  { label: "CONTACTO", to: "/contacto" },
];

function categoryLinkIsActive(category: ProjectCategory, pathname: string) {
  return projectsForCategory(category).some((project) => pathname === `/proyectos/${project.slug}`);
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
    <Link to="/" className="brand" aria-label="MA Arquitecta — Inicio">
      <img src={logo} alt="Logo MA Arquitectura & Construcción" width={68} height={68} />
      <span className="brand-name">
        MA Arquitecta<span className="brand-sub">Arquitectura & interiorismo</span>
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

export function SiteShell({ children }: { children: ReactNode }) {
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
            {nav.map((n) =>
              n.category ? (
                <button
                  key={n.to}
                  type="button"
                  className={`nav-trigger ${
                    pathname === n.to || categoryLinkIsActive(n.category, pathname) ? "active" : ""
                  }`}
                  aria-expanded={openCategory === n.category}
                  aria-controls={`nav-panel-${n.category}`}
                  onClick={() => setOpenCategory(openCategory === n.category ? null : n.category)}
                >
                  {n.label}
                  <ChevronDown size={12} aria-hidden="true" />
                </button>
              ) : (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`${pathname === n.to ? "active " : ""}${n.to === "/contacto" ? "contact-nav" : ""}`}
                >
                  {n.label}
                </Link>
              ),
            )}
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
                        to="/proyectos/$slug"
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
              const isActive =
                pathname === n.to ||
                (n.category !== undefined && categoryLinkIsActive(n.category, pathname));
              return (
                <motion.div
                  key={n.to}
                  className="mobile-nav-item"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {n.category ? (
                    <>
                      <button
                        type="button"
                        className={`mobile-nav-trigger ${isActive ? "active" : ""}`}
                        aria-expanded={openCategory === n.category}
                        aria-controls={`mobile-panel-${n.category}`}
                        onClick={() =>
                          setOpenCategory(openCategory === n.category ? null : n.category)
                        }
                      >
                        {n.label}
                        <ChevronDown size={22} aria-hidden="true" />
                      </button>
                      <AnimatePresence initial={false}>
                        {openCategory === n.category && (
                          <motion.div
                            id={`mobile-panel-${n.category}`}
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
                            {projectsForCategory(n.category).map((project) => (
                              <Link
                                key={project.slug}
                                to="/proyectos/$slug"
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
      <footer className="site-footer">
        <div className="page-width">
          <div className="footer-top">
            <Brand />
            <p>
              Arquitectura e interiorismo.
              <br />
              Diseñamos espacios con identidad.
            </p>
            <div className="footer-links">
              <Link to="/estudio">Estudio</Link>
              <Link to="/proyectos">Proyectos</Link>
              <Link to="/contacto">Contacto</Link>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} MA Arquitecta. Todos los derechos reservados.</span>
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

export function Hero() {
  const reduced = useReducedMotion();
  return (
    <>
      <section className="hero" aria-label="MA Arquitecta — Arquitectura e interiorismo">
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
            ARQUITECTURA · INTERIORISMO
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
            alt="Cocina con isla de un proyecto de interiorismo"
            width={1440}
            height={1088}
            loading="lazy"
          />
          <p className="studio-caption">INTERIORISMO · COCINA CON ISLA</p>
        </Reveal>
        <Reveal className="studio-text" delay={0.15}>
          <div className="eyebrow">01 / EL ESTUDIO</div>
          <h2 className="section-title">
            Una forma de mirar.
            <br />
            <em>Una manera de habitar.</em>
          </h2>
          <p className="section-copy">
            “Creemos en una arquitectura que va más allá de construir espacios: crea experiencias.”
          </p>
          <p className="section-copy mt-5">
            Diseñamos espacios únicos, combinando creatividad, funcionalidad y una mirada
            arquitectónica contemporánea. Cada idea comienza con escuchar; cada espacio, con
            entender cómo querés habitarlo.
          </p>
          {full ? (
            <>
              <div className="mt-8 border-t border-primary pt-6">
                <h3 className="text-3xl">MA Arquitecta</h3>
                <p className="section-copy mt-3">
                  La presentación personal, formación y trayectoria del estudio se incorporarán con
                  la información proporcionada por su titular.
                </p>
              </div>
              <Button variant="editorial" asChild>
                <Link to="/contacto">
                  CONVERSEMOS SOBRE TU PROYECTO <ArrowUpRight />
                </Link>
              </Button>
            </>
          ) : (
            <Button variant="editorial" asChild>
              <Link to="/estudio">
                CONOCER NUESTRA MIRADA <ArrowUpRight />
              </Link>
            </Button>
          )}
        </Reveal>
      </div>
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
        <img src={project.image} alt={project.name} width={1440} height={1088} loading="lazy" />
        <span className="image-arrow">
          <ZoomIn size={20} />
        </span>
      </button>
      <div className="project-info">
        <div>
          <h3>
            <Link to="/proyectos/$slug" params={{ slug: project.slug }}>
              {project.name}
            </Link>
          </h3>
          <p>{project.category.toUpperCase()}</p>
        </div>
        <div className="project-meta">
          MA ARQUITECTA
          <br />
          <span className="inline-block mt-2">DISEÑO & ESPACIO</span>
        </div>
      </div>
      <ProjectLightbox
        projectName={project.name}
        images={gallery}
        index={slide}
        onIndexChange={setSlide}
      />
    </Reveal>
  );
}

export function HomesSection({ full = false }: { full?: boolean }) {
  const homes = projectsForCategory("Viviendas");
  return (
    <section className="section">
      <div className="page-width">
        <Reveal className="section-heading">
          <div>
            <div className="eyebrow">02 / VIVIENDAS</div>
            <h2 className="section-title">
              Arquitectura para <em>habitar.</em>
            </h2>
          </div>
          {full ? (
            <p className="section-copy">
              Cada vivienda es una respuesta única a las necesidades de quienes la habitan.
            </p>
          ) : (
            <Button variant="editorial" asChild>
              <Link to="/viviendas">
                EXPLORAR VIVIENDAS <ArrowUpRight />
              </Link>
            </Button>
          )}
        </Reveal>
        <div className={full ? "project-grid collection-grid" : "project-grid"}>
          {homes.slice(0, full ? homes.length : 2).map((p, i) => (
            <ProjectItem key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function RenovationSection({ full = false }: { full?: boolean }) {
  return (
    <section className="section paper-section">
      <div className="page-width renovation-grid">
        <Reveal>
          <Link to="/proyectos/$slug" params={{ slug: "refacciones-ampliaciones" }}>
            <img
              src={renovationImage}
              alt="Fachada de vivienda puesta en valor"
              loading="lazy"
              width={1440}
              height={1088}
            />
          </Link>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="eyebrow">03 / REFACCIONES & AMPLIACIONES</div>
          <h2 className="section-title">
            Nuevas formas.
            <br />
            <em>La misma esencia.</em>
          </h2>
          <p className="section-copy">
            Transformamos espacios existentes en nuevas oportunidades para habitar.
          </p>
          <p className="section-copy">
            Reformas integrales, ampliaciones e intervenciones interiores. Una mirada atenta a lo
            que existe y a todo lo que puede llegar a ser.
          </p>
          <Button variant="editorial" asChild>
            <Link
              to={full ? "/proyectos/$slug" : "/refacciones"}
              params={full ? { slug: "refacciones-ampliaciones" } : {}}
            >
              EXPLORAR {full ? "LA PROPUESTA" : "REFACCIONES"} <ArrowUpRight />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactSection() {
  const [status, setStatus] = useState("");
  return (
    <section className="section" id="consulta">
      <div className="page-width contact-grid">
        <Reveal>
          <div className="eyebrow">04 / CONTACTO</div>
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
      title="Proyectos."
      description="Vivienda CABA y Lote 1079."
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
      <section className="inner-page section">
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
      <ContactSection />
    </SiteShell>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  const [slide, setSlide] = useState<number | null>(null);
  const gallery = [project.image, ...project.gallery];
  const hasPropertyDetails = project.category === "Viviendas" || project.category === "Proyectos";
  const collectionRoute = {
    Viviendas: "/viviendas",
    Proyectos: "/proyectos",
    Refacciones: "/refacciones",
    Interiores: "/interiores",
    MADesign: "/madesign",
  } satisfies Record<ProjectCategory, NavTo>;
  return (
    <SiteShell>
      <article className="inner-page section">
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
          <img
            className="detail-cover"
            src={project.image}
            alt={project.name}
            width={1920}
            height={1088}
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
              {project.gallery.map((image, i) => (
                <Button
                  key={image}
                  variant="editorial"
                  className="gallery-button"
                  aria-label={`Ampliar imagen ${i + 2} de ${gallery.length}`}
                  onClick={() => setSlide(i + 1)}
                >
                  <img
                    src={image}
                    alt={`${project.name}, vista ${i + 2}`}
                    width={1440}
                    height={1088}
                    loading="lazy"
                  />
                </Button>
              ))}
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
      <ContactSection />
      <ProjectLightbox
        projectName={project.name}
        images={gallery}
        index={slide}
        onIndexChange={setSlide}
      />
    </SiteShell>
  );
}

function ProjectLightbox({
  projectName,
  images,
  index,
  onIndexChange,
}: {
  projectName: string;
  images: string[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
}) {
  useEffect(() => {
    if (index === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") onIndexChange((index + 1) % images.length);
      if (event.key === "ArrowLeft") {
        onIndexChange((index - 1 + images.length) % images.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [images.length, index, onIndexChange]);

  return (
    <Dialog
      open={index !== null}
      onOpenChange={(open) => {
        if (!open) onIndexChange(null);
      }}
    >
      <DialogContent fullscreen showCloseButton={false}>
        <DialogTitle className="sr-only">Galería de {projectName}</DialogTitle>
        <DialogDescription className="sr-only">Imagen ampliada de {projectName}</DialogDescription>
        {index !== null && (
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
              onClick={() => onIndexChange((index - 1 + images.length) % images.length)}
            >
              <ChevronLeft />
            </Button>
            <img src={images[index]} alt={`${projectName}, vista ${index + 1}`} />
            <Button
              variant="floating"
              className="lightbox-next"
              aria-label="Imagen siguiente"
              onClick={() => onIndexChange((index + 1) % images.length)}
            >
              <ChevronRight />
            </Button>
            <div className="lightbox-count">
              {index + 1} / {images.length}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
