import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { PAGE_IDS } from '../../core/routing/pages';
import { CurrentPageService } from '../../core/services/current-page.service';
import { LanguageService } from '../../core/services/language.service';
import { LocalePathPipe } from '../pipes/locale-path.pipe';
import { Icon } from './icon';

@Component({
  selector: 'app-breadcrumb',
  imports: [Icon, LocalePathPipe, RouterLink, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'print:hidden' },
  template: `
    <ng-container *transloco="let t">
      @if (page(); as id) {
        <nav class="page pt-4 text-sm" [attr.aria-label]="t('common.breadcrumb')">
          <ol class="flex flex-wrap items-center gap-x-1 text-ink-soft">
            <li>
              <a
                class="inline-flex min-h-touch items-center underline underline-offset-4 hover:text-ink"
                [routerLink]="'' | localePath: language()"
                >{{ t('common.home') }}</a
              >
            </li>
            <li class="flex items-center gap-x-1">
              <app-icon name="chevron" class="scale-75" />
              <span aria-current="page">{{ t('pages.' + id + '.title') }}</span>
            </li>
          </ol>
        </nav>
      }
    </ng-container>
  `,
})
export class Breadcrumb {
  private readonly current = inject(CurrentPageService);
  protected readonly language = inject(LanguageService).language;

  protected readonly page = computed(() => PAGE_IDS.find((id) => id === this.current.path()));
}
