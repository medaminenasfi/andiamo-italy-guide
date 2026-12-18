import { inject } from '@angular/core';
import { Route, Routes } from '@angular/router';
import { CONTENT_PATHS, ContentPath } from '../generated/content-paths';
import { Language } from './core/models/language';
import { PAGE_IDS } from './core/routing/pages';
import { ContentService } from './core/services/content.service';
import { LanguageService } from './core/services/language.service';

const notFound = () => import('./features/not-found/not-found').then((m) => m.NotFound);
const contentPage = () =>
  import('./features/content-page/content-page').then((m) => m.ContentPageView);

/** Section pages with their own layout; other content paths use the generic page. */
const SECTION_PAGES: Partial<Record<ContentPath, Route['loadComponent']>> = {
  parcours: () => import('./features/parcours/parcours').then((m) => m.Parcours),
  'apres-arrivee': () =>
    import('./features/apres-arrivee/apres-arrivee').then((m) => m.ApresArrivee),
  garant: () => import('./features/garant/garant').then((m) => m.Garant),
  programmes: () => import('./features/programmes/programmes').then((m) => m.Programmes),
  'dates-limites': () =>
    import('./features/dates-limites/dates-limites').then((m) => m.DatesLimites),
  lexique: () => import('./features/lexique/lexique').then((m) => m.Lexique),
  budget: () => import('./features/budget/budget').then((m) => m.Budget),
};

const checklists = () => import('../generated/data/checklists').then((m) => m.default);
const guarantors = () => import('../generated/data/guarantors').then((m) => m.default);
const programs = () => import('../generated/data/programs').then((m) => m.default);
const deadlines = () => import('../generated/data/deadlines').then((m) => m.default);
const glossary = () => import('../generated/data/glossary').then((m) => m.default);
const costs = () => import('../generated/data/costs').then((m) => m.default);
const universitalyStatuses = () =>
  import('../generated/data/universitaly-statuses').then((m) => m.default);

const contentIndex = () => inject(ContentService).index();

const SECTION_DATA: Partial<Record<ContentPath, Route['resolve']>> = {
  parcours: { checklists },
  garant: { guarantors },
  programmes: { programs },
  'dates-limites': { deadlines, programs },
  lexique: { glossary },
  budget: { costs },
};

/** Interactive pages that are not written in Markdown. */
const TOOL_ROUTES: Routes = [
  {
    path: 'checklists',
    title: 'pages.checklists',
    resolve: { groups: checklists, statuses: universitalyStatuses },
    loadComponent: () => import('./features/checklists/checklists').then((m) => m.Checklists),
  },
];

function contentRoute(path: ContentPath): Route {
  return {
    path,
    pathMatch: 'full',
    resolve: {
      content: () => inject(ContentService).page(path),
      index: contentIndex,
      ...SECTION_DATA[path],
    },
    loadComponent: SECTION_PAGES[path] ?? contentPage,
  };
}

function pageRoutes(): Routes {
  const built = new Set<string | undefined>([
    ...CONTENT_PATHS,
    ...TOOL_ROUTES.map(({ path }) => path),
  ]);
  const missing = PAGE_IDS.filter((id) => !built.has(id));
  if (missing.length) {
    // Every menu entry must lead to a page: fail the build rather than ship a 404.
    throw new Error(`No route for page ${missing.join(', ')}`);
  }
  return [
    {
      path: '',
      pathMatch: 'full',
      title: 'pages.home',
      resolve: { index: contentIndex },
      loadComponent: () => import('./features/home/home').then((m) => m.Home),
    },
    ...CONTENT_PATHS.map(contentRoute),
    ...TOOL_ROUTES,
    // Explicit path so the page is prerendered; the build copies it to 404.html.
    { path: '404', title: 'pages.notFound', data: { noindex: true }, loadComponent: notFound },
    { path: '**', title: 'pages.notFound', data: { noindex: true }, loadComponent: notFound },
  ];
}

function languageRoute(path: string, language: Language): Route {
  return {
    path,
    resolve: { language: () => inject(LanguageService).activate(language) },
    children: pageRoutes(),
  };
}

export const routes: Routes = [
  languageRoute('ar', 'ar'),
  languageRoute('en', 'en'),
  languageRoute('', 'fr'),
];
