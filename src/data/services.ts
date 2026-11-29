export interface Service {
  id: string;
  label: string;
  title: string;
  description: string;
  includes: string[];
  idealFor: string;
}

/* TODO: ajustar alcance real de cada servicio. */
export const services: Service[] = [
  {
    id: "deporte",
    label: "Cobertura deportiva",
    title: "Eventos y atletas, contados desde dentro.",
    description:
      "Cobertura de carreras, torneos y atletas con una mirada documental: ritmo, esfuerzo y comunidad más allá del podio.",
    includes: [
      "Preproducción y selección de historias",
      "Rodaje multicámara con ópticas largas",
      "Película oficial del evento",
      "Cortes verticales para redes en 24–48 h",
    ],
    idealFor: "Organizadores, clubes y marcas deportivas.",
  },
  {
    id: "hospitality",
    label: "Hospitality",
    title: "Hoteles y restaurantes que se sienten antes de llegar.",
    description:
      "Piezas para reservas directas y redes: luz natural, texturas y el pulso real del lugar, sin lenguaje de folleto.",
    includes: [
      "Visita técnica y guion de recorrido",
      "Rodaje nativo 9:16 y 16:9",
      "Pieza principal y cápsulas para historias",
      "Banco de fotogramas para web",
    ],
    idealFor: "Hoteles boutique, restaurantes y grupos gastronómicos.",
  },
  {
    id: "marca",
    label: "Piezas de marca",
    title: "Historias de marca con criterio cinematográfico.",
    description:
      "Del concepto al color: piezas que explican por qué una marca existe, a través de personas y gestos concretos.",
    includes: [
      "Concepto creativo y guion",
      "Dirección y dirección de fotografía",
      "Montaje, color y mezcla de sonido",
      "Versiones para cada formato y plataforma",
    ],
    idealFor: "Marcas de producto, café de especialidad y consumo.",
  },
  {
    id: "cine-bts",
    label: "Cine / BTS",
    title: "El rodaje también es una película.",
    description:
      "Documentales detrás de cámaras para cortometrajes y producciones, filmados sin interferir con el set.",
    includes: [
      "Cámara ligera y discreta en set",
      "Estructura observacional",
      "Documental BTS y tráiler",
      "Fotogramas para prensa y festivales",
    ],
    idealFor: "Productoras, cortometrajes y largometrajes independientes.",
  },
];
