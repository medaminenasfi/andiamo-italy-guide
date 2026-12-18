import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { Deadline } from '../../core/models/deadline';
import { formatDay } from '../../core/services/format';
import { LanguageService } from '../../core/services/language.service';
import { StatusBadge } from '../../shared/ui/status-badge';

/** One date or period, with its source and a calendar export. */
@Component({
  selector: 'app-deadline-item',
  imports: [StatusBadge, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      *transloco="let t"
      class="break-inside-avoid rounded-card border border-line bg-surface p-4"
    >
      <p class="font-semibold text-primary-strong">
        <time [attr.datetime]="deadline().date">
          @if (deadline().start; as start) {
            {{ t('datesPage.period', { start: day(start), end: day(deadline().date) }) }}
          } @else {
            {{ day(deadline().date) }}
          }
        </time>
      </p>
      <p class="mt-1">{{ deadline().label[language()] }}</p>
      <p class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
        <app-status-badge [status]="deadline().status" />
        <span class="text-sm text-ink-soft">{{
          t('datesPage.academicYear', { year: deadline().academicYear })
        }}</span>
      </p>
      <p class="mt-1 flex flex-wrap gap-x-5 print:hidden">
        <button type="button" class="text-link" (click)="add.emit()">
          {{ t('datesPage.add') }}<span class="sr-only"> : {{ deadline().label[language()] }}</span>
        </button>
        <a class="text-link" [href]="deadline().sourceUrl"
          >{{ t('datesPage.source')
          }}<span class="sr-only"> : {{ deadline().label[language()] }}</span></a
        >
      </p>
    </article>
  `,
})
export class DeadlineItem {
  readonly deadline = input.required<Deadline>();
  readonly add = output();
  protected readonly language = inject(LanguageService).language;

  protected day(iso: string): string {
    return formatDay(iso, this.language());
  }
}
