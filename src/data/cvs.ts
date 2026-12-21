import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/content';
import pdfEs from '../assets/cvs/SebastianV_Es.pdf?url';
import pdfEn from '../assets/cvs/SebastianV_En.pdf?url';
import previewEs from '../assets/cvs/preview/cv-es.png';
import previewEn from '../assets/cvs/preview/cv-en.png';

interface Cv {
  /** Nombre del idioma, escrito en ese mismo idioma. */
  name: string;
  pdf: string;
  /** Primera página del PDF como imagen. Hay que regenerarla si cambia el PDF. */
  preview: ImageMetadata;
  /** Nombre con el que se guarda el archivo al descargarlo. */
  filename: string;
}

export const cvs: Record<Lang, Cv> = {
  es: { name: 'Español', pdf: pdfEs, preview: previewEs, filename: 'Sebastian-Villarreal-CV-ES.pdf' },
  en: { name: 'English', pdf: pdfEn, preview: previewEn, filename: 'Sebastian-Villarreal-CV-EN.pdf' },
};
