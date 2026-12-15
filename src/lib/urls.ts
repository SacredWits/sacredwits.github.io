import type { Locale } from '../i18n/locales';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix a site path with the deploy base and ensure a trailing slash. */
export function url(path: string): string {
  const clean = ('/' + path).replace(/\/+/g, '/');
  return base + (clean.endsWith('/') ? clean : clean + '/');
}

export const homeUrl = (lang: Locale) => url(`/${lang}/`);
export const searchUrl = (lang: Locale) => url(`/${lang}/search/`);
export const trackUrl = (lang: Locale, track: string) => url(`/${lang}/${track}/`);
export const topicsUrl = (lang: Locale, track: string) => url(`/${lang}/${track}/topics/`);
export const topicUrl = (lang: Locale, track: string, subject: string) => url(`/${lang}/${track}/topics/${subject}/`);
export const stageUrl = (lang: Locale, track: string, stage: string) => url(`/${lang}/${track}/${stage}/`);
export const courseUrl = (lang: Locale, track: string, stage: string, subject: string) =>
  url(`/${lang}/${track}/${stage}/${subject}/`);
export const lessonUrl = (lang: Locale, track: string, stage: string, subject: string, lesson: string) =>
  url(`/${lang}/${track}/${stage}/${subject}/${lesson}/`);

/** Same page in another language: swap the first path segment. */
export function switchLangPath(pathname: string, to: Locale): string {
  const rest = pathname.slice(base.length).split('/').filter(Boolean).slice(1).join('/');
  return url(`/${to}/${rest}`);
}
