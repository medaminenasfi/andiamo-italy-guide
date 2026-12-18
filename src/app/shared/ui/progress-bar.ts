import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';

@Component({
  selector: 'app-progress-bar',
  imports: [TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div *transloco="let t" class="flex items-center gap-3">
      <progress
        class="progress"
        [value]="done()"
        [max]="total()"
        [attr.aria-label]="t('checklists.progressLabel', { group: label() })"
      ></progress>
      <span class="shrink-0 text-sm text-ink-soft">{{
        t('checklists.progress', { done: done(), total: total() })
      }}</span>
    </div>
  `,
})
export class ProgressBar {
  readonly done = input.required<number>();
  readonly total = input.required<number>();
  readonly label = input.required<string>();
}
