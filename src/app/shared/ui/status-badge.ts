import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { SITE } from '../../core/config/site.config';
import { VerificationStatus } from '../../core/models/content';

@Component({
  selector: 'app-status-badge',
  imports: [TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span *transloco="let t" [class]="'badge badge-' + status()">{{
    t('badges.' + status(), { year: rulesYear })
  }}</span>`,
})
export class StatusBadge {
  readonly status = input.required<VerificationStatus>();
  protected readonly rulesYear = SITE.rulesYear;
}
