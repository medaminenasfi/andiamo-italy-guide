import { inject, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { SITE } from '../config/site.config';
import { ContentPage } from '../models/content';
import { LANGUAGES } from '../models/language';
import { LanguageService } from '../services/language.service';
import { SeoService } from '../services/seo.service';
import { stripLocale } from './locale-path';

/**
 * Document title and meta tags. They come from the resolved content page when there is one;
 * otherwise the route `title` holds a translation scope such as `pages.budget`.
 */
@Injectable({ providedIn: 'root' })
export class PageTitleStrategy extends TitleStrategy {
  private readonly transloco = inject(TranslocoService);
  private readonly language = inject(LanguageService);
  private readonly seo = inject(SeoService);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const { data } = deepest(snapshot.root);
    const content = data['content'] as ContentPage | undefined;
    const scope = this.buildTitle(snapshot);
    const text = content ?? (scope ? this.translated(scope) : null);
    if (!text) {
      return;
    }
    const language = this.language.language();
    // A French body under an Arabic or English URL is a duplicate until it is translated.
    const translated = !content || content.bodyLanguage === language;
    this.seo.update({
      title: `${text.title} | ${SITE.name}`,
      description: text.description,
      language,
      path: stripLocale(snapshot.url),
      alternates: content ? (translated ? content.languages : []) : LANGUAGES,
      indexable: translated && data['noindex'] !== true,
    });
  }

  private translated(scope: string): { title: string; description: string } {
    const years = { year: SITE.targetYear };
    return {
      title: this.transloco.translate(`${scope}.title`, years),
      description: this.transloco.translate(`${scope}.description`, years),
    };
  }
}

function deepest(route: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
  return route.firstChild ? deepest(route.firstChild) : route;
}
