export interface GearGroup {
  label: string;
  items: string[];
}

/* TODO: ajustar al equipo real. */
export const gear: GearGroup[] = [
  {
    label: "Cámara",
    items: ["Cuerpo cine full frame 6K", "Cuerpo B mirrorless 4K", "Grabación en log de 10 bits"],
  },
  {
    label: "Óptica",
    items: ["Primes luminosos 24 · 35 · 50 · 85 mm", "Zoom tele 70–200 mm para deporte", "Filtros ND variables y difusión"],
  },
  {
    label: "Soporte y movimiento",
    items: ["Estabilizador de tres ejes", "Slider y trípode fluido", "Rig de hombro"],
  },
  {
    label: "Luz y sonido",
    items: ["LED bicolor con softbox", "Micrófono shotgun y lavalier inalámbrico", "Grabadora de campo de 32 bits"],
  },
  {
    label: "Postproducción",
    items: ["Montaje y color en DaVinci Resolve / Premiere Pro", "Corrección y etalonaje en ACES", "Mezcla de sonido estéreo"],
  },
];
