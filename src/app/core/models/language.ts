export const LANGUAGES = ['fr', 'ar', 'en'] as const;

export type Language = (typeof LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = 'fr';

export interface LanguageInfo {
  readonly code: Language;
  readonly dir: 'ltr' | 'rtl';
  /** Name shown in the language itself. */
  readonly label: string;
  readonly shortLabel: string;
  readonly ogLocale: string;
  readonly dateLocale: string;
}

export const LANGUAGE_INFO: Readonly<Record<Language, LanguageInfo>> = {
  fr: {
    code: 'fr',
    dir: 'ltr',
    label: 'Français',
    shortLabel: 'FR',
    ogLocale: 'fr_FR',
    dateLocale: 'fr-FR',
  },
  ar: {
    code: 'ar',
    dir: 'rtl',
    label: 'العربية',
    shortLabel: 'عربي',
    ogLocale: 'ar_TN',
    dateLocale: 'ar-TN',
  },
  en: {
    code: 'en',
    dir: 'ltr',
    label: 'English',
    shortLabel: 'EN',
    ogLocale: 'en_GB',
    dateLocale: 'en-GB',
  },
};

export function isLanguage(value: unknown): value is Language {
  return LANGUAGES.some((language) => language === value);
}
