import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { ChecklistGroup } from '../../core/models/checklist';
import { ContentIndex, ContentPage } from '../../core/models/content';
import { JourneyStage } from '../../core/models/journey';
import { ChecklistService } from '../../core/services/checklist.service';
import { buildJourney } from '../../core/services/journey';
import { LanguageService } from '../../core/services/language.service';
import { milestoneT } from '../../core/services/route-geometry';
import { ContentBody } from '../../shared/content/content-body';
import { VerificationNote } from '../../shared/content/verification-note';
import { RouteMap } from '../../shared/journey/route-map';
import { LocalePathPipe } from '../../shared/pipes/locale-path.pipe';
import { BadgeLegend } from '../../shared/ui/badge-legend';
import { Icon } from '../../shared/ui/icon';
import { Reveal } from '../../shared/ui/reveal';
import { StatusBadge } from '../../shared/ui/status-badge';
import { JourneyMilestone } from './journey-milestone';

/** The guide's steps as one journey from Tunis to Italy, with the visitor's own progress. */
@Component({
  selector: 'app-parcours',
  imports: [
    BadgeLegend,
    ContentBody,
    Icon,
    JourneyMilestone,
    LocalePathPipe,
    Reveal,
    RouteMap,
    RouterLink,
    StatusBadge,
    TranslocoDirective,
    VerificationNote,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './parcours.html',
})
export class Parcours {
  readonly content = input.required<ContentPage>();
  readonly index = input.required<ContentIndex>();
  readonly checklists = input.required<readonly ChecklistGroup[]>();

  private readonly checklist = inject(ChecklistService);
  protected readonly language = inject(LanguageService).language;
  protected readonly stages: readonly JourneyStage[] = ['tunisia', 'italy'];

  protected readonly journey = computed(() =>
    buildJourney(this.index(), this.checklists(), (id) => this.checklist.isChecked(id)),
  );
  protected readonly states = computed(() => this.journey().milestones.map(({ state }) => state));
  /** Where the traveller stops on the route: the current step, or Italy when all is done. */
  protected readonly routeProgress = computed(() => {
    const { current, milestones } = this.journey();
    return current >= milestones.length ? 1 : milestoneT(current, milestones.length);
  });

  protected stageMilestones(stage: JourneyStage) {
    return this.journey().milestones.filter((milestone) => milestone.stage === stage);
  }
}
