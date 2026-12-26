import type { Locale, SiteDictionary } from './types';
import { es } from './es';
import { en } from './en';

export const DEFAULT_LOCALE: Locale = 'es';
export const SUPPORTED_LOCALES: readonly Locale[] = ['es', 'en'];

const dictionaries: Record<Locale, SiteDictionary> = { es, en };

export function getDictionary(locale: Locale): SiteDictionary {
  return dictionaries[locale];
}

/**
 * Maps a path in either locale to its equivalent path in the target locale.
 * Spanish (default) has no prefix; English uses `/en`.
 */
export function getLocalizedPath(rawPath: string, targetLocale: Locale): string {
  const clean = rawPath === '' ? '/' : rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  const withoutTrailing = clean.length > 1 ? clean.replace(/\/+$/, '') : '/';
  const basePath =
    withoutTrailing === '/en'
      ? '/'
      : withoutTrailing.startsWith('/en/')
        ? withoutTrailing.slice(3)
        : withoutTrailing;

  if (targetLocale === 'es') {
    return basePath;
  }
  return basePath === '/' ? '/en/' : `/en${basePath}`;
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === 'es' ? 'en' : 'es';
}
