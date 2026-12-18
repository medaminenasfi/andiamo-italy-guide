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
  templateUrl: './breadcrumb.html',
})
export class Breadcrumb {
  protected readonly current = inject(CurrentPageService);
  protected readonly language = inject(LanguageService).language;

  /** Top-level page the current path belongs to. */
  protected readonly section = computed(() =>
    PAGE_IDS.find((id) => id === this.current.path().split('/')[0]),
  );

  protected readonly isChild = computed(() => this.current.path().includes('/'));
}
