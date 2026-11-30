# CLAUDE.md — Portafolio Audiovisual Personal

## 1. Propósito del proyecto
Sitio web de portafolio personal de **Diego Fernando Galindo Noguera**, realizador audiovisual, director y editor enfocado en narrativa visual, cobertura deportiva, hospitalidad (hoteles y gastronomía), piezas de marca y documentales *behind the scenes* (cortometrajes y producciones).
- **Objetivo principal:** Presentar un *Showreel* protagonista y casos de estudio completos que demuestren criterio visual, ejecución técnica y capacidad narrativa.
- **Alcance:** Enfoque 100% audiovisual tradicional y cinematográfico (no incluir secciones ni menciones de flujos de IA).

## 2. Stack técnico y despliegue
- **Framework:** Next.js (App Router) + TypeScript.
- **Estilos:** Tailwind CSS conectado a CSS Custom Properties definidos en `src/styles/tokens.css`.
- **Alojamiento web:** GitHub + Vercel (debe compilar limpio con `npm run build` sin errores de tipos ni imágenes sin configurar).
- **Alojamiento de video:** YouTube (`youtube-nocookie.com`).

## 3. Reglas de arquitectura y código
1. **Separación de datos:** Todo el contenido (proyectos, fichas técnicas, bio, enlaces) vive exclusivamente en `src/data/` con interfaces TypeScript estrictas. Ningún componente debe tener textos o URLs hardcodeadas.
2. **Rendimiento crítico en YouTube (`LiteYouTubeEmbed`):**
   - Nunca renderizar múltiples `<iframe>` de YouTube activos al cargar la página.
   - Usar patrón *Facade*: mostrar primero el fotograma/thumbnail en alta resolución (`maxresdefault.jpg` o poster local en `public/`), metadatos limpios y un botón de reproducción fino.
   - Inyectar el `<iframe>` de `https://www.youtube-nocookie.com/embed/{id}?autoplay=1&rel=0&modestbranding=1` únicamente tras la interacción del usuario.
3. **Estructura de cada Caso de Estudio (`src/data/projects.ts`):**
   - `slug`, `title`, `client`, `category` (`"deporte" | "hospitality" | "cine-bts" | "marca"`), `year`, `location`.
   - `youtubeId`, `aspectRatio` (`"16:9" | "9:16" | "4:5"`), `featured` (boolean), `isShowreel` (boolean).
   - `role`: array de roles desempeñados (ej. `["Dirección", "Cámara", "Montaje y Color"]`).
   - `summary`: resumen ejecutivo de 2 líneas.
   - `narrative`: objeto con `challenge` (contexto/reto), `approach` (decisiones visuales, cámara, luz, ritmo) y `deliverables` (piezas entregadas).
   - `stills`: galería de fotogramas clave del proyecto.

## 4. Dirección de arte y UI ("Elegante y fina")
- **Estética:** Minimalismo cinematográfico editorial. Mucho aire negativo, líneas divisoras finas (`1px`), ausencia de sombras pesadas o gradientes llamativos.
- **Paleta obligatoria (`src/styles/tokens.css`):**
  - `--bg-primary: #0C0C0E`
  - `--bg-elevated: #151518`
  - `--border-subtle: rgba(244, 241, 234, 0.10)`
  - `--text-primary: #F4F1EA`
  - `--text-secondary: #9E9A93`
  - `--accent-gold: #C6A972` (champán / bronce suave; con moderación en estados activos, enlaces y detalles clave)
- **Tipografía:** Instrument Serif (titulares) + Plus Jakarta Sans (cuerpo y metadatos). Combinación de fuente Serif editorial para titulares principales y Sans-serif geométrica limpia para textos largos y fichas técnicas (`tabular-nums` en años y duraciones).
- **Animaciones:** Sutiles y fluidas (`cubic-bezier(0.22, 1, 0.36, 1)`), sin rebotes ni efectos invasivos.

## 5. Instrucciones de ejecución inicial
Cuando inicies el proyecto:
1. Genera primero la configuración base (`src/styles/tokens.css`, `next.config.ts`, `src/utils/youtube.ts` y `src/data/projects.ts` con 4 proyectos de ejemplo realistas basados en las categorías definidas).
2. Construye el componente `LiteYouTubeEmbed.tsx` y `MetadataRow.tsx`.
3. Implementa la página principal (`src/app/page.tsx`) y la vista dinámica de caso de estudio (`src/app/proyectos/[slug]/page.tsx`).
4. Verifica que `npm run build` pase sin advertencias antes de dar por cerrada cada fase.

## 6. Notas de implementación (estado actual)
- Next.js 16: `params` en páginas dinámicas es una `Promise` (usar `await params`).
- Tailwind v4: los tokens se exponen como utilidades en `src/app/globals.css` (`@theme inline`): `bg-bg`, `bg-elevated`, `border-line`, `text-fg`, `text-muted`, `text-accent`, `font-serif`, `font-sans`, `ease-cine`.
- Textos de interfaz (navegación, etiquetas, botones) viven en `src/data/site.ts`.
- Todos los proyectos de `src/data/projects.ts` usan videos reales de YouTube; un proyecto puede tener varios videos (`extraVideos`). Las imágenes fallidas se ocultan con elegancia (`FallbackImage`).
- Lenguaje de UI (home): navegación en píldoras flotantes + menú a pantalla completa (`PillNav`), hero a sangre con showreel en capa modal (`ShowreelHero`), proyectos apilados con `position: sticky` (`StackedProjects`), "Sobre mí" en dos columnas (`sections/AboutSplit`), cinta de marcas + cifras (`sections/ClientsMarquee`) y pie con el nombre a gran escala (`Footer`).
- Contenido de esas secciones: `src/data/clients.ts` (marcas y cifras de ejemplo; reemplazar por las reales). Retrato opcional en `profile.portrait`.
- Animación al entrar en pantalla: `<Reveal>` (respeta `prefers-reduced-motion`).
- Páginas interiores: encabezado común `layout/PageHero` (titular en serif itálica), tarjetas `rounded-[1.25rem] border-line bg-elevated`, botón por defecto en píldora con círculo dorado (`ui/Button`, variantes `pill | line | text`).
