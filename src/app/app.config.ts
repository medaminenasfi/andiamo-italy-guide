import {
  ApplicationConfig,
  isDevMode,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import {
  provideRouter,
  TitleStrategy,
  withComponentInputBinding,
  withEnabledBlockingInitialNavigation,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';
import { provideTransloco } from '@jsverse/transloco';
import { routes } from './app.routes';
import { DEFAULT_LANGUAGE, LANGUAGES } from './core/models/language';
import { PageTitleStrategy } from './core/routing/page-title.strategy';
import { onViewTransitionCreated } from './core/routing/view-transitions';
import { TranslationLoader } from './core/services/translation-loader';

export const localizationProviders: ApplicationConfig['providers'] = [
  provideTransloco({
    config: {
      availableLangs: [...LANGUAGES],
      defaultLang: DEFAULT_LANGUAGE,
      reRenderOnLangChange: true,
      prodMode: !isDevMode(),
    },
    loader: TranslationLoader,
  }),
  { provide: TitleStrategy, useExisting: PageTitleStrategy },
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withEnabledBlockingInitialNavigation(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
      withViewTransitions({ onViewTransitionCreated }),
    ),
    provideClientHydration(),
    ...localizationProviders,
  ],
};
