import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { ContentIndex, ContentPage } from '../../core/models/content';
import { ContentBody } from '../../shared/content/content-body';
import { PageHeader } from '../../shared/content/page-header';
import { StepTimeline } from '../../shared/content/step-timeline';
import { VerificationNote } from '../../shared/content/verification-note';
import { BadgeLegend } from '../../shared/ui/badge-legend';

@Component({
  selector: 'app-parcours',
  imports: [
    BadgeLegend,
    ContentBody,
    PageHeader,
    StepTimeline,
    TranslocoDirective,
    VerificationNote,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div *transloco="let t" class="page py-6">
      <app-page-header [page]="content()" />
      <div class="mt-10 max-w-3xl">
        <app-badge-legend />
        <h2 class="mt-10 text-2xl">{{ t('parcoursIndex.steps') }}</h2>
        <app-step-timeline class="mt-5 block" [steps]="index().parcours" />
        <app-content-body class="mt-12 block" [page]="content()" />
        <app-verification-note class="mt-10 block" [page]="content()" />
      </div>
    </div>
  `,
})
export class Parcours {
  readonly content = input.required<ContentPage>();
  readonly index = input.required<ContentIndex>();
}
