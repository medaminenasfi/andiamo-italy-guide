import { inject } from '@angular/core';
import { Route, Routes } from '@angular/router';
import { CONTENT_PATHS, ContentPath } from '../generated/content-paths';
import { Language } from './core/models/language';
import { PAGE_IDS, PageId } from './core/routing/pages';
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
};

const contentIndex = () => inject(ContentService).index();

function contentRoute(path: ContentPath): Route {
  return {
    path,
    pathMatch: 'full',
    resolve: { content: () => inject(ContentService).page(path), index: contentIndex },
    loadComponent: SECTION_PAGES[path] ?? contentPage,
  };
}

function comingSoon(id: PageId): Route {
  return {
    path: id,
    title: `pages.${id}`,
    data: { page: id, noindex: true },
    loadComponent: () => import('./features/coming-soon/coming-soon').then((m) => m.ComingSoon),
  };
}

function pageRoutes(): Routes {
  const built: readonly string[] = CONTENT_PATHS;
  return [
    {
      path: '',
      pathMatch: 'full',
      title: 'pages.home',
      resolve: { index: contentIndex },
      loadComponent: () => import('./features/home/home').then((m) => m.Home),
    },
    ...CONTENT_PATHS.map(contentRoute),
    ...PAGE_IDS.filter((id) => !built.includes(id)).map(comingSoon),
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
