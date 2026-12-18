import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { University } from '../../core/models/program';
import { formatEuro } from '../../core/services/format';
import { LanguageService } from '../../core/services/language.service';
import { StatusBadge } from '../../shared/ui/status-badge';

/** The five universities of section 15, with the fee cited in the guide and the official one. */
@Component({
  selector: 'app-university-cards',
  imports: [StatusBadge, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section *transloco="let t" aria-labelledby="universities-title">
      <h2 id="universities-title" class="text-2xl">{{ t('programmesPage.universitiesTitle') }}</h2>
      <p class="mt-2 max-w-prose text-ink-soft">{{ t('programmesPage.universitiesIntro') }}</p>
      <ul class="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        @for (university of universities(); track university.id) {
          <li class="flex flex-col rounded-card border border-line bg-surface p-5">
            <h3 class="text-lg" lang="it">{{ university.name }}</h3>
            <p class="text-sm text-ink-soft" lang="it">
              {{ university.city }}, {{ university.region }}
            </p>
            <p class="mt-3">
              {{ t('programmesPage.guideFee', { amount: euro(university.guideFee) }) }}
              <app-status-badge class="ms-1" status="unverified" />
            </p>
            @if (university.fee; as fee) {
              <p class="mt-2 font-semibold">
                @if (fee.academicYear; as year) {
                  {{ t('programmesPage.officialFeeYear', { year, amount: euro(fee.amount) }) }}
                } @else {
                  {{ t('programmesPage.officialFee', { amount: euro(fee.amount) }) }}
                }
              </p>
              @if (fee.note; as note) {
                <p class="text-sm">{{ note[language()] }}</p>
              }
              <a class="text-link text-sm" [href]="fee.sourceUrl"
                >{{ t('programmesPage.source')
                }}<span class="sr-only"> : {{ university.name }}</span></a
              >
            }
            @if (university.note; as note) {
              <p class="mt-2 text-sm">{{ note[language()] }}</p>
            }
            <a class="text-link mt-auto pt-2" [href]="university.portal"
              >{{ t('programmesPage.portal')
              }}<span class="sr-only"> : {{ university.name }}</span></a
            >
          </li>
        }
      </ul>
    </section>
  `,
})
export class UniversityCards {
  readonly universities = input.required<readonly University[]>();
  protected readonly language = inject(LanguageService).language;

  protected euro(amount: number): string {
    return formatEuro(amount, this.language());
  }
}
