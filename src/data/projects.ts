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
 * IMPORTANTE: los `youtubeId` son marcadores ("PENDIENTE…").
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
    youtubeId: "PENDIENTE00",
    aspectRatio: "16:9",
    featured: false,
    isShowreel: true,
    role: ["Dirección", "Cámara", "Montaje y Color"],
    summary:
      "Dos minutos de deporte, hospitalidad, marca y rodaje. Un recorrido por el ritmo, la luz y las historias de los últimos tres años.",
    narrative: {
      challenge: "Condensar trabajos muy distintos en una sola pieza con identidad propia.",
      approach: "Montaje guiado por el sonido y por coincidencias de movimiento entre planos.",
      deliverables: ["Showreel 16:9 (2:00)"],
    },
    stills: [],
    format: "4K · 16:9",
    duration: "02:00",
  },
  {
    slug: "media-maraton-de-la-montana",
    title: "Kilómetro 21",
    client: "Media Maratón de la Montaña",
    category: "deporte",
    year: 2025,
    location: "Medellín, Colombia",
    youtubeId: "PENDIENTE01",
    aspectRatio: "16:9",
    featured: true,
    isShowreel: false,
    role: ["Dirección", "Cámara", "Montaje y Color"],
    summary:
      "Cobertura documental de una media maratón contada desde los últimos corredores en cruzar la meta. Esfuerzo, silencio y comunidad.",
    narrative: {
      challenge:
        "El organizador necesitaba una pieza oficial de la carrera que no se quedara en planos de salida y podio. Había una sola oportunidad de rodaje, con 4.000 corredores y luz de amanecer que cambiaba minuto a minuto.",
      approach:
        "Dos cámaras en hombro y una en moto, con ópticas largas para comprimir la multitud y aislar rostros. Seguimos a tres corredores escogidos la víspera. El montaje respira con la cadencia de la respiración y la pisada; el color conserva el frío azul del amanecer y lo deja calentar hacia la llegada.",
      deliverables: [
        "Película oficial 16:9 (3:40)",
        "Teaser 9:16 para redes (0:30)",
        "Tres retratos verticales de corredores (0:45 c/u)",
      ],
    },
    stills: framesFor("PENDIENTE01", "Kilómetro 21"),
    format: "4K · 16:9 · 50 fps",
    duration: "03:40",
    credits: [
      { role: "Dirección y montaje", name: "Diego Fernando Galindo Noguera" },
      { role: "Cámara B", name: "Por confirmar" },
      { role: "Sonido", name: "Por confirmar" },
    ],
  },
  {
    slug: "casa-del-mar-hotel",
    title: "La hora azul",
    client: "Casa del Mar Hotel Boutique",
    category: "hospitality",
    year: 2025,
    location: "Cartagena, Colombia",
    youtubeId: "PENDIENTE02",
    aspectRatio: "9:16",
    featured: true,
    isShowreel: false,
    role: ["Dirección", "Dirección de fotografía", "Montaje"],
    summary:
      "Un día completo en un hotel boutique del centro histórico, del primer café a la cena en la terraza. Pensado para verse en vertical.",
    narrative: {
      challenge:
        "El hotel quería contenido para reservas directas que se sintiera como estar allí, sin el lenguaje de folleto turístico. Se rodaba con el hotel en operación y huéspedes reales.",
      approach:
        "Rodaje en vertical nativo con estabilizador y luz natural, completada con una sola fuente suave en interiores. Planos de detalle (texturas, vapor, manos) y movimientos lentos que siguen la luz del día. El sonido ambiente del patio y la cocina hace de banda sonora.",
      deliverables: [
        "Pieza principal 9:16 (1:00)",
        "Seis cápsulas para historias (0:15)",
        "Banco de 40 fotogramas para web",
      ],
    },
    stills: framesFor("PENDIENTE02", "La hora azul"),
    format: "4K · 9:16 · 24 fps",
    duration: "01:00",
    credits: [
      { role: "Dirección y fotografía", name: "Diego Fernando Galindo Noguera" },
      { role: "Producción", name: "Por confirmar" },
    ],
  },
  {
    slug: "detras-de-ceniza",
    title: "Detrás de «Ceniza»",
    client: "Cortometraje independiente",
    category: "cine-bts",
    year: 2024,
    location: "Bogotá, Colombia",
    youtubeId: "PENDIENTE03",
    aspectRatio: "16:9",
    featured: true,
    isShowreel: false,
    role: ["Dirección", "Cámara", "Montaje"],
    summary:
      "Documental del rodaje de un cortometraje de época en cinco noches. El trabajo invisible del equipo, contado sin entrevistas a cámara.",
    narrative: {
      challenge:
        "Registrar el rodaje sin interferir con un set pequeño, oscuro y con poco tiempo. La producción quería una pieza para festivales y para agradecer al equipo.",
      approach:
        "Cámara ligera y lentes luminosos para trabajar con la luz del propio set, siempre fuera del eje de la cámara principal. Estructura observacional: las voces del equipo aparecen en off, captadas en el momento. El color respeta el look del cortometraje para que ambas piezas dialoguen.",
      deliverables: [
        "Documental BTS 16:9 (8:20)",
        "Tráiler del BTS (1:10)",
        "Fotogramas para prensa",
      ],
    },
    stills: framesFor("PENDIENTE03", "Detrás de «Ceniza»"),
    format: "4K · 2.39:1 en 16:9 · 24 fps",
    duration: "08:20",
    credits: [
      { role: "Dirección y cámara BTS", name: "Diego Fernando Galindo Noguera" },
      { role: "Dirección del cortometraje", name: "Por confirmar" },
    ],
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
