import {
  siOpenjdk,
  siSpringboot,
  siTypescript,
  siReact,
  siAstro,
  siFlutter,
  siDart,
  siSwift,
  siPostgresql,
  siDocker,
  siGit,
  siLinux,
} from 'simple-icons';

export type StackIcon = {
  /** Ruta SVG de 24×24 (se lee solo al compilar). */
  path: string;
  /** Color de marca: va en el borde, el canto y el logo del badge. */
  color: string;
};

/**
 * Logos y colores para los badges de "Sobre mí".
 * La llave es el nombre exacto que aparece en `stack` (src/i18n/content.ts).
 * Los colores salen de simple-icons salvo donde no se verían sobre la cara oscura del badge:
 * - Java: simple-icons ya no incluye el logo de Java (se usa la marca de OpenJDK, que es negra); se usa el naranja clásico de Java.
 * - Flutter: su azul oscuro oficial no contrasta; se usa su celeste claro.
 * - Docker: se usa el azul reconocible de la ballena.
 */
export const stackIcons: Record<string, StackIcon> = {
  Java: { path: siOpenjdk.path, color: '#F89820' },
  'Spring Boot': { path: siSpringboot.path, color: `#${siSpringboot.hex}` },
  TypeScript: { path: siTypescript.path, color: `#${siTypescript.hex}` },
  React: { path: siReact.path, color: `#${siReact.hex}` },
  Astro: { path: siAstro.path, color: `#${siAstro.hex}` },
  Flutter: { path: siFlutter.path, color: '#54C5F8' },
  Dart: { path: siDart.path, color: `#${siDart.hex}` },
  Swift: { path: siSwift.path, color: `#${siSwift.hex}` },
  PostgreSQL: { path: siPostgresql.path, color: `#${siPostgresql.hex}` },
  Docker: { path: siDocker.path, color: '#2496ED' },
  Git: { path: siGit.path, color: `#${siGit.hex}` },
  Linux: { path: siLinux.path, color: `#${siLinux.hex}` },
};
