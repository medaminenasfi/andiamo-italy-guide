import { ChangeDetectionStrategy, Component, ElementRef, inject, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { NAV_GROUPS } from '../../core/routing/pages';
import { LanguageService } from '../../core/services/language.service';
import { LocalePathPipe } from '../../shared/pipes/locale-path.pipe';
import { Icon } from '../../shared/ui/icon';
import { ThemeToggle } from '../../shared/ui/theme-toggle';

/** Site menu. The native modal dialog provides the focus trap, Escape key and inert page. */
@Component({
  selector: 'app-drawer',
  imports: [Icon, LocalePathPipe, RouterLink, RouterLinkActive, ThemeToggle, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(click)': 'closeFromBackdrop($event)' },
  templateUrl: './drawer.html',
})
export class Drawer {
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  protected readonly language = inject(LanguageService).language;
  protected readonly groups = NAV_GROUPS;

  open(): void {
    this.dialog().nativeElement.showModal();
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  /** Clicks on the backdrop target the dialog itself; clicks on content target a child. */
  protected closeFromBackdrop(event: Event): void {
    if (event.target === this.dialog().nativeElement) {
      this.close();
    }
  }
}
