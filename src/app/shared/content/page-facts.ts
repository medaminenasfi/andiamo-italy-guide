import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { ContentFact } from '../../core/models/content';
import { RichHtml } from './rich-html';

@Component({
  selector: 'app-page-facts',
  imports: [RichHtml, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dl *transloco="let t" class="grid gap-x-8 gap-y-4 sm:grid-cols-2">
      @for (fact of facts(); track fact.kind) {
        <div class="rounded-control border-s-4 border-brand bg-surface py-3 ps-4 pe-3 shadow-card">
          <dt class="text-sm text-ink-soft">{{ t('content.' + fact.kind) }}</dt>
          <dd class="rich-text font-semibold" [appRichHtml]="fact.html"></dd>
        </div>
      }
    </dl>
  `,
})
export class PageFacts {
  readonly facts = input.required<readonly ContentFact[]>();
}
