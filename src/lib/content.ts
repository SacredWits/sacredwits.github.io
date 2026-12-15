import { getCollection, type CollectionEntry } from 'astro:content';
import { isLocale, locales, type Locale } from '../i18n/locales';
import { getStage, getSubject, getTrack, stages, type Stage, type Track } from '../config/curriculum';
import { lessonUrl } from './urls';

export type Lesson = CollectionEntry<'lessons'> & {
  lang: Locale;
  track: Track['slug'];
  stage: Stage['slug'];
  subject: string;
  /** Folder name without the number, used in the URL. */
  slug: string;
  /** Number from the folder name; decides the order. */
  order: number;
  url: string;
};

let cache: Promise<Lesson[]> | undefined;

/**
 * Every lesson file, checked against the map in config/curriculum.ts.
 * Entry ids look like `<track>/<stage>/<subject>/<NN-name>/<lang>`.
 */
export function getAllLessons(): Promise<Lesson[]> {
  cache ??= getCollection('lessons').then((entries) => {
    const lessons = entries.map((e): Lesson => {
      const where = `Lesson "${e.id}"`;
      const parts = e.id.split('/');
      if (parts.length !== 5) {
        throw new Error(`${where} must live at lessons/<track>/<stage>/<subject>/<NN-name>/<lang>.md`);
      }
      const [track, stage, subject, folder, lang] = parts;
      if (!getTrack(track)) throw new Error(`${where}: unknown track "${track}"`);
      if (!getStage(stage)) throw new Error(`${where}: unknown stage "${stage}"`);
      if (!getSubject(track, subject, stage)) throw new Error(`${where}: unknown subject "${subject}" for track "${track}", stage "${stage}"`);
      if (!isLocale(lang)) throw new Error(`${where}: file name must be one of ${locales.join(', ')}`);
      const m = folder.match(/^(\d+)-(.+)$/);
      if (!m) throw new Error(`${where}: folder "${folder}" must start with a number, like 01-${folder}`);
      const slug = m[2];
      return Object.assign(e, {
        lang,
        track: track as Track['slug'],
        stage: stage as Stage['slug'],
        subject,
        slug,
        order: Number(m[1]),
        url: lessonUrl(lang, track, stage, subject, slug),
      });
    });
    return lessons.sort((a, b) => a.order - b.order);
  });
  return cache;
}

/** Lessons in one language, optionally narrowed down. */
export async function getLessons(
  lang: Locale,
  where: Partial<Pick<Lesson, 'track' | 'stage' | 'subject'>> = {},
): Promise<Lesson[]> {
  return (await getAllLessons()).filter(
    (l) =>
      l.lang === lang &&
      (!where.track || l.track === where.track) &&
      (!where.stage || l.stage === where.stage) &&
      (!where.subject || l.subject === where.subject),
  );
}

export const isReady = (l: Lesson) => l.data.status === 'published';

/** Lessons listed under "Explore by topic": those of stages that use the track's subjects. */
export const inTopics = (l: Lesson) => !getStage(l.stage)?.subjects;

/** How many readable lessons exist, for the cards. */
export async function countReady(lang: Locale, where: Parameters<typeof getLessons>[1] = {}) {
  return (await getLessons(lang, where)).filter(isReady).length;
}

/** Same lesson in every language it exists in -> URL. */
export async function getTranslations(l: Lesson): Promise<Partial<Record<Locale, string>>> {
  const same = (await getAllLessons()).filter(
    (x) => x.track === l.track && x.stage === l.stage && x.subject === l.subject && x.slug === l.slug && isReady(x),
  );
  return Object.fromEntries(same.map((x) => [x.lang, x.url]));
}

/** Order stages are listed in on topic pages: basics first. */
export const stageOrder = stages.map((s) => s.slug);
