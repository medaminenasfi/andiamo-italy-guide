import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { SITE } from '../../core/config/site.config';
import { ContentIndex, VerificationStatus } from '../../core/models/content';
import { PageId } from '../../core/routing/pages';
import { LanguageService } from '../../core/services/language.service';
import { LocalePathPipe } from '../../shared/pipes/locale-path.pipe';
import { StepTimeline } from '../../shared/content/step-timeline';
import { Icon } from '../../shared/ui/icon';
import { StatusBadge } from '../../shared/ui/status-badge';

interface EntryPoint {
  readonly id: 'before' | 'find' | 'after';
  readonly page: PageId;
}

interface KeyDate {
  readonly id: 'september' | 'january' | 'appointment' | 'enrolment';
  readonly status: VerificationStatus;
}

@Component({
  selector: 'app-home',
  imports: [Icon, LocalePathPipe, RouterLink, StatusBadge, StepTimeline, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
})
export class Home {
  readonly index = input.required<ContentIndex>();
  protected readonly language = inject(LanguageService).language;
  protected readonly years = { rules: SITE.rulesYear, year: SITE.targetYear };
  protected readonly entries: readonly EntryPoint[] = [
    { id: 'before', page: 'parcours' },
    { id: 'find', page: 'programmes' },
    { id: 'after', page: 'apres-arrivee' },
  ];
  protected readonly dates: readonly KeyDate[] = [
    { id: 'september', status: 'testimony' },
    { id: 'january', status: 'testimony' },
    { id: 'appointment', status: 'official' },
    { id: 'enrolment', status: 'official' },
  ];
}
