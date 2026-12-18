import { computed, Directive, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { localePath, stripLocale } from '../../core/routing/locale-path';
import { LanguageService } from '../../core/services/language.service';

/** Renders compiled HTML (sanitized by Angular) and keeps its internal links inside the app. */
@Directive({
  selector: '[appRichHtml]',
  host: { '[innerHTML]': 'localized()', '(click)': 'navigate($event)' },
})
export class RichHtml {
  readonly appRichHtml = input.required<string>();
  private readonly router = inject(Router);
  private readonly language = inject(LanguageService).language;

  protected readonly localized = computed(() =>
    this.appRichHtml().replace(
      /href="(\/[^"#]*)/g,
      (_, path: string) => `href="${localePath(stripLocale(path), this.language())}`,
    ),
  );

  protected navigate(event: MouseEvent): void {
    const link = event.target instanceof Element ? event.target.closest('a') : null;
    const href = link?.getAttribute('href');
    const newTab = event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0;
    if (href?.startsWith('/') && !newTab) {
      event.preventDefault();
      void this.router.navigateByUrl(href);
    }
  }
}
