import type { APIRoute } from 'astro';
import { locales, pages, pageUrl } from '../i18n/routes';

export const GET: APIRoute = ({site}) => {
  const urls = locales.flatMap(lang => pages.map(page =>
    '<url><loc>' + new URL(pageUrl(lang, page), site).href + '</loc></url>'));
  return new Response('<?xml version="1.0" encoding="UTF-8"?>' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>');
};
