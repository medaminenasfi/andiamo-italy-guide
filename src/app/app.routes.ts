import { inject } from '@angular/core';
import { Route, Routes } from '@angular/router';
import { Language } from './core/models/language';
import { PAGE_IDS, PageId } from './core/routing/pages';
import { LanguageService } from './core/services/language.service';

const notFound = () => import('./features/not-found/not-found').then((m) => m.NotFound);

function comingSoon(id: PageId): Route {
  return {
    path: id,
    title: `pages.${id}`,
    data: { page: id, noindex: true },
    loadComponent: () => import('./features/coming-soon/coming-soon').then((m) => m.ComingSoon),
  };
}

function pageRoutes(): Routes {
  return [
    {
      path: '',
      pathMatch: 'full',
      title: 'pages.home',
      loadComponent: () => import('./features/home/home').then((m) => m.Home),
    },
    ...PAGE_IDS.map(comingSoon),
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
