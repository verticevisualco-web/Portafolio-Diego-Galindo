# Portafolio · Diego Fernando Galindo Noguera

Portafolio audiovisual en Next.js 16 (App Router), TypeScript y Tailwind CSS v4. Pensado para desplegarse en Vercel.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # debe pasar limpio antes de cada merge
```

## Editar contenido
Todo el contenido vive en `src/data/`:

| Archivo | Contenido |
|---|---|
| `projects.ts` | Showreel y casos de estudio (reemplazar los `youtubeId` `PENDIENTE…` por los IDs reales) |
| `profile.ts` | Nombre, bio, manifiesto, retrato (`portrait`), trayectoria, contacto y redes |
| `clients.ts` | Marcas de la cinta y cifras (de ejemplo; reemplazar por las reales) |
| `gear.ts` | Equipo técnico |
| `site.ts` | Navegación, textos de interfaz y metadatos SEO |

Imágenes propias: guardarlas en `public/` y referenciarlas con `poster` / `stills` en `projects.ts` o con `portrait` en `profile.ts`.

En Vercel, definir `NEXT_PUBLIC_SITE_URL` con el dominio final (para las URLs de Open Graph).

Las reglas de arquitectura y diseño están en `CLAUDE.md`.
