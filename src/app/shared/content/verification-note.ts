import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { SITE } from '../../core/config/site.config';
import { ContentPage } from '../../core/models/content';
import { LANGUAGE_INFO } from '../../core/models/language';
import { LanguageService } from '../../core/services/language.service';

/** Last verification date and official links, shown on every content page. */
@Component({
  selector: 'app-verification-note',
  imports: [TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section *transloco="let t" class="rounded-card bg-sunken p-5">
      @if (date(); as date) {
        <p class="font-semibold">{{ t('content.lastVerified', { date }) }}</p>
        <p class="text-sm text-ink-soft">{{ t('content.confirm', years) }}</p>
      } @else {
        <p class="font-semibold">{{ t('content.neverVerified') }}</p>
      }
      @if (page().sources.length) {
        <h2 class="mt-4 text-base">{{ t('content.sources') }}</h2>
        <ul>
          @for (source of page().sources; track source.url) {
            <li>
              <a
                class="flex min-h-touch items-center text-primary underline underline-offset-4 hover:text-primary-strong"
                [href]="source.url"
                ><bdi>{{ source.label }}</bdi></a
              >
            </li>
          }
        </ul>
      }
    </section>
  `,
})
export class VerificationNote {
  readonly page = input.required<ContentPage>();
  private readonly language = inject(LanguageService).language;
  protected readonly years = { rules: SITE.rulesYear, year: SITE.targetYear };

  protected readonly date = computed(() => {
    const iso = this.page().lastVerified;
    return iso
      ? new Intl.DateTimeFormat(LANGUAGE_INFO[this.language()].dateLocale, {
          dateStyle: 'long',
          timeZone: 'UTC',
        }).format(new Date(iso))
      : null;
  });
}
