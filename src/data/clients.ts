export interface ClientMark {
  name: string;
  /** Estilo tipográfico del nombre en la cinta, para dar variedad visual sin logos. */
  style: "serif" | "serif-italic" | "sans" | "sans-bold";
}

export interface Metric {
  value: string;
  label: string;
}

/* TODO: reemplazar por clientes y cifras reales (o por logos SVG en /public/clients). */
export const clients: ClientMark[] = [
  { name: "Casa del Mar", style: "serif-italic" },
  { name: "CAFÉ DE ALTURA", style: "sans-bold" },
  { name: "Media Maratón", style: "serif" },
  { name: "Ceniza Films", style: "sans" },
  { name: "Hotel Alcázar", style: "serif-italic" },
  { name: "RÍO NEGRO FC", style: "sans-bold" },
  { name: "Mesa Larga", style: "serif" },
  { name: "Altitud Running", style: "sans" },
];

export const metrics: Metric[] = [
  { value: "120+", label: "Piezas entregadas" },
  { value: "40", label: "Marcas y clientes" },
  { value: "6", label: "Años filmando" },
  { value: "2.1M", label: "Reproducciones" },
];
