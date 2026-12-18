import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { LanguageService } from '../../core/services/language.service';
import { LocalePathPipe } from '../../shared/pipes/locale-path.pipe';

@Component({
  selector: 'app-not-found',
  imports: [LocalePathPipe, RouterLink, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section *transloco="let t" class="page py-16">
      <p class="text-7xl font-extrabold tracking-tight text-primary" dir="ltr">
        4<span class="text-accent">0</span>4
      </p>
      <h1 class="mt-4 text-3xl">{{ t('pages.notFound.title') }}</h1>
      <p class="mt-3 max-w-prose text-ink-soft">{{ t('notFound.text') }}</p>
      <a class="button-primary mt-8" [routerLink]="'' | localePath: language()">{{
        t('notFound.back')
      }}</a>
    </section>
  `,
})
export class NotFound {
  protected readonly language = inject(LanguageService).language;
}
