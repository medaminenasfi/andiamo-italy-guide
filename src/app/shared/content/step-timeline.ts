import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ContentSummary } from '../../core/models/content';
import { StepCard } from './step-card';

/** Numbered vertical timeline; the dotted line echoes the crossing on the home page. */
@Component({
  selector: 'app-step-timeline',
  imports: [StepCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ol>
      @for (step of steps(); track step.path; let last = $last) {
        <li class="relative flex gap-3 pb-4 sm:gap-5">
          @if (!last) {
            <span
              aria-hidden="true"
              class="absolute start-4.5 top-10 bottom-0 -ms-px border-s-2 border-dotted border-brand/60 sm:start-5"
            ></span>
          }
          <span
            class="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-on-primary shadow-[0_0_0_4px_var(--primary-tint)] sm:size-10"
            >{{ $index + 1 }}</span
          >
          <app-step-card class="min-w-0 flex-1" [step]="step" [compact]="compact()" />
        </li>
      }
    </ol>
  `,
})
export class StepTimeline {
  readonly steps = input.required<readonly ContentSummary[]>();
  readonly compact = input(false, { transform: booleanAttribute });
}
