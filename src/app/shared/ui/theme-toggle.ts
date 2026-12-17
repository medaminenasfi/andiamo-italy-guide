import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { ThemeService } from '../../core/services/theme.service';
import { Icon } from './icon';

@Component({
  selector: 'app-theme-toggle',
  imports: [Icon, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      *transloco="let t"
      type="button"
      class="icon-button"
      [attr.aria-label]="t('common.toggleTheme')"
      (click)="theme.toggle()"
    >
      <!-- CSS picks the icon, so prerendered HTML is right for both themes. -->
      <span class="contents dark:hidden"><app-icon name="moon" /></span>
      <span class="hidden dark:contents"><app-icon name="sun" /></span>
    </button>
  `,
})
export class ThemeToggle {
  protected readonly theme = inject(ThemeService);
}
