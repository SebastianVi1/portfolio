import type { Lang } from '../i18n/content';

/** Número de WhatsApp en formato internacional, sin "+" ni espacios. México (+52), confirmado. */
export const WHATSAPP_NUMBER = '526741178755';

export const EMAIL = 'sebastianvh86@gmail.com';
export const GITHUB = 'https://github.com/SebastianVi1';
export const LINKEDIN = 'https://www.linkedin.com/in/sebastianvil';

const waMessage: Record<Lang, string> = {
  es: 'Hola Sebastian, me gustaría cotizar un sitio web para mi negocio.',
  en: "Hi Sebastian, I'd like a quote for a website for my business.",
};

export const waLink = (lang: Lang) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessage[lang])}`;
