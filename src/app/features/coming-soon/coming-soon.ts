import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { PageId } from '../../core/routing/pages';
import { LanguageService } from '../../core/services/language.service';
import { LocalePathPipe } from '../../shared/pipes/locale-path.pipe';

/** Stands in for sections that are not built yet, so navigation never leads to a 404. */
@Component({
  selector: 'app-coming-soon',
  imports: [LocalePathPipe, RouterLink, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section *transloco="let t" class="page py-8">
      <h1 class="text-3xl sm:text-4xl">{{ t('pages.' + page() + '.title') }}</h1>
      <p class="mt-3 max-w-prose text-lg text-ink-soft">
        {{ t('pages.' + page() + '.description') }}
      </p>
      <div class="mt-8 max-w-prose rounded-card border border-line bg-surface p-5">
        <h2 class="text-lg">{{ t('comingSoon.heading') }}</h2>
        <p class="mt-1 text-ink-soft">{{ t('comingSoon.text') }}</p>
      </div>
      <a class="button-primary mt-8" [routerLink]="'' | localePath: language()">{{
        t('comingSoon.back')
      }}</a>
    </section>
  `,
})
export class ComingSoon {
  /** Bound from the route `data`. */
  readonly page = input.required<PageId>();
  protected readonly language = inject(LanguageService).language;
}
