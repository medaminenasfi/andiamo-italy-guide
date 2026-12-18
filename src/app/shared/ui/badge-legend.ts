import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { VerificationStatus } from '../../core/models/content';
import { StatusBadge } from './status-badge';

@Component({
  selector: 'app-badge-legend',
  imports: [StatusBadge, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section *transloco="let t" class="rounded-card bg-sunken p-5">
      <h2 class="text-lg">{{ t('legend.title') }}</h2>
      <ul class="mt-3 space-y-2 text-sm">
        @for (status of statuses; track status) {
          <li>
            <app-status-badge [status]="status" />
            {{ t('legend.' + status) }}
          </li>
        }
      </ul>
    </section>
  `,
})
export class BadgeLegend {
  protected readonly statuses: readonly VerificationStatus[] = [
    'official',
    'unverified',
    'testimony',
  ];
}
