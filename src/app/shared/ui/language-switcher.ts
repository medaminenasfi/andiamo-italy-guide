import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LANGUAGE_INFO, LANGUAGES } from '../../core/models/language';
import { localePath } from '../../core/routing/locale-path';
import { CurrentPageService } from '../../core/services/current-page.service';
import { LanguageService } from '../../core/services/language.service';

/** Links to the same page in the other languages. */
@Component({
  selector: 'app-language-switcher',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul class="flex items-center">
      @for (option of options(); track option.code) {
        <li>
          <a
            class="icon-button text-sm font-semibold"
            queryParamsHandling="preserve"
            [routerLink]="option.url"
            [attr.lang]="option.code"
            [attr.hreflang]="option.code"
            (click)="languages.remember(option.code)"
          >
            <span aria-hidden="true">{{ option.shortLabel }}</span>
            <span class="sr-only">{{ option.label }}</span>
          </a>
        </li>
      }
    </ul>
  `,
})
export class LanguageSwitcher {
  protected readonly languages = inject(LanguageService);
  private readonly page = inject(CurrentPageService);

  protected readonly options = computed(() =>
    LANGUAGES.filter((code) => code !== this.languages.language()).map((code) => ({
      ...LANGUAGE_INFO[code],
      url: localePath(this.page.path(), code),
    })),
  );
}
