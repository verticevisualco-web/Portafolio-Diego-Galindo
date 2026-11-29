export type ThumbnailQuality = "maxresdefault" | "sddefault" | "hqdefault" | "mqdefault";

/** Thumbnail principal. `maxresdefault` (1280×720) no existe en todos los videos: usar con fallback. */
export function youtubeThumbnail(id: string, quality: ThumbnailQuality = "maxresdefault"): string {
  return `https://i.ytimg.com/vi/${id}/${quality}.jpg`;
}

/** Cadena de calidades en orden de preferencia para el patrón facade. */
export function youtubeThumbnailChain(id: string): string[] {
  return (["maxresdefault", "sddefault", "hqdefault"] as const).map((q) => youtubeThumbnail(id, q));
}

/** Fotogramas automáticos que genera YouTube (inicio, medio y final del video). */
export function youtubeFrame(id: string, frame: 1 | 2 | 3): string {
  return `https://i.ytimg.com/vi/${id}/hq${frame}.jpg`;
}

/** URL de embed limpia en dominio sin cookies. Solo debe usarse tras interacción del usuario. */
export function youtubeEmbedUrl(id: string): string {
  const params = new URLSearchParams({
    autoplay: "1",
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
  });
  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}

/** Orígenes a los que conviene hacer preconnect al pasar el cursor sobre el reproductor. */
export const YOUTUBE_PRECONNECT_ORIGINS = [
  "https://www.youtube-nocookie.com",
  "https://www.google.com",
] as const;
