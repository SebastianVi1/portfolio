# ADR-0003: Astro, empezando desde cero

- Estado: aceptado (2026-12-13)

## Contexto
Existe `SebastianVi1/portfolio` (Vite + React + TS, julio 2026), pero el diseño cambió: clientes primero (ADR-0001) y bilingüe (ADR-0002). Los clientes deben poder encontrar el sitio en buscadores.

## Decisión
Se construye un proyecto nuevo con **Astro**, sin reutilizar el repo anterior (solo se pueden rescatar ideas puntuales). React se usa solo como isla donde haga falta interactividad.

## Alternativas descartadas
- React + Vite (SPA): peor SEO por defecto y más JS al cargar.
- Next.js: más pesado de lo necesario para un sitio mayormente estático.

## Consecuencias
- Salida estática y rápida, con SEO fuerte.
- i18n por rutas (`/es`, `/en`) con el soporte nativo de Astro.
