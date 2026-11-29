import type { AspectRatio } from "@/data/projects";

/** Clases literales para que Tailwind las detecte en el escaneo. */
export const aspectClass: Record<AspectRatio, string> = {
  "16:9": "aspect-video",
  "9:16": "aspect-[9/16]",
  "4:5": "aspect-[4/5]",
};

/** Ancho máximo del reproductor según formato, para que los verticales no dominen la pantalla. */
export const playerWidthClass: Record<AspectRatio, string> = {
  "16:9": "w-full",
  "9:16": "w-full max-w-[26rem] mx-auto",
  "4:5": "w-full max-w-[36rem] mx-auto",
};
