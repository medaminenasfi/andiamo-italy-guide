import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { SITE } from '../../core/config/site.config';
import { ContentPage } from '../../core/models/content';
import { Deadline } from '../../core/models/deadline';
import { ProgramData } from '../../core/models/program';
import { DeadlineCalendarService } from '../../core/services/deadline-calendar.service';
import { ContentBody } from '../../shared/content/content-body';
import { PageHeader } from '../../shared/content/page-header';
import { VerificationNote } from '../../shared/content/verification-note';
import { DeadlineItem } from './deadline-item';

const chronological = (a: Deadline, b: Deadline) =>
  (a.start ?? a.date).localeCompare(b.start ?? b.date);

@Component({
  selector: 'app-dates-limites',
  imports: [ContentBody, DeadlineItem, PageHeader, TranslocoDirective, VerificationNote],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dates-limites.html',
})
export class DatesLimites {
  /** All inputs are bound from the route resolvers. */
  readonly content = input.required<ContentPage>();
  readonly deadlines = input.required<readonly Deadline[]>();
  readonly programs = input.required<ProgramData>();

  private readonly calendar = inject(DeadlineCalendarService);
  protected readonly years = { rules: SITE.rulesYear, year: SITE.targetYear };

  private readonly universityMap = computed(
    () => new Map(this.programs().universities.map((university) => [university.id, university])),
  );

  /** Visa rules that apply to every student. */
  protected readonly general = computed(() =>
    this.deadlines()
      .filter(({ university }) => !university)
      .sort(chronological),
  );

  protected readonly byUniversity = computed(() =>
    this.programs().universities.map((university) => ({
      university,
      deadlines: this.deadlines()
        .filter((deadline) => deadline.university === university.id)
        .sort(chronological),
    })),
  );

  protected add(deadlines: readonly Deadline[], fileName: string): void {
    this.calendar.save(deadlines, this.universityMap(), fileName);
  }

  protected addAll(): void {
    this.add([...this.deadlines()].sort(chronological), 'dates-limites-italie.ics');
  }
}
