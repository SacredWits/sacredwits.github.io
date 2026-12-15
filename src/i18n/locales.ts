/** Site languages, in the same order as the language shelves on sacredwits.com. */
export const locales = ['en', 'ur-latn', 'ur', 'ar', 'hi', 'bn'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

/**
 * name:  short native name (shown on the language button).
 * label: native name with the English name, as on sacredwits.com (shown in the language list).
 */
export const localeMeta: Record<Locale, { name: string; label: string; htmlLang: string; dir: 'ltr' | 'rtl' }> = {
  en: { name: 'English', label: 'English', htmlLang: 'en', dir: 'ltr' },
  'ur-latn': { name: 'Roman Urdu', label: 'Roman Urdu · Hinglish', htmlLang: 'ur-Latn', dir: 'ltr' },
  ur: { name: 'اردو', label: 'اردو · Urdu', htmlLang: 'ur', dir: 'rtl' },
  ar: { name: 'العربية', label: 'العربية · Arabic', htmlLang: 'ar', dir: 'rtl' },
  hi: { name: 'हिन्दी', label: 'हिन्दी · Hindi', htmlLang: 'hi', dir: 'ltr' },
  bn: { name: 'বাংলা', label: 'বাংলা · Bengali', htmlLang: 'bn', dir: 'ltr' },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
