# Portfolio de Sebastian Villarreal — Contexto y glosario

Lenguaje compartido del proyecto. Si un término cambia, se actualiza aquí primero.

## Glosario

| Término | Significado |
|---|---|
| **Portfolio** | El sitio web público de Sebastian. Es a la vez una landing de servicios y un currículum técnico. |
| **Cliente** | Dueño de una pequeña empresa que necesita un sitio web independiente. Audiencia **primaria**. |
| **Reclutador** | Persona que evalúa a Sebastian para un empleo full-stack. Audiencia **secundaria**. |
| **Hero** | Primera pantalla del sitio. Habla al **cliente**. |
| **CTA principal** | Acción principal del hero: escribir por WhatsApp para cotizar. |
| **Escena 3D** | Fondo o objeto Three.js del hero; ligero, diferido, con fallback estático. |
| **Caso de estudio** | Proyecto presentado con problema, solución y resultado (no solo un enlace al repo). |
| **Proyecto de cliente** | Sitio hecho para un negocio real. Se nombra por su dominio: `creditdaniela.com` (repo `daniela-ruiz-credit`). |
| **Sitio de ejemplo** | Sitio hecho para mostrar capacidades, sin cliente real. Hoy: JCMF (`jcmf-web-page-gx1u.vercel.app`). Se rotula como ejemplo. |
| **Construx** | SaaS de administración de obras. Sebastian es co-CEO y el desarrollador de toda la plataforma. Proyecto principal del portfolio. Dominio `construxmx.com`. Su color de marca es el naranja, exclusivo de Construx. |
| **Proyecto de ingeniería** | Producto propio o técnico (ej. Construx, Calm Mind, MagnetPlay, FNotch, stillframe). |
| **CV** | Currículum en PDF de una página, en español e inglés. Sección propia (`#cv`) dirigida al **reclutador**. |

## Audiencias (ver ADR-0001)

1. **Clientes** (pequeñas empresas): mandan en el hero y el CTA.
2. **Reclutadores**: encuentran secciones de ingeniería, proyectos técnicos y CV más abajo.

## Idiomas (ver ADR-0002)

Español (por defecto, en `/`) e inglés (opcional, en `/en`).

## Stack (ver ADR-0003)

Astro, proyecto nuevo (no se reutiliza `SebastianVi1/portfolio`).

## Hero y contacto (ver ADR-0004)

- 3D ligero de fondo en el hero, con fallback estático.
- CTA principal: WhatsApp. Secundarios: formulario, email, agendar llamada.
- Sin precios publicados: se cotiza por WhatsApp según las necesidades del cliente.
- Oferta: sitio web completo. El deploy lo hace Sebastian.

## Trabajos (ver ADR-0005)

Construx grande (principal) → luego cada proyecto por separado: creditdaniela.com, sitio de ejemplo JCMF, Calm Mind, MagnetPlay, FNotch, stillframe.

## Visual y tono (ver ADR-0006)

Oscuro con acento turquesa `#19E3D4` (ADR-0007). **El naranja (`#FF6A1F`) está reservado para Construx** y no se usa en el resto del sitio. El azul clásico se considera básico. Voz cercana y sin jerga.

## Estructura (ver ADR-0008)

Una página de detalle para Construx; el resto de proyectos como tarjetas.

## Implementación (primera versión)

- Tipografía: Space Grotesk (títulos) e Inter (texto), autoalojadas con Fontsource; son las mismas que usa la landing de Construx.
- Hero 3D: malla de icosaedro en Three.js, carga diferida; no se monta con `prefers-reduced-motion`, ahorro de datos, menos de 4 núcleos o menos de 4 GB de RAM (queda el resplandor estático).
- Morfado de la escena: al pasar el puntero por un marco del hero (creditdaniela, JCMF, Calm Mind) la malla se transforma en moneda, torre u orbe con ondas, y vuelve a la esfera al salir. Solo con puntero real (no en táctil) y solo si la escena 3D corre. Mantiene el turquesa: el naranja sigue siendo exclusivo de Construx.
- WhatsApp: número de México (`+52`), confirmado; ver `src/config/site.ts`.
- Sin dominio propio por ahora (decisión de Sebastian); el sitio se publica en la URL que dé el hosting.

## Preguntas abiertas

- Servicio de formularios y herramienta de agenda (hoy el contacto es WhatsApp, email y redes).
- Presupuesto de rendimiento del 3D (peso, LCP) y fallback.
