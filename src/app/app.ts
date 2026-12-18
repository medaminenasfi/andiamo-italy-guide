import {
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { CurrentPageService } from './core/services/current-page.service';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { BackToTop } from './shared/ui/back-to-top';
import { Breadcrumb } from './shared/ui/breadcrumb';

@Component({
  selector: 'app-root',
  imports: [BackToTop, Breadcrumb, Footer, Header, RouterOutlet, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex min-h-dvh flex-col' },
  templateUrl: './app.html',
})
export class App {
  private readonly page = inject(CurrentPageService);
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');
  private previousPath: string | null = null;

  constructor() {
    // Keeps headings reached from a link below the sticky header.
    inject(ViewportScroller).setOffset([0, 80]);

    // After an in-app page change, move focus to the content for keyboard and screen reader users.
    effect(() => {
      const path = this.page.path();
      if (this.previousPath !== null && this.previousPath !== path) {
        this.focusMain();
      }
      this.previousPath = path;
    });
  }

  protected skipToContent(event: Event): void {
    event.preventDefault();
    this.focusMain();
    this.main().nativeElement.scrollIntoView();
  }

  private focusMain(): void {
    this.main().nativeElement.focus({ preventScroll: true });
  }
}
