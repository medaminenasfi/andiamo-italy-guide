import { LocalizedText } from './checklist';

export const GLOSSARY_CATEGORIES = [
  'tunisie',
  'candidature',
  'visa',
  'arrivee',
  'logement',
] as const;
export type GlossaryCategory = (typeof GLOSSARY_CATEGORIES)[number];

export interface GlossaryEntry {
  readonly id: string;
  /** The word as students meet it: Italian, Tunisian Arabic or an acronym. */
  readonly term: string;
  readonly termLang: 'it' | 'ar' | 'fr';
  /** Arabic script of a Tunisian term, if any. */
  readonly arabic?: string;
  readonly category: GlossaryCategory;
  readonly definition: LocalizedText;
  /** Page that explains it in detail. */
  readonly page?: string;
}
