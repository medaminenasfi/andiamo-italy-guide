import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { SITE } from '../../core/config/site.config';
import { ContentIndex, VerificationStatus } from '../../core/models/content';
import { MilestoneState } from '../../core/models/journey';
import { PageId } from '../../core/routing/pages';
import { LanguageService } from '../../core/services/language.service';
import { LocalePathPipe } from '../../shared/pipes/locale-path.pipe';
import { StepTimeline } from '../../shared/content/step-timeline';
import { RouteMap } from '../../shared/journey/route-map';
import { Icon, IconName } from '../../shared/ui/icon';
import { Reveal } from '../../shared/ui/reveal';
import { StatusBadge } from '../../shared/ui/status-badge';

interface EntryPoint {
  readonly id: 'before' | 'find' | 'after';
  readonly page: PageId;
  readonly icon: IconName;
}

interface KeyDate {
  readonly id: 'september' | 'january' | 'appointment' | 'enrolment';
  readonly status: VerificationStatus;
}

@Component({
  selector: 'app-home',
  imports: [
    Icon,
    LocalePathPipe,
    Reveal,
    RouteMap,
    RouterLink,
    StatusBadge,
    StepTimeline,
    TranslocoDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
})
export class Home {
  readonly index = input.required<ContentIndex>();
  protected readonly language = inject(LanguageService).language;
  protected readonly years = { rules: SITE.rulesYear, year: SITE.targetYear };
  /** Illustration only: the route lights each step as the traveller passes it. */
  protected readonly routeStates = computed(() =>
    this.index().parcours.map((): MilestoneState => 'done'),
  );
  protected readonly entries: readonly EntryPoint[] = [
    { id: 'before', page: 'parcours', icon: 'folder' },
    { id: 'find', page: 'programmes', icon: 'search' },
    { id: 'after', page: 'apres-arrivee', icon: 'home' },
  ];
  protected readonly dates: readonly KeyDate[] = [
    { id: 'september', status: 'testimony' },
    { id: 'january', status: 'testimony' },
    { id: 'appointment', status: 'official' },
    { id: 'enrolment', status: 'official' },
  ];
}
