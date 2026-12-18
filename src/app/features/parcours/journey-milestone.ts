import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { Milestone } from '../../core/models/journey';
import { LanguageService } from '../../core/services/language.service';
import { LocalePathPipe } from '../../shared/pipes/locale-path.pipe';
import { Icon } from '../../shared/ui/icon';
import { Reveal } from '../../shared/ui/reveal';
import { StatusBadge } from '../../shared/ui/status-badge';
import { stepIcon } from './step-icons';

const MARKERS = {
  done: 'bg-brand text-white shadow-[0_0_0_6px_var(--primary-tint)]',
  current: 'bg-accent text-on-accent shadow-[0_0_0_6px_var(--accent-tint)]',
  upcoming: 'border-2 border-dashed border-control bg-surface text-ink-soft',
} as const;

const CARDS = {
  done: 'border-brand/40',
  current: 'border-accent/70 ring-2 ring-accent/25',
  upcoming: '',
} as const;

const CHIPS = {
  done: 'bg-primary-tint text-primary-strong',
  progress: 'bg-accent-tint text-ink',
  todo: 'bg-sunken text-ink-soft',
} as const;

/** One step of the journey: marker on the route line, then its card. Alternates sides from md. */
@Component({
  selector: 'app-journey-milestone',
  imports: [Icon, LocalePathPipe, RouterLink, StatusBadge, TranslocoDirective],
  hostDirectives: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    // Rows overlap from md: the empty half of a row must let clicks reach the card above.
    class:
      'pointer-events-none relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 pb-8 md:grid-cols-[minmax(0,1fr)_4.5rem_minmax(0,1fr)] md:gap-x-6',
  },
  templateUrl: './journey-milestone.html',
})
export class JourneyMilestone {
  readonly milestone = input.required<Milestone>();
  readonly last = input(false);

  protected readonly language = inject(LanguageService).language;
  protected readonly icon = computed(() =>
    this.milestone().state === 'done' ? 'check' : stepIcon(this.milestone().step.path),
  );
  protected readonly markerClass = computed(() => MARKERS[this.milestone().state]);
  protected readonly cardClass = computed(() => {
    const { state, number } = this.milestone();
    // Odd steps on the start side, even steps on the end side.
    return `${CARDS[state]} ${number % 2 ? 'md:col-start-1' : 'md:col-start-3'}`;
  });
  protected readonly chip = computed(() => {
    const { progress } = this.milestone();
    return progress === 'untracked' ? null : { progress, classes: CHIPS[progress] };
  });
}
