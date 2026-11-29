const ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

/**
 * Extrae el ID de 11 caracteres desde un ID directo o cualquier URL habitual
 * de YouTube (watch, youtu.be, shorts, embed, live, nocookie).
 */
export function extractYouTubeId(input: string): string | null {
  const value = input.trim();
  if (ID_PATTERN.test(value)) return value;

  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = url.pathname.slice(1).split("/")[0] ?? "";
      return ID_PATTERN.test(id) ? id : null;
    }

    if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
      const v = url.searchParams.get("v");
      if (v && ID_PATTERN.test(v)) return v;

      const [, kind, id] = url.pathname.split("/");
      if (kind && ["embed", "shorts", "live", "v"].includes(kind) && id && ID_PATTERN.test(id)) {
        return id;
      }
    }
  } catch {
    // No es una URL válida
  }
  return null;
}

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
