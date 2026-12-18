import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ContentPage } from '../../core/models/content';
import { StatusBadge } from '../ui/status-badge';

@Component({
  selector: 'app-page-header',
  imports: [StatusBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="pt-2 sm:pt-4">
      <ng-content />
      <h1 class="text-3xl sm:text-4xl lg:text-5xl">{{ page().title }}</h1>
      <span aria-hidden="true" dir="ltr" class="tricolore mt-5 block w-16 rounded-full"></span>
      <p class="mt-5 max-w-prose text-lg text-ink-soft">{{ page().description }}</p>
      <app-status-badge class="mt-4 block" [status]="page().status" />
    </header>
  `,
})
export class PageHeader {
  readonly page = input.required<ContentPage>();
}
