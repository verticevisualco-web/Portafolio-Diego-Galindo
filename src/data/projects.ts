export type Category = "deporte" | "hospitality" | "cine-bts" | "marca";
export type AspectRatio = "16:9" | "9:16" | "4:5";

export interface Still {
  src: string;
  alt: string;
  /** Orientación de la foto; por defecto horizontal. Define el diseño de la galería. */
  orientation?: "horizontal" | "vertical";
}

export interface Credit {
  role: string;
  name: string;
}

export interface Narrative {
  /** Contexto y reto del encargo. */
  challenge: string;
  /** Decisiones visuales: cámara, luz, ritmo, sonido. */
  approach: string;
  /** Piezas entregadas. */
  deliverables: string[];
}

export interface ExtraVideo {
  youtubeId: string;
  aspectRatio: AspectRatio;
  title: string;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  category: Category;
  year: number;
  location: string;
  youtubeId: string;
  aspectRatio: AspectRatio;
  featured: boolean;
  isShowreel: boolean;
  role: string[];
  /** Resumen ejecutivo de dos líneas. */
  summary: string;
  narrative: Narrative;
  stills: Still[];
  /** Ficha técnica opcional. */
  format?: string;
  duration?: string;
  credits?: Credit[];
  /** Poster local opcional en /public (prioridad sobre el thumbnail de YouTube en portada y
   *  tarjetas; en videos verticales el reproductor sigue usando la miniatura vertical de YouTube). */
  poster?: string;
  /** Videos adicionales del mismo proyecto (cada uno con su propio facade). */
  extraVideos?: ExtraVideo[];
}

export const categories: Record<Category, string> = {
  deporte: "Deporte",
  hospitality: "Hospitality",
  "cine-bts": "Cine / BTS",
  marca: "Marca",
};

export const categoryOrder: Category[] = ["deporte", "hospitality", "cine-bts", "marca"];

/*
 * Todos los proyectos usan videos reales de YouTube.
 * Fotogramas: exportados en alta calidad a /public/stills/<slug>/ (no usar los
 * fotogramas automáticos de YouTube, que son de 480×360). Sin fotogramas, la galería no se muestra.
 */
