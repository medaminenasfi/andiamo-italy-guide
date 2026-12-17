import { DEFAULT_LANGUAGE, isLanguage, Language } from '../models/language';

/** Builds the URL of a page for a language: French has no prefix, others use `/ar` or `/en`. */
export function localePath(path: string, language: Language): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  const prefix = language === DEFAULT_LANGUAGE ? '' : `/${language}`;
  return clean ? `${prefix}/${clean}` : prefix || '/';
}

/** Removes query, fragment and language prefix: `/ar/parcours?x=1` becomes `parcours`. */
export function stripLocale(url: string): string {
  const segments = url.split(/[?#]/)[0].split('/').filter(Boolean);
  if (isLanguage(segments[0]) && segments[0] !== DEFAULT_LANGUAGE) {
    segments.shift();
  }
  return segments.join('/');
}
