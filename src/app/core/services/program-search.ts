import {
  Access,
  ACCESS_TYPES,
  Degree,
  DEGREES,
  Field,
  FIELDS,
  Program,
  TEACHING_LANGUAGES,
  TeachingLanguage,
  University,
} from '../models/program';

export const PROGRAM_SORTS = ['name', 'university', 'city', 'fee'] as const;
export type ProgramSort = (typeof PROGRAM_SORTS)[number];

/** Query parameters that a select control sets. */
export type FilterParam = 'degree' | 'lang' | 'field' | 'city' | 'access' | 'sort';

export interface ProgramFilters {
  readonly query: string;
  readonly degree: Degree | '';
  readonly language: TeachingLanguage | '';
  readonly field: Field | '';
  readonly city: string;
  readonly access: Access | '';
  /** Only the visitor's own favourites. */
  readonly favourites: boolean;
  /** Programmes chosen in a shared link; null when none was shared. */
  readonly shared: readonly string[] | null;
  readonly sort: ProgramSort;
}

export const DEFAULT_FILTERS: ProgramFilters = {
  query: '',
  degree: '',
  language: '',
  field: '',
  city: '',
  access: '',
  favourites: false,
  shared: null,
  sort: 'name',
};

/** Fee shown for a university: the official amount when read, else the one cited in the guide. */
export function applicationFee(university: University): number {
  return university.fee?.amount ?? university.guideFee;
}

/** Lower case without accents, so "universita" finds "Università". */
function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();
}

export function filterPrograms(
  programs: readonly Program[],
  filters: ProgramFilters,
  universities: ReadonlyMap<string, University>,
  favourites: ReadonlySet<string>,
): Program[] {
  const words = normalize(filters.query).split(/\s+/).filter(Boolean);
  return programs.filter((program) => {
    const text = normalize(
      [program.name, universities.get(program.university)?.name, program.city].join(' '),
    );
    return (
      words.every((word) => text.includes(word)) &&
      (!filters.degree || program.degree === filters.degree) &&
      (!filters.language || program.language === filters.language) &&
      (!filters.field || program.field === filters.field) &&
      (!filters.city || program.city === filters.city) &&
      (!filters.access || program.access === filters.access) &&
      (!filters.favourites || favourites.has(program.id)) &&
      (!filters.shared || filters.shared.includes(program.id))
    );
  });
}

export function sortPrograms(
  programs: readonly Program[],
  sort: ProgramSort,
  universities: ReadonlyMap<string, University>,
  locale: string,
): Program[] {
  const collator = new Intl.Collator(locale, { sensitivity: 'base' });
  const universityName = (program: Program) => universities.get(program.university)?.name ?? '';
  const fee = (program: Program) => {
    const university = universities.get(program.university);
    return university ? applicationFee(university) : Infinity;
  };
  const byKey: Record<ProgramSort, (a: Program, b: Program) => number> = {
    name: () => 0,
    university: (a, b) => collator.compare(universityName(a), universityName(b)),
    city: (a, b) => collator.compare(a.city, b.city),
    fee: (a, b) => fee(a) - fee(b),
  };
  return [...programs].sort((a, b) => byKey[sort](a, b) || collator.compare(a.name, b.name));
}

function pick<T extends string>(values: readonly T[], value: string | null): T | '' {
  return values.find((item) => item === value) ?? '';
}

/** Reads filters from a shared link; unknown values are ignored. */
export function filtersFromParams(params: URLSearchParams): ProgramFilters {
  const shared = params.get('ids');
  return {
    query: params.get('q') ?? '',
    degree: pick(DEGREES, params.get('degree')),
    language: pick(TEACHING_LANGUAGES, params.get('lang')),
    field: pick(FIELDS, params.get('field')),
    city: params.get('city') ?? '',
    access: pick(ACCESS_TYPES, params.get('access')),
    favourites: params.get('fav') === '1',
    shared: shared ? shared.split(',').filter(Boolean) : null,
    sort: pick(PROGRAM_SORTS, params.get('sort')) || 'name',
  };
}

/**
 * Writes filters as a query string, leaving defaults out.
 * With `favourites`, the visitor's favourites become an explicit list someone else can open.
 */
export function filtersToParams(
  filters: ProgramFilters,
  favourites?: readonly string[],
): URLSearchParams {
  const shared = favourites && filters.favourites ? favourites : filters.shared;
  const entries: [string, string][] = [
    ['q', filters.query.trim()],
    ['degree', filters.degree],
    ['lang', filters.language],
    ['field', filters.field],
    ['city', filters.city],
    ['access', filters.access],
    ['fav', filters.favourites && !favourites ? '1' : ''],
    ['ids', shared?.join(',') ?? ''],
    ['sort', filters.sort === 'name' ? '' : filters.sort],
  ];
  return new URLSearchParams(entries.filter(([, value]) => value));
}

/** Changes one parameter; the value is checked the same way as in a shared link. */
export function withParam(
  filters: ProgramFilters,
  param: FilterParam,
  value: string,
): ProgramFilters {
  const params = filtersToParams(filters);
  params.set(param, value);
  return { ...filtersFromParams(params), query: filters.query };
}