export const projects: Project[] = [
  {
    slug: "showreel-2026",
    title: "Showreel 2026",
    client: "Selección personal",
    category: "marca",
    year: 2026,
    location: "Colombia",
    youtubeId: "KmfXTR2MxGo",
    aspectRatio: "16:9",
    featured: false,
    isShowreel: true,
    role: ["Dirección", "Cámara", "Montaje y Color"],
    summary:
      "Deporte, hospitalidad, marca y rodaje en una sola pieza. Un recorrido por el ritmo, la luz y las historias de los últimos tres años.",
    narrative: {
      challenge: "Condensar trabajos muy distintos en una sola pieza con identidad propia.",
      approach: "Montaje guiado por el sonido y por coincidencias de movimiento entre planos.",
      deliverables: ["Showreel 16:9"],
    },
    stills: [],
    poster: "/stills/showreel-2026/escenas.jpg",
  },
  {
    slug: "andes-epic-2025",
    title: "Andes Epic 2025",
    client: "Andes Epic",
    category: "deporte",
    year: 2025,
    location: "Barbosa, Santander",
    youtubeId: "DV-uAJ46oso",
    aspectRatio: "9:16",
    featured: true,
    isShowreel: false,
    role: ["Dirección", "Diseño de contenidos", "Fotografía y video"],
    summary:
      "Cobertura completa en foto y video de Andes Epic 2025, carrera de ciclismo de montaña. Dirección y diseño de contenidos verticales para redes, con la lluvia, el barro y la intensidad de la competencia.",
    narrative: {
      challenge:
        "Andes Epic se presenta como «la carrera de Colombia». El reto era traducir una jornada de ciclismo de montaña, bajo la lluvia y entre el barro, a contenido vertical para redes: piezas cortas, claras y con la energía del evento.",
      approach:
        "Cobertura de principio a fin en foto y video, con dirección del rodaje y diseño de las piezas desde el formato 9:16. Atención al detalle: el barro en las bicicletas, el esfuerzo en la llegada, la organización detrás de la meta. Ritmo de montaje marcado por la acción y un arranque que engancha en los primeros segundos.",
      deliverables: ["Cobertura fotográfica completa del evento", "Cobertura en video del evento", "Pieza vertical 9:16 para redes"],
    },
    stills: [
      { src: "/stills/andes-epic-2025/05.jpg", alt: "Andes Epic: ciclista bajo la lluvia llegando a la meta", orientation: "vertical" },
      { src: "/stills/andes-epic-2025/09.jpg", alt: "Andes Epic: ciclista sonriendo bajo la lluvia en la recta final", orientation: "vertical" },
      { src: "/stills/andes-epic-2025/08.jpg", alt: "Andes Epic: corredor con casco naranja junto a su bicicleta embarrada", orientation: "vertical" },
      { src: "/stills/andes-epic-2025/04.jpg", alt: "Andes Epic: corredor con el maillot de la carrera bajo la lluvia", orientation: "vertical" },
      { src: "/stills/andes-epic-2025/10.jpg", alt: "Andes Epic: ciclista avanzando por la calle mojada", orientation: "vertical" },
      { src: "/stills/andes-epic-2025/01.jpg", alt: "Andes Epic: bicicletas y corredores cubiertos de barro", orientation: "vertical" },
      { src: "/stills/andes-epic-2025/06.jpg", alt: "Andes Epic: bicicletas embarradas sobre el vehículo oficial de la carrera", orientation: "vertical" },
      { src: "/stills/andes-epic-2025/07.jpg", alt: "Andes Epic: corredores sonrientes en el vehículo autorizado", orientation: "vertical" },
      { src: "/stills/andes-epic-2025/02.jpg", alt: "Andes Epic: organizadores revisando planillas junto a la meta", orientation: "vertical" },
      { src: "/stills/andes-epic-2025/03.jpg", alt: "Andes Epic: pendón «La carrera de Colombia» sobre la recta de llegada", orientation: "vertical" },
    ],
    poster: "/stills/andes-epic-2025/03.jpg",
    format: "Vertical · 9:16",
    credits: [
      { role: "Dirección, diseño de contenidos, fotografía y video", name: "Diego Fernando Galindo Noguera" },
      { role: "Fotografía", name: "Jaider Bohada" },
      { role: "Fotografía", name: "Juan David Pinzón" },
      { role: "Edición y asistencia", name: "Carlos González" },
    ],
  },
  {
    // Datos del hotel según su ficha en Green Apple Travel.
    slug: "turrim-dei-hotel-boutique",
    title: "Turrim Dei",
    client: "Turrim Dei Hotel Boutique",
    category: "hospitality",
    year: 2026,
    location: "Barbosa, Santander",
    youtubeId: "COHw4DMeBmg",
    aspectRatio: "9:16",
    featured: true,
    isShowreel: false,
    role: ["Dirección", "Cámara", "Montaje y Color"],
    summary:
      "Piezas verticales para Turrim Dei, hotel boutique en Barbosa, Santander. Sus espacios, su luz y sus detalles, pensados para verse en el teléfono.",
    narrative: {
      challenge:
        "Turrim Dei es un hotel boutique de 23 habitaciones, con bar y restaurante, en Barbosa, Santander. El reto era mostrar esa experiencia en piezas verticales cortas que invitaran a reservar sin caer en el lenguaje de catálogo.",
      approach:
        "Rodaje nativo en 9:16, con movimientos suaves y planos de detalle que siguen la luz de las habitaciones, el bar y el restaurante. Dirección, cámara, montaje y color de principio a fin.",
      deliverables: ["Dos piezas verticales 9:16 para redes"],
    },
    stills: [
      { src: "/stills/turrim-dei-hotel-boutique/03.jpg", alt: "Turrim Dei: habitación con cama doble, tonos turquesa y luz natural" },
      { src: "/stills/turrim-dei-hotel-boutique/01.jpg", alt: "Turrim Dei: recepción del hotel con el logo en la pared" },
      { src: "/stills/turrim-dei-hotel-boutique/02.jpg", alt: "Turrim Dei: habitación con panel de madera y cortinas" },
    ],
    poster: "/stills/turrim-dei-hotel-boutique/01.jpg",
    format: "Vertical · 9:16",
    extraVideos: [{ youtubeId: "EZQbeTaSy4g", aspectRatio: "9:16", title: "Turrim Dei · Pieza 2" }],
    credits: [{ role: "Dirección, cámara, montaje y color", name: "Diego Fernando Galindo Noguera" }],
  },
  {
    // TODO: confirmar rol, entregables y equipo; los textos son un borrador.
    slug: "paramo-de-santurban-2025",
    title: "Páramo de Santurbán",
    client: "Proyecto personal",
    category: "cine-bts",
    year: 2025,
    location: "Páramo de Santurbán, Colombia",
    youtubeId: "NcuFuENGk78",
    aspectRatio: "16:9",
    featured: true,
    isShowreel: false,
    role: ["Dirección", "Cámara", "Montaje"],
    summary:
      "Teaser de un viaje con amigos por la montaña, en el Páramo de Santurbán. El paisaje, el camino y la amistad contados en pocos segundos.",
    narrative: {
      challenge:
        "Condensar un viaje entre amigos por el páramo en un teaser corto que transmitiera la escala del paisaje y el ambiente del grupo.",
      approach:
        "Cámara cercana al grupo, sin puesta en escena, alternando con planos abiertos del páramo. El montaje sigue el ritmo del camino y deja respirar el paisaje.",
      deliverables: ["Teaser 16:9"],
    },
    stills: [
      { src: "/stills/paramo-de-santurban-2025/02.jpg", alt: "Páramo de Santurbán: laguna entre rocas y niebla" },
      { src: "/stills/paramo-de-santurban-2025/01.jpg", alt: "Páramo de Santurbán: una viajera sentada sobre una roca entre la niebla" },
      { src: "/stills/paramo-de-santurban-2025/03.jpg", alt: "Páramo de Santurbán: un viajero de pie sobre una gran roca, con nubes de fondo" },
    ],
    poster: "/stills/paramo-de-santurban-2025/01.jpg",
    format: "16:9",
    credits: [{ role: "Dirección, cámara y montaje", name: "Diego Fernando Galindo Noguera" }],
  },
  {
    // TODO: confirmar equipo del cortometraje (dirección, producción) para los créditos.
    slug: "nido-making-of-2025",
    title: "NIDO · Making of",
    client: "Cortometraje NIDO",
    category: "cine-bts",
    year: 2025,
    location: "Bucaramanga, Santander",
    youtubeId: "uWYFUGiUw_0",
    aspectRatio: "16:9",
    featured: true,
    isShowreel: false,
    role: ["Making of"],
    summary:
      "Making of del cortometraje NIDO. El trabajo del equipo detrás de cámaras, registrado durante el rodaje.",
    narrative: {
      challenge:
        "Registrar el proceso de producción del cortometraje NIDO sin interferir con el rodaje, y convertirlo en una pieza con identidad propia.",
      approach:
        "Cámara discreta y siempre fuera del eje de la cámara principal, atenta a los momentos de preparación, conversación y espera que no se ven en la pieza final.",
      deliverables: ["Making of del cortometraje (16:9)"],
    },
    stills: [
      { src: "/stills/nido-making-of-2025/01.jpg", alt: "NIDO: un hombre y un niño revisan juntos un cuaderno" },
      { src: "/stills/nido-making-of-2025/02.jpg", alt: "NIDO: rodaje en el aula, con el sonidista atento a la escena" },
      { src: "/stills/nido-making-of-2025/03.jpg", alt: "NIDO: un hombre sostiene una caja de madera junto a la escalera" },
    ],
    poster: "/stills/nido-making-of-2025/02.jpg",
    format: "16:9",
    credits: [{ role: "Making of", name: "Diego Fernando Galindo Noguera" }],
  },
  {
    // TODO: los textos son un borrador.
    slug: "vertice-visual-promocional",
    title: "Vértice Visual",
    client: "Vértice Visual",
    category: "marca",
    year: 2026,
    location: "Colombia",
    youtubeId: "eMei9WKMxs8",
    aspectRatio: "9:16",
    featured: true,
    isShowreel: false,
    role: ["Dirección", "Cámara", "Montaje y Color"],
    summary:
      "Video promocional de Vértice Visual, mi marca de producción audiovisual, y otras piezas de contenido vertical para redes.",
    narrative: {
      challenge:
        "Presentar Vértice Visual con una pieza corta que mostrara en pocos segundos la forma de filmar y de contar de la marca.",
      approach:
        "Rodaje nativo en 9:16, con ritmo marcado desde el primer plano. Dirección, cámara, montaje y color de principio a fin, acompañados de piezas de contenido con la misma identidad visual.",
      deliverables: ["Video promocional 9:16", "Dos piezas de contenido 9:16 para redes"],
    },
    stills: [],
    // Rombo del logo de la marca sobre carbón (#151518) como portada y tarjeta; sin galería por decisión de Diego.
    poster: "/stills/vertice-visual-promocional/marca.jpg",
    format: "Vertical · 9:16",
    extraVideos: [
      { youtubeId: "mBpFdE2b6LA", aspectRatio: "9:16", title: "Vértice Visual · Contenido 1" },
      { youtubeId: "O8Ck2HTXoOg", aspectRatio: "9:16", title: "Vértice Visual · Contenido 2" },
    ],
    credits: [{ role: "Dirección, cámara, montaje y color", name: "Diego Fernando Galindo Noguera" }],
  },
];

/* ---------- Consultas ---------- */

export function getShowreel(): Project | undefined {
  return projects.find((p) => p.isShowreel);
}

/** Proyectos de portafolio (excluye el showreel), del más reciente al más antiguo. */
export function getPortfolioProjects(): Project[] {
  return projects.filter((p) => !p.isShowreel).sort((a, b) => b.year - a.year);
}

export function getFeaturedProjects(): Project[] {
  return getPortfolioProjects().filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getPortfolioProjects().find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project | undefined {
  const list = getPortfolioProjects();
  const index = list.findIndex((p) => p.slug === slug);
  if (index === -1 || list.length < 2) return undefined;
  return list[(index + 1) % list.length];
}
