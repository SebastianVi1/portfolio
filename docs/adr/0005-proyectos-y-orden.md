# ADR-0005: Proyectos destacados y orden de la sección de trabajos

- Estado: aceptado (2026-12-13)

## Contexto
Hay 40 repos públicos; mostrarlos todos diluye los mejores. El hero habla a clientes (ADR-0001), pero el proyecto más fuerte es un producto de ingeniería.

## Decisión
Orden de la sección de trabajos:

1. **Construx** (destacado grande): SaaS del que Sebastian es co-CEO y desarrollador de toda la plataforma, full-stack: Spring Boot, PostgreSQL, dashboard Vite, landing Astro, app iOS, Docker Compose. Dominio: **construxmx.com**.
2. **Sitios web** (justo debajo), presentados por su dominio, no por el nombre del repo:
   - **creditdaniela.com** (repo `daniela-ruiz-credit`): sitio real de un cliente. Sebastian confirmó que tiene permiso para mostrarlo.
   - **JCMF** (repo `jcmf-web-page`, https://jcmf-web-page-gx1u.vercel.app): **sitio de ejemplo**, no es de un cliente real. No tiene dominio propio y se enlaza por su URL de Vercel. Debe rotularse como "ejemplo / demo" para no hacerlo pasar por un cliente.
3. **Cada uno de los demás proyectos, de forma individual** (una entrada propia por proyecto, sin agruparlos): Calm Mind, MagnetPlay, FNotch, stillframe.

El resto de los repos no se muestran en el sitio; se enlaza a GitHub.

## Evidencia
Por ahora no hay testimonios ni resultados medibles. Las capturas salen de los sitios en vivo y de los repos. Los casos de estudio se centran en problema, solución y stack, y se añaden resultados cuando existan.

## Consecuencias
- Hay que tomar capturas de los sitios desplegados.
- Falta saber qué hace cada proyecto secundario para escribir su descripción.
- La URL de Vercel de JCMF (`-gx1u`) difiere de la que figura como homepage del repo (`jcmf-web-page.vercel.app`); se usa la que dio Sebastian.
