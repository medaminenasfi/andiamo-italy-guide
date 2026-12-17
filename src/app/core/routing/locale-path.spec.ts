import { localePath, stripLocale } from './locale-path';

describe('localePath', () => {
  it('leaves French unprefixed and prefixes the other languages', () => {
    expect(localePath('', 'fr')).toBe('/');
    expect(localePath('parcours', 'fr')).toBe('/parcours');
    expect(localePath('', 'ar')).toBe('/ar');
    expect(localePath('/parcours/', 'en')).toBe('/en/parcours');
  });
});

describe('stripLocale', () => {
  it('removes language, query and fragment', () => {
    expect(stripLocale('/')).toBe('');
    expect(stripLocale('/ar')).toBe('');
    expect(stripLocale('/ar/parcours?lang=it#top')).toBe('parcours');
    expect(stripLocale('/parcours/visa')).toBe('parcours/visa');
  });

  it('does not mistake a page starting like a language for a prefix', () => {
    expect(stripLocale('/argent')).toBe('argent');
  });
});
