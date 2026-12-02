/**
 * Datos de contacto y perfiles.
 * Cambiá estos valores y se actualizan en todo el sitio.
 */
export const site = {
  name: 'Daylan Arias Masis',
  shortName: 'Daylan Arias',
  initials: 'DA',
  email: 'daylanarias59@gmail.com',
  phone: '+506 8618 8511',
  phoneHref: 'tel:+50686188511',
  city: 'Cartago, Costa Rica',
  timezone: 'America/Costa_Rica',
  github: 'https://github.com/daylanarias1',
  githubUser: 'daylanarias1',
  linkedin: 'https://www.linkedin.com/in/daylanarias',
  linkedinHandle: '/in/daylanarias',
  cv: { es: 'assets/cv.pdf', en: 'assets/cv-en.pdf' },

  /** Creá un formulario gratis en formspree.io y pegá el código aquí (ej. "xyzabcde").
   *  Si queda vacío, el formulario envía por FormSubmit (gratis, sin cuenta) al `email` de arriba. */
  formspreeId: '',
} as const;

export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'es';
