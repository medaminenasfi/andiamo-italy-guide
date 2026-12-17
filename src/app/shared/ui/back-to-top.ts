import { ChangeDetectionStrategy, Component, DOCUMENT, inject, signal } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { Icon } from './icon';

@Component({
  selector: 'app-back-to-top',
  imports: [Icon, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:scroll)': 'update()', class: 'print:hidden' },
  template: `
    <ng-container *transloco="let t">
      @if (visible()) {
        <button
          type="button"
          class="icon-button fixed end-4 bottom-4 z-10 border border-control bg-surface shadow-md"
          [attr.aria-label]="t('common.backToTop')"
          (click)="scrollToTop()"
        >
          <app-icon name="up" />
        </button>
      }
    </ng-container>
  `,
})
export class BackToTop {
  private readonly window = inject(DOCUMENT).defaultView;
  protected readonly visible = signal(false);

  protected update(): void {
    this.visible.set(!!this.window && this.window.scrollY > this.window.innerHeight);
  }

  protected scrollToTop(): void {
    this.window?.scrollTo({ top: 0 });
  }
}
