import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { SITE } from '../../core/config/site.config';
import { PageId } from '../../core/routing/pages';
import { LanguageService } from '../../core/services/language.service';
import { LocalePathPipe } from '../../shared/pipes/locale-path.pipe';
import { Icon } from '../../shared/ui/icon';

interface EntryPoint {
  readonly id: 'before' | 'find' | 'after';
  readonly page: PageId;
}

@Component({
  selector: 'app-home',
  imports: [Icon, LocalePathPipe, RouterLink, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
})
export class Home {
  protected readonly language = inject(LanguageService).language;
  protected readonly years = { rules: SITE.rulesYear, year: SITE.targetYear };
  protected readonly entries: readonly EntryPoint[] = [
    { id: 'before', page: 'parcours' },
    { id: 'find', page: 'programmes' },
    { id: 'after', page: 'apres-arrivee' },
  ];
}
