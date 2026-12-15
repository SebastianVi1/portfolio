# ADR-0004: Hero con 3D ligero de fondo y CTA principal por WhatsApp

- Estado: aceptado (2026-12-13)

## Contexto
Sebastian quiere que el diseño destaque (usando Three.js o similar), pero el sitio es para captar **clientes** (ADR-0001) y está construido con Astro para ser rápido y tener buen SEO (ADR-0003). Se pidieron cuatro canales de contacto, lo que diluye el CTA.

## Decisión
- **3D:** una escena ligera de fondo/objeto en el hero, con el mensaje y el CTA encima. Se carga de forma diferida (isla de Astro), con versión estática en dispositivos débiles y cuando el usuario prefiere `prefers-reduced-motion`.
- **CTA principal:** botón de **WhatsApp** con mensaje precargado.
- **Canales secundarios** (sección de contacto, más abajo): formulario de cotización, email y agendar llamada.
- **Oferta:** sitio web completo (diseño + desarrollo). El deploy lo hace Sebastian por su cuenta.
- **Precios:** no se publican. Todo se cotiza por WhatsApp según las necesidades del cliente.

## Alternativas descartadas
- 3D como protagonista interactivo o scroll narrativo 3D: más pesado en móvil y compite con el CTA.
- Cuatro CTAs con el mismo peso: dilución de la conversión.

## Consecuencias
- Hace falta presupuesto de rendimiento (peso del bundle 3D, LCP) y una imagen/fallback estático.
- No hay sección de precios ni paquetes con tarifa; el copy debe explicar que la cotización es a medida.
- Hay que decidir el servicio de formularios y la herramienta de agenda (pendiente).
