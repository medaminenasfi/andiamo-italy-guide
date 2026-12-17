import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { SITE } from '../../core/config/site.config';
import { HEADER_PAGES } from '../../core/routing/pages';
import { LanguageService } from '../../core/services/language.service';
import { LocalePathPipe } from '../../shared/pipes/locale-path.pipe';
import { Icon } from '../../shared/ui/icon';
import { LanguageSwitcher } from '../../shared/ui/language-switcher';
import { ThemeToggle } from '../../shared/ui/theme-toggle';
import { Drawer } from '../drawer/drawer';

@Component({
  selector: 'app-header',
  imports: [
    Drawer,
    Icon,
    LanguageSwitcher,
    LocalePathPipe,
    RouterLink,
    RouterLinkActive,
    ThemeToggle,
    TranslocoDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'sticky top-0 z-20 block print:hidden' },
  templateUrl: './header.html',
})
export class Header {
  protected readonly language = inject(LanguageService).language;
  protected readonly siteName = SITE.name;
  protected readonly pages = HEADER_PAGES;
}
