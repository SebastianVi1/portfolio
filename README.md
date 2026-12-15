# Portfolio — Sebastian Villarreal

Sitio web personal en **Astro**, bilingüe (español por defecto en `/`, inglés en `/en`), con una escena 3D ligera (Three.js) en el hero.

El contexto, el glosario y las decisiones de diseño están en [`CONTEXT.md`](./CONTEXT.md) y [`docs/adr/`](./docs/adr).

## Comandos

```sh
bun install
bun run dev      # servidor de desarrollo en http://localhost:4321
bun run build    # genera ./dist
bun run preview  # sirve ./dist
bun run check    # revisa tipos de Astro/TypeScript
```

## Dónde se edita cada cosa

| Qué | Dónde |
|---|---|
| Textos en español e inglés | `src/i18n/content.ts` |
| Proyectos y sus tarjetas | `src/data/projects.ts` (imágenes en `src/assets/projects/`) |
| WhatsApp, email y enlaces | `src/config/site.ts` |
| Colores y tipografía | `src/styles/global.css` |
| Escena 3D del hero | `src/components/Hero.astro` (bloque `<script>`) |
| Caso de estudio de Construx | `src/views/ConstruxPage.astro` |

## Notas

- El naranja (`--cx`) es **exclusivo de Construx**; el resto del sitio usa el acento turquesa.
- Para habilitar sitemap y URLs canónicas, agregar `site: 'https://tu-dominio.com'` en `astro.config.mjs`.
