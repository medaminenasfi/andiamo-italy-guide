import { inject, Injectable } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { Deadline } from '../models/deadline';
import { University } from '../models/program';
import { DownloadService } from './download.service';
import { CalendarEvent, toIcs } from './ics';
import { LanguageService } from './language.service';

/** Exports deadlines as an .ics file, in the visitor's language. */
@Injectable({ providedIn: 'root' })
export class DeadlineCalendarService {
  private readonly download = inject(DownloadService);
  private readonly transloco = inject(TranslocoService);
  private readonly language = inject(LanguageService).language;

  save(
    deadlines: readonly Deadline[],
    universities: ReadonlyMap<string, University>,
    fileName: string,
  ): void {
    const events = deadlines.map((deadline) => this.toEvent(deadline, universities));
    this.download.save(fileName, toIcs(events, new Date()), 'text/calendar;charset=utf-8');
  }

  private toEvent(
    deadline: Deadline,
    universities: ReadonlyMap<string, University>,
  ): CalendarEvent {
    const label = deadline.label[this.language()];
    const university = deadline.university ? universities.get(deadline.university) : undefined;
    return {
      uid: `${deadline.id}-${deadline.academicYear.replace('/', '-')}@studiaitalia`,
      start: deadline.start ?? deadline.date,
      end: deadline.date,
      summary: university ? `${label} (${university.name})` : label,
      description: this.transloco.translate('datesPage.icsDescription', {
        year: deadline.academicYear,
        url: deadline.sourceUrl,
      }),
      url: deadline.sourceUrl,
    };
  }
}
