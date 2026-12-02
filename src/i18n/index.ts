import es from './es';
import en from './en';
import type { Locale } from '../data/site';

export const dictionaries = { es, en } as const;

/** Diccionario del idioma pedido. El español es la referencia de tipos. */
export function useTranslations(locale: Locale) {
  return dictionaries[locale] as typeof es;
}

/** Construye una URL respetando el base path y el idioma. */
export function localePath(locale: Locale, path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  const prefix = locale === 'es' ? base : `${base}/en`;
  return clean ? `${prefix}/${clean}` : `${prefix}/`;
}

/** Ruta a un archivo dentro de public/, con el base path aplicado. */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
