# ADR-0002: Sitio bilingüe español e inglés

- Estado: aceptado (2026-12-13)

## Contexto
Los clientes pequeños probablemente son hispanohablantes; los reclutadores pueden ser internacionales.

## Decisión
El portfolio se publica en español e inglés. **El español es el idioma por defecto**; el inglés es una opción que el visitante puede elegir.

## Consecuencias
- Hay que elegir una solución de i18n en el stack (pendiente).
- Todo el contenido se escribe dos veces; el español se redacta primero.
- Se incluye un selector de idioma visible. Estrategia de URLs sugerida: español en la raíz (`/`) e inglés en `/en` (Astro lo soporta con `prefixDefaultLocale: false`).
