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

/**
 * Logos para los badges de "Sobre mí" (rutas SVG de 24×24, se leen solo al compilar).
 * La llave es el nombre exacto que aparece en `stack` (src/i18n/content.ts).
 * Java usa la marca de OpenJDK: simple-icons ya no incluye el logo de Java.
 */
export const stackIcons: Record<string, string> = {
  Java: siOpenjdk.path,
  'Spring Boot': siSpringboot.path,
  TypeScript: siTypescript.path,
  React: siReact.path,
  Astro: siAstro.path,
  Flutter: siFlutter.path,
  Dart: siDart.path,
  Swift: siSwift.path,
  PostgreSQL: siPostgresql.path,
  Docker: siDocker.path,
  Git: siGit.path,
  Linux: siLinux.path,
};
