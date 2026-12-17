import { inject, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { SITE } from '../config/site.config';
import { LanguageService } from '../services/language.service';
import { SeoService } from '../services/seo.service';
import { stripLocale } from './locale-path';

/**
 * Route `title` holds a translation scope such as `pages.parcours`.
 * Its `title` and `description` entries feed the document title and the meta tags.
 */
@Injectable({ providedIn: 'root' })
export class PageTitleStrategy extends TitleStrategy {
  private readonly transloco = inject(TranslocoService);
  private readonly language = inject(LanguageService);
  private readonly seo = inject(SeoService);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const scope = this.buildTitle(snapshot);
    if (!scope) {
      return;
    }
    const years = { year: SITE.targetYear };
    this.seo.update({
      title: `${this.transloco.translate(`${scope}.title`, years)} | ${SITE.name}`,
      description: this.transloco.translate(`${scope}.description`, years),
      language: this.language.language(),
      path: stripLocale(snapshot.url),
      indexable: deepest(snapshot.root).data['noindex'] !== true,
    });
  }
}

function deepest(route: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
  return route.firstChild ? deepest(route.firstChild) : route;
}
