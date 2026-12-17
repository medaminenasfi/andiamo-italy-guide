import { Injectable } from '@angular/core';
import { Translation, TranslocoLoader } from '@jsverse/transloco';
import { Language } from '../models/language';

/** Each language is a lazy chunk, so a visitor downloads only the one in use. */
const LOADERS: Readonly<Record<Language, () => Promise<{ default: Translation }>>> = {
  fr: () => import('../../../i18n/fr.json'),
  ar: () => import('../../../i18n/ar.json'),
  en: () => import('../../../i18n/en.json'),
};

@Injectable({ providedIn: 'root' })
export class TranslationLoader implements TranslocoLoader {
  getTranslation(language: Language): Promise<Translation> {
    return LOADERS[language]().then((module) => module.default);
  }
}
