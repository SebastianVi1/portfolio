// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Español por defecto en "/", inglés en "/en" (ADR-0002).
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  // Agregar `site: 'https://tu-dominio.com'` cuando exista el dominio (habilita sitemap y URLs canónicas).
});
