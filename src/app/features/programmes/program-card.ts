import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { Program, University } from '../../core/models/program';
import { FavouritesService } from '../../core/services/favourites.service';
import { formatDay, formatEuro } from '../../core/services/format';
import { LanguageService } from '../../core/services/language.service';
import { LocalePathPipe } from '../../shared/pipes/locale-path.pipe';
import { Icon } from '../../shared/ui/icon';
import { StatusBadge } from '../../shared/ui/status-badge';

@Component({
  selector: 'app-program-card',
  imports: [Icon, LocalePathPipe, RouterLink, StatusBadge, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block h-full' },
  template: `
    <article
      *transloco="let t"
      class="flex h-full flex-col rounded-card border border-line bg-surface p-5"
    >
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <h3 class="text-lg" [attr.lang]="program().nameLang">{{ program().name }}</h3>
          <p class="mt-1 text-sm text-ink-soft">
            <span lang="it">{{ university().name }}</span> ·
            <span lang="it">{{ program().city }}</span>
          </p>
        </div>
        <button
          type="button"
          class="icon-button -me-2 -mt-2 text-primary print:hidden"
          [attr.aria-pressed]="favourite()"
          [attr.aria-label]="t('programmesPage.favourite', { name: program().name })"
          (click)="favourites.toggle(program().id)"
        >
          <app-icon name="star" [filled]="favourite()" />
        </button>
      </div>

      <ul class="mt-3 flex flex-wrap gap-2 text-sm">
        <li class="tag">{{ t('programs.degree.' + program().degree) }}</li>
        <li class="tag">{{ t('programs.language.' + program().language) }}</li>
        <li class="tag">{{ t('programs.field.' + program().field) }}</li>
        @if (program().access; as access) {
          <li class="tag">{{ t('programs.access.' + access) }}</li>
        }
      </ul>

      <dl class="mt-4 space-y-3 text-sm">
        <div>
          <dt class="font-semibold">{{ t('programmesPage.admission') }}</dt>
          <dd>
            @if (program().tests.length) {
              <ul class="list-disc ps-5">
                @for (test of program().tests; track test) {
                  <li>{{ t('programs.tests.' + test) }}</li>
                }
              </ul>
            } @else {
              {{ t('programs.noTests') }}
            }
          </dd>
        </div>
        <div>
          <dt class="font-semibold">{{ t('programmesPage.fee') }}</dt>
          <dd>
            @if (university().fee; as fee) {
              {{ euro(fee.amount) }}
            } @else {
              {{ t('programmesPage.feeGuide', { amount: euro(university().guideFee) }) }}
            }
          </dd>
        </div>
      </dl>

      @if (program().note; as note) {
        <p class="mt-3 text-sm">{{ note[language()] }}</p>
      }

      <div class="mt-auto pt-4">
        <p class="flex flex-wrap items-center gap-x-3 gap-y-1">
          <app-status-badge [status]="program().status" />
          <span class="text-xs text-ink-soft">{{
            t('programmesPage.read', { date: read() })
          }}</span>
        </p>
        <p class="mt-1 flex flex-wrap gap-x-5">
          <a class="text-link" [href]="program().officialUrl"
            >{{ t('programmesPage.officialPage')
            }}<span class="sr-only"> : {{ program().name }}</span></a
          >
          <a
            class="text-link print:hidden"
            [routerLink]="'dates-limites' | localePath: language()"
            [fragment]="university().id"
            >{{ t('programmesPage.dates')
            }}<span class="sr-only"> : {{ university().name }}</span></a
          >
        </p>
      </div>
    </article>
  `,
})
export class ProgramCard {
  readonly program = input.required<Program>();
  readonly university = input.required<University>();

  protected readonly favourites = inject(FavouritesService);
  protected readonly language = inject(LanguageService).language;

  protected readonly favourite = computed(() => this.favourites.has(this.program().id));
  protected readonly read = computed(() => formatDay(this.program().lastVerified, this.language()));

  protected euro(amount: number): string {
    return formatEuro(amount, this.language());
  }
}
