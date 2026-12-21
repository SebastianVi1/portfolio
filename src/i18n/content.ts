export type Lang = 'es' | 'en';

type Copy = {
  meta: { title: string; description: string; constructTitle: string; constructDescription: string };
  nav: { work: string; services: string; about: string; cv: string; contact: string; cta: string; skip: string; langLabel: string };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
    secondary: string;
    note: string;
    ticker: string[];
    showcase: string;
  };
  work: { eyebrow: string; title: string; intro: string; more: string; githubAll: string };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { title: string; text: string }[];
    stepsTitle: string;
    steps: { title: string; text: string }[];
  };
  about: { eyebrow: string; title: string; paragraphs: string[]; stackTitle: string };
  cv: {
    eyebrow: string;
    title: string;
    text: string;
    open: string;
    download: string;
    openLabel: Record<Lang, string>;
    downloadLabel: Record<Lang, string>;
  };
  contact: { eyebrow: string; title: string; text: string; cta: string; other: string };
  footer: { rights: string; builtWith: string };
  ui: { visit: string; viewCode: string; caseStudy: string; back: string };
};

export const copy: Record<Lang, Copy> = {
  es: {
    meta: {
      title: 'Sebastian Villarreal | Sitios web para tu negocio',
      description:
        'Diseño y desarrollo sitios web a la medida para pequeños negocios. Cotiza por WhatsApp. Full-Stack Software Engineer.',
      constructTitle: 'Construx | Caso de estudio · Sebastian Villarreal',
      constructDescription:
        'Construx es mi producto de software para administrar obras de construcción. Así está construido: API, dashboard, landing y app iOS.',
    },
    nav: {
      work: 'Trabajos',
      services: 'Servicios',
      about: 'Sobre mí',
      cv: 'CV',
      contact: 'Contacto',
      cta: 'Cotizar',
      skip: 'Saltar al contenido',
      langLabel: 'Cambiar idioma',
    },
    hero: {
      eyebrow: 'Diseño y desarrollo web para pequeños negocios',
      title: 'Sitios web hechos a tu medida para que más clientes te encuentren y te escriban.',
      subtitle:
        'Soy Sebastian, desarrollador full-stack. Diseño y construyo tu sitio de principio a fin, rápido, claro y con un diseño que se nota.',
      cta: 'Cotiza por WhatsApp',
      secondary: 'Ver trabajos',
      note: 'Sin precios fijos: cada proyecto se cotiza según lo que tu negocio necesita.',
      ticker: ['Diseño a tu medida', 'Desarrollo web', 'Rápido en celular', 'Español e inglés', 'Cotización sin paquetes cerrados'],
      showcase: 'Sitios y apps que he construido',
    },
    work: {
      eyebrow: 'Trabajos',
      title: 'Lo que he construido',
      intro:
        'Mi proyecto principal es Construx, donde soy co-CEO y desarrollador de toda la plataforma. Debajo, sitios web y otros proyectos, cada uno por separado.',
      more: 'Otros proyectos',
      githubAll: 'Ver todos mis repositorios en GitHub',
    },
    services: {
      eyebrow: 'Servicios',
      title: 'Un sitio web completo, de la idea a la publicación',
      intro: 'Me encargo del diseño y del desarrollo. Tú me cuentas de tu negocio; yo lo convierto en un sitio que se vea profesional.',
      items: [
        {
          title: 'Diseño a tu medida',
          text: 'Un diseño pensado para tu negocio y tu público, no una plantilla genérica.',
        },
        {
          title: 'Desarrollo rápido y cuidado',
          text: 'Sitios ligeros que cargan rápido y se ven bien en celular, tableta y computadora.',
        },
        {
          title: 'Dos idiomas si lo necesitas',
          text: 'Puedo hacer tu sitio en español e inglés para llegar a más personas.',
        },
      ],
      stepsTitle: 'Cómo trabajamos',
      steps: [
        { title: 'Me escribes', text: 'Me cuentas qué hace tu negocio y qué necesitas por WhatsApp.' },
        { title: 'Te cotizo', text: 'Te paso una cotización a tu medida, sin paquetes cerrados.' },
        { title: 'Lo construyo', text: 'Diseño y desarrollo tu sitio, y lo revisamos juntos antes de publicarlo.' },
      ],
    },
    about: {
      eyebrow: 'Sobre mí',
      title: 'Sebastian Villarreal',
      paragraphs: [
        'Soy Full-Stack Software Engineer. Llevo más de 2 años construyendo aplicaciones web y móviles que resuelven problemas reales, y me importan la arquitectura limpia y la calidad por encima de los atajos.',
        'Además de los sitios para negocios, soy co-CEO y desarrollador de toda la plataforma de Construx, y construyo apps móviles y de escritorio. Si eres reclutador, ahí está el detalle técnico.',
      ],
      stackTitle: 'Tecnologías con las que trabajo',
    },
    cv: {
      eyebrow: 'CV',
      title: 'Mi currículum en una página',
      text: 'Si estás contratando, aquí están mis proyectos, habilidades y formación. En PDF, en español o en inglés.',
      open: 'Abrir',
      download: 'Descargar',
      openLabel: { es: 'Abrir el CV en español (PDF)', en: 'Abrir el CV en inglés (PDF)' },
      downloadLabel: { es: 'Descargar el CV en español (PDF)', en: 'Descargar el CV en inglés (PDF)' },
    },
    contact: {
      eyebrow: 'Contacto',
      title: '¿Hablamos de tu sitio web?',
      text: 'Escríbeme por WhatsApp y te respondo con una cotización a la medida de tu negocio.',
      cta: 'Escribir por WhatsApp',
      other: 'También puedes encontrarme aquí',
    },
    footer: { rights: 'Todos los derechos reservados.', builtWith: 'Hecho con Astro y Three.js' },
    ui: { visit: 'Visitar sitio', viewCode: 'Ver código', caseStudy: 'Ver caso de estudio', back: 'Volver al inicio' },
  },
  en: {
    meta: {
      title: 'Sebastian Villarreal | Websites for your business',
      description:
        'I design and build custom websites for small businesses. Get a quote on WhatsApp. Full-Stack Software Engineer.',
      constructTitle: 'Construx | Case study · Sebastian Villarreal',
      constructDescription:
        'Construx is my software product for managing construction projects. Here is how it is built: API, dashboard, landing page and iOS app.',
    },
    nav: {
      work: 'Work',
      services: 'Services',
      about: 'About',
      cv: 'CV',
      contact: 'Contact',
      cta: 'Get a quote',
      skip: 'Skip to content',
      langLabel: 'Switch language',
    },
    hero: {
      eyebrow: 'Web design and development for small businesses',
      title: 'Custom websites that help more customers find you and get in touch.',
      subtitle:
        "I'm Sebastian, a full-stack developer. I design and build your site from start to finish: fast, clear, and with a design people notice.",
      cta: 'Get a quote on WhatsApp',
      secondary: 'See my work',
      note: 'No fixed prices: every project is quoted based on what your business needs.',
      ticker: ['Custom design', 'Web development', 'Fast on mobile', 'Spanish and English', 'Quotes without fixed packages'],
      showcase: 'Sites and apps I have built',
    },
    work: {
      eyebrow: 'Work',
      title: "What I've built",
      intro:
        'My main project is Construx, where I am co-CEO and the developer of the whole platform. Below it, websites and other projects, each one on its own.',
      more: 'Other projects',
      githubAll: 'See all my repositories on GitHub',
    },
    services: {
      eyebrow: 'Services',
      title: 'A complete website, from idea to launch',
      intro: 'I take care of design and development. You tell me about your business; I turn it into a site that looks professional.',
      items: [
        {
          title: 'Custom design',
          text: 'A design made for your business and your audience, not a generic template.',
        },
        {
          title: 'Fast, careful development',
          text: 'Lightweight sites that load quickly and look great on phones, tablets and desktops.',
        },
        {
          title: 'Two languages if you need them',
          text: 'I can build your site in Spanish and English to reach more people.',
        },
      ],
      stepsTitle: 'How we work',
      steps: [
        { title: 'You message me', text: 'Tell me what your business does and what you need on WhatsApp.' },
        { title: 'I quote it', text: "I'll send you a custom quote, with no fixed packages." },
        { title: 'I build it', text: 'I design and develop your site, and we review it together before launch.' },
      ],
    },
    about: {
      eyebrow: 'About',
      title: 'Sebastian Villarreal',
      paragraphs: [
        "I'm a Full-Stack Software Engineer. I've spent 2+ years building web and mobile apps that solve real problems, and I care about clean architecture and quality over shortcuts.",
        "Besides websites for businesses, I'm co-CEO and the developer of the whole Construx platform, and I build mobile and desktop apps. If you're a recruiter, the technical detail is there.",
      ],
      stackTitle: 'Technologies I work with',
    },
    cv: {
      eyebrow: 'CV',
      title: 'My résumé on one page',
      text: "If you're hiring, here are my projects, skills and education. As a PDF, in English or Spanish.",
      open: 'Open',
      download: 'Download',
      openLabel: { es: 'Open the Spanish CV (PDF)', en: 'Open the English CV (PDF)' },
      downloadLabel: { es: 'Download the Spanish CV (PDF)', en: 'Download the English CV (PDF)' },
    },
    contact: {
      eyebrow: 'Contact',
      title: "Let's talk about your website",
      text: "Message me on WhatsApp and I'll reply with a quote tailored to your business.",
      cta: 'Message on WhatsApp',
      other: 'You can also find me here',
    },
    footer: { rights: 'All rights reserved.', builtWith: 'Built with Astro and Three.js' },
    ui: { visit: 'Visit site', viewCode: 'View code', caseStudy: 'Read the case study', back: 'Back to home' },
  },
};

export const stack = [
  'Java',
  'Spring Boot',
  'TypeScript',
  'React',
  'Astro',
  'Flutter',
  'Dart',
  'PostgreSQL',
  'Docker',
  'Git',
  'Linux',
];

/** Rutas equivalentes entre idiomas (para el selector y hreflang). */
export const routes = {
  home: { es: '/', en: '/en/' },
  construx: { es: '/proyectos/construx/', en: '/en/projects/construx/' },
} as const;
export type RouteKey = keyof typeof routes;
