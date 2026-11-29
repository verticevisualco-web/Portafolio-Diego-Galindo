import { profile } from "./profile";

export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  title: `${profile.name} · Realizador audiovisual`,
  description:
    "Portafolio de Diego Fernando: dirección, cámara y montaje para deporte, hospitalidad, marcas y documental detrás de cámaras.",
  locale: "es_CO",
  nav: [
    { label: "Proyectos", href: "/proyectos" },
    { label: "Sobre mí", href: "/sobre-mi" },
    { label: "Contacto", href: "/contacto" },
  ] as readonly NavItem[],
  labels: {
    home: "Inicio",
    skipToContent: "Saltar al contenido",
    play: "Reproducir",
    showreel: "Showreel",
    featured: "Selección",
    featuredIntro: "Una muestra de trabajos recientes.",
    allProjects: "Ver todos los proyectos",
    viewProject: "Ver caso",
    filterAll: "Todo",
    filterLabel: "Filtrar por categoría",
    projectsTitle: "Proyectos",
    projectsIntro: "Deporte, hospitalidad, cine y marca. Cada caso incluye el reto, el enfoque y lo que se entregó.",
    emptyCategory: "Aún no hay proyectos en esta categoría.",
    client: "Cliente",
    role: "Rol",
    year: "Año",
    location: "Lugar",
    format: "Formato",
    duration: "Duración",
    challenge: "El reto",
    approach: "El enfoque",
    deliverables: "Entregables",
    stills: "Fotogramas",
    credits: "Créditos",
    nextProject: "Siguiente proyecto",
    backToProjects: "Todos los proyectos",
    about: "Sobre mí",
    aboutApproach: "Cómo trabajo",
    aboutPath: "Trayectoria",
    aboutGear: "Equipo",
    contactTitle: "Contacto",
    contactIntro: "Cuéntame el proyecto: qué quieres contar, para quién y cuándo.",
    contactEmail: "Correo",
    contactWhatsapp: "WhatsApp",
    contactWhatsappCta: "Escribir por WhatsApp",
    contactSocials: "Redes",
    contactAvailability: "Disponibilidad",
    contactCta: "Hablemos de tu proyecto",
    notFoundTitle: "Esta página no existe",
    notFoundCta: "Volver al inicio",
    rights: "Todos los derechos reservados.",
  },
} as const;
