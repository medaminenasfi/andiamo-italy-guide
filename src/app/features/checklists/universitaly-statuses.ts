import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { SITE } from '../../core/config/site.config';
import { StatusTone, UniversitalyStatus } from '../../core/models/universitaly';
import { LanguageService } from '../../core/services/language.service';
import { LocalePathPipe } from '../../shared/pipes/locale-path.pipe';
import { Icon } from '../../shared/ui/icon';
import { StatusBadge } from '../../shared/ui/status-badge';

/** Pill colours echo the ones Universitaly uses, so students recognise their status. */
const PILLS: Readonly<Record<StatusTone, string>> = {
  draft: 'bg-sunken text-ink',
  waiting: 'bg-navy text-white',
  refused: 'bg-accent text-on-accent',
  forwarded: 'bg-primary text-on-primary',
};

const CARDS: Readonly<Record<StatusTone, string>> = {
  draft: 'border-dashed',
  waiting: '',
  refused: 'border-accent/50',
  forwarded: 'border-brand/50',
};

/** What each pre-enrolment status in Universitaly's "Lista domande" means, in order. */
@Component({
  selector: 'app-universitaly-statuses',
  imports: [Icon, LocalePathPipe, NgTemplateOutlet, RouterLink, StatusBadge, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './universitaly-statuses.html',
})
export class UniversitalyStatuses {
  readonly statuses = input.required<readonly UniversitalyStatus[]>();

  protected readonly language = inject(LanguageService).language;
  protected readonly rulesYear = SITE.rulesYear;
  /** Before the university's decision: started, then sent. */
  protected readonly before = computed(() =>
    this.statuses().filter(({ tone }) => tone === 'draft' || tone === 'waiting'),
  );
  /** The two possible decisions. */
  protected readonly outcomes = computed(() =>
    this.statuses().filter(({ tone }) => tone === 'refused' || tone === 'forwarded'),
  );

  protected pill(tone: StatusTone): string {
    return PILLS[tone];
  }

  protected card(tone: StatusTone): string {
    return CARDS[tone];
  }
}
