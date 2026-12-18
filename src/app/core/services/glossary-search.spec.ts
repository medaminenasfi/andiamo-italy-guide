import { GlossaryEntry } from '../models/glossary';
import { filterGlossary } from './glossary-search';

const entry = (
  id: string,
  term: string,
  category: GlossaryEntry['category'],
  fr: string,
  arabic?: string,
): GlossaryEntry => ({
  id,
  term,
  termLang: 'it',
  arabic,
  category,
  definition: { fr, ar: fr, en: fr },
});

describe('filterGlossary', () => {
  const entries = [
    entry('questura', 'Questura', 'arrivee', 'Préfecture de police.'),
    entry('qbadha', 'Qbadha', 'tunisie', 'Recette des finances.', 'القباضة'),
    entry('affitto', 'Affitto', 'logement', 'Loyer, location.'),
  ];
  const ids = (list: readonly GlossaryEntry[]) => list.map(({ id }) => id);

  it('searches terms, Arabic script and definitions without accents', () => {
    expect(ids(filterGlossary(entries, 'prefecture', '', 'fr'))).toEqual(['questura']);
    expect(ids(filterGlossary(entries, 'القباضة', '', 'fr'))).toEqual(['qbadha']);
    expect(ids(filterGlossary(entries, 'AFFITTO', '', 'fr'))).toEqual(['affitto']);
  });

  it('filters by theme', () => {
    expect(ids(filterGlossary(entries, '', 'tunisie', 'fr'))).toEqual(['qbadha']);
    expect(filterGlossary(entries, '', '', 'fr')).toHaveLength(3);
  });
});
