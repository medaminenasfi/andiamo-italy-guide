import { Program, University } from '../models/program';
import {
  DEFAULT_FILTERS,
  filterPrograms,
  filtersFromParams,
  filtersToParams,
  sortPrograms,
  withParam,
} from './program-search';

function university(id: string, name: string, guideFee: number, official?: number): University {
  return {
    id,
    name,
    city: name,
    region: 'R',
    portal: 'https://example.org',
    guideFee,
    fee: official
      ? {
          amount: official,
          academicYear: null,
          note: null,
          sourceUrl: 'https://x.it',
          lastVerified: '2026-12-18',
        }
      : null,
    note: null,
  };
}

function program(id: string, name: string, patch: Partial<Program> = {}): Program {
  return {
    id,
    name,
    nameLang: 'en',
    university: 'pv',
    degree: 'bachelor',
    language: 'en',
    field: 'engineering',
    city: 'Pavia',
    access: 'open',
    tests: [],
    note: null,
    officialUrl: 'https://x.it',
    lastVerified: '2026-12-18',
    status: 'unverified',
    ...patch,
  };
}

describe('program search', () => {
  const universities = new Map([
    ['pv', university('pv', 'Università di Pavia', 35)],
    ['me', university('me', 'Università di Messina', 30, 40)],
  ]);
  const programs = [
    program('ai', 'Artificial Intelligence', { field: 'computer-science' }),
    program('eco', 'Economia aziendale', {
      university: 'me',
      city: 'Messina',
      language: 'it',
      degree: 'master',
    }),
    program('bio', 'Bioingegneria', { language: 'it' }),
  ];
  const none = new Set<string>();
  const ids = (list: readonly Program[]) => list.map(({ id }) => id);

  it('searches names, universities and cities without accents or case', () => {
    const find = (query: string) =>
      ids(filterPrograms(programs, { ...DEFAULT_FILTERS, query }, universities, none));
    expect(find('universita messina')).toEqual(['eco']);
    expect(find('  INTELLIGENCE ')).toEqual(['ai']);
    expect(find('pavia')).toEqual(['ai', 'bio']);
  });

  it('combines filters, favourites and a shared selection', () => {
    const filters = { ...DEFAULT_FILTERS, language: 'it' as const };
    expect(ids(filterPrograms(programs, filters, universities, none))).toEqual(['eco', 'bio']);
    expect(
      ids(
        filterPrograms(programs, { ...filters, favourites: true }, universities, new Set(['bio'])),
      ),
    ).toEqual(['bio']);
    expect(
      ids(filterPrograms(programs, { ...DEFAULT_FILTERS, shared: ['ai'] }, universities, none)),
    ).toEqual(['ai']);
  });

  it('sorts by name, then by the official fee before the guide fee', () => {
    expect(ids(sortPrograms(programs, 'name', universities, 'fr'))).toEqual(['ai', 'bio', 'eco']);
    expect(ids(sortPrograms(programs, 'fee', universities, 'fr'))).toEqual(['ai', 'bio', 'eco']);
    expect(ids(sortPrograms(programs, 'city', universities, 'fr'))).toEqual(['eco', 'ai', 'bio']);
  });

  it('reads and writes shareable links, ignoring unknown values', () => {
    const filters = filtersFromParams(
      new URLSearchParams('q=data&degree=master&lang=klingon&sort=fee&ids=ai,bio'),
    );
    expect(filters).toEqual({
      ...DEFAULT_FILTERS,
      query: 'data',
      degree: 'master',
      sort: 'fee',
      shared: ['ai', 'bio'],
    });
    expect(filtersToParams(filters).toString()).toBe('q=data&degree=master&ids=ai%2Cbio&sort=fee');
    expect(filtersToParams(DEFAULT_FILTERS).toString()).toBe('');
  });

  it('turns favourites into an explicit list only when sharing', () => {
    const filters = { ...DEFAULT_FILTERS, favourites: true };
    expect(filtersToParams(filters).toString()).toBe('fav=1');
    expect(filtersToParams(filters, ['ai', 'eco']).toString()).toBe('ids=ai%2Ceco');
  });

  it('changes one parameter and validates it', () => {
    const filters = { ...DEFAULT_FILTERS, query: 'data ', field: 'engineering' as const };
    expect(withParam(filters, 'degree', 'master')).toEqual({ ...filters, degree: 'master' });
    expect(withParam(filters, 'access', 'secret').access).toBe('');
    expect(withParam(filters, 'field', '').field).toBe('');
  });
});
