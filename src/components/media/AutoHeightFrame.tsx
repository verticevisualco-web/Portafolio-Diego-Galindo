"use client";

import { useEffect, useRef, useState } from "react";

interface AutoHeightFrameProps {
  src: string;
  title: string;
  className?: string;
}

/**
 * Iframe de una página del mismo sitio (en /public) que ajusta su altura al contenido,
 * para que se lea como parte de la página y no tenga barra de scroll propia.
 */
export function AutoHeightFrame({ src, title, className = "" }: AutoHeightFrameProps) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(1200);

  useEffect(() => {
    const frame = ref.current;
    if (!frame) return;
    let observer: ResizeObserver | undefined;

    const measure = () => {
      const doc = frame.contentDocument;
      if (doc?.documentElement) setHeight(doc.documentElement.scrollHeight);
    };
    const onLoad = () => {
      measure();
      const body = frame.contentDocument?.body;
      if (body) {
        observer?.disconnect();
        observer = new ResizeObserver(measure);
        observer.observe(body);
      }
    };

    frame.addEventListener("load", onLoad);
    if (frame.contentDocument?.readyState === "complete") onLoad();
    window.addEventListener("resize", measure);
    return () => {
      frame.removeEventListener("load", onLoad);
      window.removeEventListener("resize", measure);
      observer?.disconnect();
    };
  }, []);

  return (
    <iframe
      ref={ref}
      src={src}
      title={title}
      loading="lazy"
      style={{ height }}
      className={`block w-full border-0 ${className}`}
    />
  );
}
