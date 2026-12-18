import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { SITE } from '../../core/config/site.config';
import { NAV_GROUPS } from '../../core/routing/pages';
import { LanguageService } from '../../core/services/language.service';
import { LocalePathPipe } from '../../shared/pipes/locale-path.pipe';

@Component({
  selector: 'app-footer',
  imports: [LocalePathPipe, RouterLink, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly language = inject(LanguageService).language;
  protected readonly groups = NAV_GROUPS;
  protected readonly years = { rules: SITE.rulesYear, year: SITE.targetYear };
  protected readonly siteName = SITE.name;
}
