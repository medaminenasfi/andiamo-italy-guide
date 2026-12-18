import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { ContentIndex, ContentPage } from '../../core/models/content';
import { ContentBody } from '../../shared/content/content-body';
import { PageHeader } from '../../shared/content/page-header';
import { StepCard } from '../../shared/content/step-card';
import { VerificationNote } from '../../shared/content/verification-note';

@Component({
  selector: 'app-apres-arrivee',
  imports: [ContentBody, PageHeader, StepCard, TranslocoDirective, VerificationNote],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div *transloco="let t" class="page py-6">
      <app-page-header [page]="content()" />
      <app-content-body class="mt-8 block max-w-3xl" [page]="content()" />
      <h2 class="mt-12 text-2xl">{{ t('arrivalIndex.topics') }}</h2>
      <ul class="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        @for (topic of index()['apres-arrivee']; track topic.path) {
          <li><app-step-card [step]="topic" /></li>
        }
      </ul>
      <app-verification-note class="mt-10 block max-w-3xl" [page]="content()" />
    </div>
  `,
})
export class ApresArrivee {
  readonly content = input.required<ContentPage>();
  readonly index = input.required<ContentIndex>();
}
