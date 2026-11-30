export interface ClientMark {
  name: string;
  /** Estilo tipográfico del nombre en la cinta, para dar variedad visual sin logos. */
  style: "serif" | "serif-italic" | "sans" | "sans-bold";
}

export interface Metric {
  value: string;
  label: string;
}

/* Clientes y proyectos reales. Para usar logos, añadir SVG en /public/clients. */
export const clients: ClientMark[] = [
  { name: "Andes Epic", style: "sans-bold" },
  { name: "Turrim Dei", style: "serif-italic" },
  { name: "NIDO", style: "sans-bold" },
  { name: "Vértice Visual", style: "serif" },
];

/* Cifras ocultas por ahora: la sección solo aparece si esta lista tiene elementos. */
export const metrics: Metric[] = [];
