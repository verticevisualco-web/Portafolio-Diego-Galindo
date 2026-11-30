export interface GearGroup {
  label: string;
  items: string[];
}

/* Capacidades según la descripción de Diego. Para listar modelos concretos, añadirlos a cada grupo. */
export const gear: GearGroup[] = [
  {
    label: "Producción",
    items: ["Cobertura de eventos", "Producciones de alto nivel", "Equipo propio"],
  },
  {
    label: "Iluminación",
    items: ["Línea cine para producción", "Kits portátiles para creación de contenido"],
  },
  {
    label: "Postproducción",
    items: ["Montaje", "Edición de audio", "Motion graphics"],
  },
  {
    label: "Contenido y estrategia",
    items: [
      "Planificación de contenidos",
      "Estudio de tráfico de cuentas",
      "Análisis de métricas globales y tendencias",
      "Flujo apoyado en IA: optimización de piezas, tareas rutinarias de edición y motion graphics",
    ],
  },
];
