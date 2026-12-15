import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/content';

import construxHeroEs from '../assets/projects/construx-hero-es.png';
import construxHeroEn from '../assets/projects/construx-hero-en.png';
import credit from '../assets/projects/creditdaniela.png';
import jcmf from '../assets/projects/jcmf.png';
import calmHome from '../assets/projects/calmmind-home.jpg';
import calmChat from '../assets/projects/calmmind-chat.jpg';
import magnetplay from '../assets/projects/magnetplay.png';
import stillframe from '../assets/projects/stillframe.jpg';
import fnotchIcon from '../assets/projects/fnotch-icon.svg';

type L10n = Record<Lang, string>;

export type Project = {
  id: string;
  name: string;
  badge: L10n;
  description: L10n;
  tags: string[];
  /** Imagen principal. `kind` decide cómo se encuadra. */
  image: {
    src: ImageMetadata;
    /** Captura distinta por idioma; si falta, se usa `src`. */
    srcByLang?: Record<Lang, ImageMetadata>;
    alt: L10n;
    kind: 'screen' | 'phone' | 'icon';
    fit?: 'cover' | 'contain';
    bg?: string;
  };
  /** Segunda imagen opcional (solo apps móviles). */
  image2?: ImageMetadata;
  links: { live?: string; repo?: string };
};

export const construx: Project = {
  id: 'construx',
  name: 'Construx',
  badge: { es: 'SaaS · Co-CEO y desarrollador', en: 'SaaS · Co-CEO and developer' },
  description: {
    es: 'Software de administración de obras para constructoras y contratistas. Organiza las obras por fases, asigna tareas y equipos, sube planos, sigue el cronograma de Gantt y controla presupuestos y gastos en un solo espacio de trabajo.',
    en: 'Construction management software for builders and contractors. It organizes projects by phase, assigns tasks and crews, stores plans, tracks the Gantt schedule and controls budgets and expenses in a single workspace.',
  },
  tags: ['Spring Boot', 'PostgreSQL', 'React', 'Astro', 'iOS', 'Docker'],
  image: {
    src: construxHeroEs,
    srcByLang: { es: construxHeroEs, en: construxHeroEn },
    alt: {
      es: 'Página principal de Construx: «Toma el control de cada proyecto de construcción», con un panel de ejemplo de obras y su avance',
      en: 'Construx home page: "Take Control of Every Construction Project", with a sample dashboard of sites and their progress',
    },
    kind: 'screen',
  },
  links: { live: 'https://construxmx.com' },
};

export const others: Project[] = [
  {
    id: 'creditdaniela',
    name: 'creditdaniela.com',
    badge: { es: 'Sitio de cliente', en: 'Client website' },
    description: {
      es: 'Sitio bilingüe para DR Financial USA, una empresa de reparación de crédito en Estados Unidos. Diseño editorial en tonos vino y dorado, con animaciones suaves.',
      en: 'Bilingual website for DR Financial USA, a credit repair company in the United States. Editorial design in wine and gold tones, with smooth animations.',
    },
    tags: ['Astro', 'TypeScript', 'Tailwind', 'GSAP'],
    image: {
      src: credit,
      alt: {
        es: 'Página principal de creditdaniela.com con el título «Credit Daniela»',
        en: 'creditdaniela.com home page with the title "Credit Daniela"',
      },
      kind: 'screen',
    },
    links: { live: 'https://creditdaniela.com' },
  },
  {
    id: 'jcmf',
    name: 'JCMF Constructora',
    badge: { es: 'Sitio de ejemplo', en: 'Sample website' },
    description: {
      es: 'Sitio de ejemplo para una constructora, con una escena 3D de un edificio. Muestra lo que puedo hacer en diseño y desarrollo web.',
      en: 'Sample website for a construction company, with a 3D scene of a building. It shows what I can do in web design and development.',
    },
    tags: ['Astro', 'React', 'TypeScript'],
    image: {
      src: jcmf,
      alt: {
        es: 'Página principal de JCMF Constructora con un edificio en 3D',
        en: 'JCMF Constructora home page with a 3D building',
      },
      kind: 'screen',
      // Captura muy panorámica: se muestra completa sobre el mismo fondo claro del sitio.
      fit: 'contain',
      bg: '#f3f7fb',
    },
    links: {
      live: 'https://jcmf-web-page-gx1u.vercel.app',
      repo: 'https://github.com/SebastianVi1/jcmf-web-page',
    },
  },
  {
    id: 'calm-mind',
    name: 'Calm Mind',
    badge: { es: 'App móvil', en: 'Mobile app' },
    description: {
      es: 'App móvil de bienestar mental: seguimiento del estado de ánimo, contenido de audio con IA, meditación y atención profesional.',
      en: 'Mental wellness mobile app: mood tracking, AI-powered audio content, meditation and professional care.',
    },
    tags: ['Flutter', 'Dart'],
    image: {
      src: calmHome,
      alt: { es: 'Pantalla de inicio de Calm Mind', en: 'Calm Mind home screen' },
      kind: 'phone',
    },
    image2: calmChat,
    links: { repo: 'https://github.com/SebastianVi1/calm_mind' },
  },
  {
    id: 'magnetplay',
    name: 'MagnetPlay',
    badge: { es: 'Plataforma de streaming', en: 'Streaming platform' },
    description: {
      es: 'Plataforma personal de streaming para explorar y reproducir películas. Frontend en React y TypeScript, y backend en Spring Boot con autenticación JWT.',
      en: 'Personal streaming platform to browse and play movies. React and TypeScript frontend, and a Spring Boot backend with JWT authentication.',
    },
    tags: ['React', 'TypeScript', 'Spring Boot'],
    image: {
      src: magnetplay,
      alt: { es: 'Página de inicio de MagnetPlay con películas por categoría', en: 'MagnetPlay home page with movies by category' },
      kind: 'screen',
    },
    links: { repo: 'https://github.com/SebastianVi1/magnetPlay-deployment' },
  },
  {
    id: 'fnotch',
    name: 'FNotch',
    badge: { es: 'Código abierto · macOS', en: 'Open source · macOS' },
    description: {
      es: 'App gratuita y de código abierto para macOS: acercas el puntero al notch y se despliega un pequeño panel; lo alejas y desaparece.',
      en: 'Free, open source macOS app: move your pointer to the notch and a small panel drops down; move away and it is gone.',
    },
    tags: ['Swift', 'macOS'],
    image: { src: fnotchIcon, alt: { es: 'Ícono de FNotch', en: 'FNotch icon' }, kind: 'icon' },
    links: { repo: 'https://github.com/SebastianVi1/FNotch' },
  },
  {
    id: 'stillframe',
    name: 'Stillframe',
    badge: { es: 'Código abierto · Windows', en: 'Open source · Windows' },
    description: {
      es: 'Widget para Windows 11 que muestra una carpeta de fotos como presentación, detrás de los íconos y de las ventanas.',
      en: 'Windows 11 widget that shows a folder of photos as a slideshow, behind desktop icons and application windows.',
    },
    tags: ['C#', '.NET'],
    image: {
      src: stillframe,
      alt: { es: 'Stillframe mostrando una presentación de fotos', en: 'Stillframe showing a photo slideshow' },
      kind: 'screen',
    },
    links: { repo: 'https://github.com/SebastianVi1/stillframe' },
  },
];
