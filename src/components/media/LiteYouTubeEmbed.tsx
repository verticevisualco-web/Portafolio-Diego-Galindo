"use client";

import { useCallback, useState } from "react";
import type { AspectRatio } from "@/data/projects";
import { aspectClass } from "@/utils/aspect";
import { YOUTUBE_PRECONNECT_ORIGINS, youtubeEmbedUrl, youtubeThumbnailChain } from "@/utils/youtube";
import { FallbackImage } from "./FallbackImage";

interface LiteYouTubeEmbedProps {
  id: string;
  title: string;
  aspectRatio?: AspectRatio;
  /** Poster local en /public; tiene prioridad sobre el thumbnail de YouTube. */
  poster?: string;
  playLabel: string;
  /** Marcar solo el reproductor visible en el primer pantallazo (LCP). */
  priority?: boolean;
  sizes?: string;
  className?: string;
}

/**
 * Patrón facade: muestra el fotograma y un botón fino de reproducción.
 * El <iframe> de youtube-nocookie se inyecta solo tras el clic del usuario.
 */
export function LiteYouTubeEmbed({
  id,
  title,
  aspectRatio = "16:9",
  poster,
  playLabel,
  priority = false,
  sizes = "100vw",
  className = "",
}: LiteYouTubeEmbedProps) {
  const [active, setActive] = useState(false);
  const [warmed, setWarmed] = useState(false);

  const warm = useCallback(() => setWarmed(true), []);
  const sources = poster ? [poster, ...youtubeThumbnailChain(id)] : youtubeThumbnailChain(id);

  return (
    <div className={`group relative overflow-hidden bg-elevated ${aspectClass[aspectRatio]} ${className}`}>
      {warmed &&
        !active &&
        YOUTUBE_PRECONNECT_ORIGINS.map((origin) => <link key={origin} rel="preconnect" href={origin} />)}

      {active ? (
        <iframe
          src={youtubeEmbedUrl(id)}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          onPointerEnter={warm}
          onFocus={warm}
          aria-label={`${playLabel}: ${title}`}
          className="absolute inset-0 h-full w-full cursor-pointer"
        >
          <FallbackImage
            sources={sources}
            alt=""
            sizes={sizes}
            priority={priority}
            className="object-cover transition-transform duration-[1200ms] ease-cine group-hover:scale-[1.015]"
          />
          <span aria-hidden className="absolute inset-0 bg-bg/20 transition-colors duration-700 ease-cine group-hover:bg-bg/5" />
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-fg/60 backdrop-blur-[2px] transition-all duration-500 ease-cine group-hover:scale-105 group-hover:border-accent md:h-20 md:w-20"
          >
            <svg viewBox="0 0 24 24" className="ml-1 h-5 w-5 fill-none stroke-fg stroke-[1.25] transition-colors duration-500 group-hover:stroke-accent md:h-6 md:w-6">
              <path d="M7 4.5v15l12-7.5-12-7.5Z" strokeLinejoin="round" />
            </svg>
          </span>
          <span aria-hidden className="eyebrow absolute bottom-4 left-4 text-fg/80 md:bottom-6 md:left-6">
            {playLabel}
          </span>
        </button>
      )}
    </div>
  );
}
