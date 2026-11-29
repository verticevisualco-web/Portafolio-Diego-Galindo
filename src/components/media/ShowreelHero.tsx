"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import { youtubeEmbedUrl, youtubeThumbnailChain } from "@/utils/youtube";
import { FallbackImage } from "./FallbackImage";

interface ShowreelHeroProps {
  showreel: Project;
  nameLines: [string, string];
  title: string;
  manifesto: string;
  location: string;
  labels: { watch: string; close: string; scrollHint: string; showreel: string };
}

/**
 * Portada a pantalla completa: fotograma del showreel como fondo, nombre en serif
 * itálica y un botón fino. El reproductor se abre en una capa modal y el <iframe>
 * solo existe mientras esa capa está abierta.
 */
export function ShowreelHero({ showreel, nameLines, title, manifesto, location, labels }: ShowreelHeroProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);

  const open = () => {
    setPlaying(true);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onClose = () => setPlaying(false);
    el.addEventListener("close", onClose);
    return () => el.removeEventListener("close", onClose);
  }, []);

  const sources = showreel.poster
    ? [showreel.poster, ...youtubeThumbnailChain(showreel.youtubeId)]
    : youtubeThumbnailChain(showreel.youtubeId);

  return (
    <section className="film-grain relative h-[100svh] min-h-[36rem] overflow-hidden bg-elevated">
      <FallbackImage
        sources={sources}
        alt=""
        sizes="100vw"
        priority
        className="scale-[1.03] object-cover opacity-70 grayscale-[35%]"
      />
      {/* Velado: oscurece la parte superior para el texto y deja un calor dorado muy leve abajo */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-bg/80 via-bg/20 to-bg" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-accent/[0.07] to-transparent" />

      <div className="container-editorial relative flex h-full flex-col justify-between pb-8 pt-[calc(var(--nav-height)+2.5rem)] md:pb-10">
        <div className="reveal max-w-5xl">
          <h1 className="font-serif text-5xl italic leading-[0.9] tracking-tight sm:text-7xl md:text-8xl lg:text-[8.5rem]">
            <span className="block">{nameLines[0]}</span>
            <span className="block">{nameLines[1]}</span>
          </h1>
          <p className="mt-6 text-xs uppercase tracking-[0.22em] text-muted">{title}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.22em] text-muted">{location}</p>
        </div>

        <div className="reveal flex flex-col gap-10 [animation-delay:200ms] md:flex-row md:items-end md:justify-between">
          <p className="max-w-sm font-serif text-2xl leading-snug text-fg md:text-3xl">{manifesto}</p>

          <button
            type="button"
            onClick={open}
            className="group flex cursor-pointer items-center gap-5 self-start md:self-auto"
          >
            <span className="flex h-20 w-20 items-center justify-center rounded-full border border-fg/40 backdrop-blur-sm transition-all duration-700 ease-cine group-hover:scale-105 group-hover:border-accent md:h-24 md:w-24">
              <svg viewBox="0 0 24 24" aria-hidden className="ml-1 h-5 w-5 fill-none stroke-fg stroke-[1.25] transition-colors duration-500 group-hover:stroke-accent">
                <path d="M7 4.5v15l12-7.5-12-7.5Z" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="text-left">
              <span className="block text-sm text-fg transition-colors duration-500 group-hover:text-accent">{labels.watch}</span>
              {showreel.duration && (
                <span className="block text-xs tabular-nums text-muted">
                  {labels.showreel} · {showreel.duration}
                </span>
              )}
            </span>
          </button>

          <span aria-hidden className="hidden items-center gap-3 text-xs uppercase tracking-[0.22em] text-muted md:flex">
            {labels.scrollHint}
            <span className="relative h-10 w-px overflow-hidden bg-line">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollhint_2.4s_var(--ease-cinematic)_infinite] bg-accent" />
            </span>
          </span>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label={showreel.title}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto w-[min(92vw,80rem)] max-w-none bg-transparent p-0 backdrop:bg-bg/95 backdrop:backdrop-blur-sm"
      >
        <div className="relative aspect-video bg-bg">
          {playing && (
            <iframe
              src={youtubeEmbedUrl(showreel.youtubeId)}
              title={showreel.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          )}
        </div>
        <button
          type="button"
          onClick={close}
          className="mt-4 ml-auto flex cursor-pointer items-center gap-3 text-sm text-muted transition-colors duration-500 hover:text-fg"
        >
          {labels.close} <span aria-hidden>✕</span>
        </button>
      </dialog>
    </section>
  );
}
