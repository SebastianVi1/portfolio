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
| CVs en PDF | `src/assets/cvs/` (si cambia un PDF, regenerar también su imagen en `preview/`) |
| WhatsApp, email y enlaces | `src/config/site.ts` |
| Colores y tipografía | `src/styles/global.css` |
| Escena 3D del hero | `src/components/Hero.astro` (bloque `<script>`) |
| Caso de estudio de Construx | `src/views/ConstruxPage.astro` |

## Deploy (Cloudflare Workers)

Sitio estático: `wrangler.jsonc` publica `./dist` como Workers Static Assets (no usa adaptador).

| Paso | Comando |
|---|---|
| Build | `bun run build` |
| Deploy | `npx wrangler deploy` |
| Probar sin publicar | `npx wrangler deploy --dry-run` |

Astro 7 exige Node 22.23.4 o superior; si el build remoto falla en la instalación o la compilación, fija la versión con la variable `NODE_VERSION`.

## Notas

- El naranja (`--cx`) es **exclusivo de Construx**; el resto del sitio usa el acento turquesa.
- Para habilitar sitemap y URLs canónicas, agregar `site: 'https://tu-dominio.com'` en `astro.config.mjs`.
