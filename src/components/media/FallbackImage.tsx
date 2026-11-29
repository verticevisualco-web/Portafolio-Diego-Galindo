"use client";

import Image from "next/image";
import { useState } from "react";

interface FallbackImageProps {
  /** Fuentes en orden de preferencia; si todas fallan no se renderiza nada. */
  sources: string[];
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/** `next/image` en modo `fill` con cadena de respaldo (p. ej. maxres → sd → hq). */
export function FallbackImage({ sources, alt, sizes, priority = false, className }: FallbackImageProps) {
  const [index, setIndex] = useState(0);
  const src = sources[index];
  if (!src) return null;

  return (
    <Image
      key={src}
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      onError={() => setIndex((i) => i + 1)}
    />
  );
}
