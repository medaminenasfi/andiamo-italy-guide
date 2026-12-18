import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ContentPage } from '../../core/models/content';
import { StatusBadge } from '../ui/status-badge';

@Component({
  selector: 'app-page-header',
  imports: [StatusBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header>
      <ng-content />
      <h1 class="text-3xl sm:text-4xl">{{ page().title }}</h1>
      <p class="mt-3 max-w-prose text-lg text-ink-soft">{{ page().description }}</p>
      <app-status-badge class="mt-3 block" [status]="page().status" />
    </header>
  `,
})
export class PageHeader {
  readonly page = input.required<ContentPage>();
}
