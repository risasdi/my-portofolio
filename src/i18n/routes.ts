import { getRelativeLocaleUrl } from 'astro:i18n';
import { identity, translations, type Locale } from './translations';

export const subpages = ['case-study', 'mini-app', 'about'] as const;
export const pages = ['home', ...subpages] as const;
export type Page = typeof pages[number];
export const locales = Object.keys(translations) as Locale[];

export function pageUrl(lang: Locale, page: Page) {
  return getRelativeLocaleUrl(lang, page === 'home' ? '' : page).replace(/\/$/, '') || '/';
}

export function whatsappUrl(lang: Locale) {
  return 'https://wa.me/' + identity.phone + '?text=' + encodeURIComponent(translations[lang].greeting);
}
