import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Icon } from './icon';

/** Circular progress, decorative: always show the count as text next to it. */
@Component({
  selector: 'app-progress-ring',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex shrink-0', 'aria-hidden': 'true' },
  template: `
    <span
      class="relative inline-flex items-center justify-center"
      [class]="large() ? 'size-24' : 'size-12'"
    >
      <svg viewBox="0 0 36 36" class="size-full -rotate-90">
        <circle cx="18" cy="18" r="15.5" fill="none" class="stroke-sunken" stroke-width="3.5" />
        <circle
          cx="18"
          cy="18"
          r="15.5"
          fill="none"
          class="stroke-brand transition-[stroke-dasharray] duration-700 ease-out-soft"
          stroke-width="3.5"
          pathLength="100"
          [attr.stroke-linecap]="percent() ? 'round' : 'butt'"
          [attr.stroke-dasharray]="percent() + ' 100'"
        />
      </svg>
      @if (complete()) {
        <app-icon name="check" class="absolute text-primary" />
      } @else {
        <span class="absolute font-bold" [class]="large() ? 'text-xl' : 'text-xs'" dir="ltr"
          >{{ percent() }}%</span
        >
      }
    </span>
  `,
})
export class ProgressRing {
  readonly done = input.required<number>();
  readonly total = input.required<number>();
  readonly large = input(false);

  protected readonly percent = computed(() =>
    this.total() ? Math.round((this.done() / this.total()) * 100) : 0,
  );
  protected readonly complete = computed(() => this.total() > 0 && this.done() === this.total());
}
