import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { ContentSummary } from '../../core/models/content';
import { LanguageService } from '../../core/services/language.service';
import { LocalePathPipe } from '../pipes/locale-path.pipe';

@Component({
  selector: 'app-page-navigation',
  imports: [LocalePathPipe, RouterLink, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'print:hidden' },
  template: `
    <ng-container *transloco="let t">
      @if (previous() || next()) {
        <nav class="grid gap-3 sm:grid-cols-2" [attr.aria-label]="t('content.pagination')">
          @if (previous(); as page) {
            <a class="page-link" [routerLink]="page.path | localePath: language()">
              <span class="text-sm text-ink-soft">{{ t('content.previous') }}</span>
              <span class="font-semibold">{{ page.title }}</span>
            </a>
          }
          @if (next(); as page) {
            <a
              class="page-link sm:col-start-2 sm:text-end"
              [routerLink]="page.path | localePath: language()"
            >
              <span class="text-sm text-ink-soft">{{ t('content.next') }}</span>
              <span class="font-semibold">{{ page.title }}</span>
            </a>
          }
        </nav>
      }
    </ng-container>
  `,
})
export class PageNavigation {
  readonly previous = input<ContentSummary>();
  readonly next = input<ContentSummary>();
  protected readonly language = inject(LanguageService).language;
}
