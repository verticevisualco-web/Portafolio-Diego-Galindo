export interface SocialLink {
  label: string;
  href: string;
}

export interface Milestone {
  period: string;
  title: string;
  detail: string;
}

export interface Profile {
  name: string;
  /** Nombre repartido en dos líneas para titulares a gran escala. */
  nameLines: [string, string];
  title: string;
  location: string;
  manifesto: string;
  /** Retrato en /public (p. ej. "/images/retrato.jpg"). Si falta, se muestra un fondo neutro. */
  portrait?: string;
  bio: string[];
  approach: string[];
  milestones: Milestone[];
  contact: {
    email: string;
    phone?: { display: string; href: string };
    whatsapp?: string;
    availability: string;
    responseTime: string;
  };
  socials: SocialLink[];
}

/* TODO: reemplazar los enlaces de redes por los perfiles reales. */
export const profile: Profile = {
  name: "Diego Fernando Galindo Noguera",
  nameLines: ["Diego Fernando", "Galindo Noguera"],
  title: "Realizador audiovisual · Director y editor",
  location: "Colombia · Disponible para viajar",
  manifesto: "Historias reales, filmadas con paciencia y montadas con ritmo.",
  portrait: undefined, // TODO: "/images/retrato.jpg"
  bio: [
    "Soy realizador audiovisual, director y editor. Trabajo entre la cobertura deportiva, la hospitalidad, las piezas de marca y el documental detrás de cámaras.",
    "Me interesa lo que pasa entre una acción y la siguiente: el gesto antes de la salida, el vapor de un café, el silencio de un set antes de «acción». Ahí suele estar la historia.",
  ],
  approach: [
    "Escucho primero. Cada proyecto empieza por entender qué debe sentir quien lo ve, no por la lista de planos.",
    "Ruedo con equipos pequeños y luz disponible siempre que se pueda. Así la gente se olvida de la cámara.",
    "Monto pensando en el sonido. El ritmo se decide en la línea de audio antes que en la imagen.",
  ],
  milestones: [
    {
      period: "2024 — hoy",
      title: "Director y editor independiente",
      detail: "Piezas de marca, hospitalidad y cobertura de eventos deportivos.",
    },
    {
      period: "2022 — 2024",
      title: "Cámara y montaje en productora",
      detail: "Contenido para hoteles, restaurantes y marcas de consumo.",
    },
    {
      period: "2020 — 2022",
      title: "Asistente de cámara y BTS",
      detail: "Cortometrajes y producciones independientes.",
    },
  ],
  contact: {
    email: "diego.galindo.filmmaking@gmail.com",
    phone: { display: "+57 314 330 6173", href: "tel:+573143306173" },
    whatsapp: "https://wa.me/573143306173",
    availability: "Agenda abierta para proyectos a partir de enero de 2027.",
    responseTime: "Respondo en menos de 48 horas.",
  },
  socials: [
    { label: "YouTube", href: "https://www.youtube.com/" },
    { label: "Instagram", href: "https://www.instagram.com/diego.vertice/" },
    { label: "Vimeo", href: "https://vimeo.com/" },
  ],
};
