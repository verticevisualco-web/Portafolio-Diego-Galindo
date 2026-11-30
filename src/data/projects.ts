import { youtubeFrame } from "@/utils/youtube";

export type Category = "deporte" | "hospitality" | "cine-bts" | "marca";
export type AspectRatio = "16:9" | "9:16" | "4:5";

export interface Still {
  src: string;
  alt: string;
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
  /** Poster local opcional en /public (prioridad sobre el thumbnail de YouTube). */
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

/** Genera los tres fotogramas automáticos de YouTube como galería provisional. */
function framesFor(id: string, title: string): Still[] {
  return ([1, 2, 3] as const).map((n) => ({
    src: youtubeFrame(id, n),
    alt: `${title}, fotograma ${n}`,
  }));
}

/*
 * IMPORTANTE: los `youtubeId` "PENDIENTE…" son marcadores (el showreel ya es real).
 * Sustitúyelos por los IDs reales de 11 caracteres de cada video.
 * Para stills de mayor calidad, exporta fotogramas a /public/stills/<slug>/ y
 * reemplaza `framesFor(...)` por rutas locales.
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
  },
  {
    // TODO: confirmar lugar, disciplina y entregables reales; los textos son un borrador.
    slug: "andes-epic-2025",
    title: "Andes Epic 2025",
    client: "Andes Epic",
    category: "deporte",
    year: 2025,
    location: "Colombia",
    youtubeId: "DV-uAJ46oso",
    aspectRatio: "9:16",
    featured: true,
    isShowreel: false,
    role: ["Dirección", "Diseño de contenidos"],
    summary:
      "Dirección y diseño de contenidos para la edición 2025 de Andes Epic. Piezas verticales pensadas para redes, con el ritmo y la intensidad de la competencia.",
    narrative: {
      challenge:
        "Traducir la experiencia de la competencia a contenido vertical que funcionara en redes: piezas cortas, claras y con la energía del evento.",
      approach:
        "Dirección del rodaje y diseño de las piezas desde el formato 9:16: encuadres pensados para el teléfono, ritmo de montaje marcado por la acción y un arranque que engancha en los primeros segundos.",
      deliverables: ["Pieza vertical 9:16 para redes"],
    },
    stills: framesFor("DV-uAJ46oso", "Andes Epic 2025"),
    format: "Vertical · 9:16",
    credits: [{ role: "Dirección y diseño de contenidos", name: "Diego Fernando Galindo Noguera" }],
  },
  {
    // Datos del hotel según su ficha en Green Apple Travel. TODO: confirmar año.
    slug: "turrim-dei-hotel-boutique",
    title: "Turrim Dei",
    client: "Turrim Dei Hotel Boutique",
    category: "hospitality",
    year: 2025,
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
    stills: framesFor("COHw4DMeBmg", "Turrim Dei Hotel Boutique"),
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
    stills: framesFor("NcuFuENGk78", "Páramo de Santurbán"),
    format: "16:9",
    credits: [{ role: "Dirección, cámara y montaje", name: "Diego Fernando Galindo Noguera" }],
  },
  {
    // TODO: confirmar qué es NIDO (cortometraje, videoclip…), lugar, entregables y equipo; los textos son un borrador.
    slug: "nido-making-of-2025",
    title: "NIDO · Making of",
    client: "NIDO",
    category: "cine-bts",
    year: 2025,
    location: "Colombia",
    youtubeId: "uWYFUGiUw_0",
    aspectRatio: "16:9",
    featured: true,
    isShowreel: false,
    role: ["Making of"],
    summary:
      "Making of de NIDO. El trabajo del equipo detrás de cámaras, registrado durante el rodaje.",
    narrative: {
      challenge:
        "Registrar el proceso de producción de NIDO sin interferir con el rodaje, y convertirlo en una pieza con identidad propia.",
      approach:
        "Cámara discreta y siempre fuera del eje de la cámara principal, atenta a los momentos de preparación, conversación y espera que no se ven en la pieza final.",
      deliverables: ["Making of 16:9"],
    },
    stills: framesFor("uWYFUGiUw_0", "NIDO, making of"),
    format: "16:9",
    credits: [{ role: "Making of", name: "Diego Fernando Galindo Noguera" }],
  },
  {
    slug: "origen-cafe-de-altura",
    title: "Origen",
    client: "Café de Altura",
    category: "marca",
    year: 2024,
    location: "Salento, Quindío",
    youtubeId: "PENDIENTE04",
    aspectRatio: "4:5",
    featured: true,
    isShowreel: false,
    role: ["Dirección", "Guion", "Montaje y Color"],
    summary:
      "Pieza de marca para una tostadora de café de especialidad: del cafetal a la taza, contada a través de las manos de una familia productora.",
    narrative: {
      challenge:
        "La marca lanzaba una línea de origen único y necesitaba una historia que justificara el precio sin hablar de precio, en un formato pensado para feed.",
      approach:
        "Guion construido sobre tres gestos: recoger, secar y servir. Formato 4:5 para ocupar la pantalla del teléfono y componer en vertical. Luz de mañana en la finca y luz controlada en la tostadora, con una paleta de verdes y tierras que el color unifica.",
      deliverables: [
        "Pieza principal 4:5 (1:30)",
        "Corte 16:9 para web (1:30)",
        "Tres anuncios de 15 segundos",
      ],
    },
    stills: framesFor("PENDIENTE04", "Origen"),
    format: "6K · 4:5 · 24 fps",
    duration: "01:30",
    credits: [
      { role: "Dirección y guion", name: "Diego Fernando Galindo Noguera" },
      { role: "Música original", name: "Por confirmar" },
    ],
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
