import { GlossaryCategory, GlossaryEntry } from '../models/glossary';
import { Language } from '../models/language';

/** Lower case without accents, so "qbadha" or "ricevuta" match however they are typed. */
function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();
}

/** Matches the term, its Arabic script and the definition in the visitor's language. */
export function filterGlossary(
  entries: readonly GlossaryEntry[],
  query: string,
  category: GlossaryCategory | '',
  language: Language,
): GlossaryEntry[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  return entries.filter((entry) => {
    const text = normalize([entry.term, entry.arabic, entry.definition[language]].join(' '));
    return (!category || entry.category === category) && words.every((word) => text.includes(word));
  });
}
