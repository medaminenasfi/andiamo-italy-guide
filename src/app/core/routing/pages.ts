export const PAGE_IDS = [
  'parcours',
  'checklists',
  'garant',
  'dates-limites',
  'programmes',
  'apres-arrivee',
  'logement',
  'villes',
  'budget',
  'lexique',
  'faq',
  'a-propos',
] as const;

/** Page identifier: also its URL segment and its key under `pages` in the translations. */
export type PageId = (typeof PAGE_IDS)[number];

export interface NavGroup {
  readonly id: 'before' | 'find' | 'after' | 'resources';
  readonly pages: readonly PageId[];
}

export const NAV_GROUPS: readonly NavGroup[] = [
  { id: 'before', pages: ['parcours', 'checklists', 'garant', 'dates-limites'] },
  { id: 'find', pages: ['programmes'] },
  { id: 'after', pages: ['apres-arrivee', 'logement', 'villes', 'budget'] },
  { id: 'resources', pages: ['lexique', 'faq', 'a-propos'] },
];

/** Shown directly in the desktop header; everything else is in the menu. */
export const HEADER_PAGES: readonly PageId[] = [
  'parcours',
  'programmes',
  'checklists',
  'apres-arrivee',
  'logement',
];
