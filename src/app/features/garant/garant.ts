import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { ContentPage } from '../../core/models/content';
import { GuarantorData } from '../../core/models/guarantor';
import { LanguageService } from '../../core/services/language.service';
import { ContentBody } from '../../shared/content/content-body';
import { PageHeader } from '../../shared/content/page-header';
import { VerificationNote } from '../../shared/content/verification-note';
import { StatusBadge } from '../../shared/ui/status-badge';

@Component({
  selector: 'app-garant',
  imports: [ContentBody, PageHeader, StatusBadge, TranslocoDirective, VerificationNote],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './garant.html',
})
export class Garant {
  readonly content = input.required<ContentPage>();
  readonly guarantors = input.required<GuarantorData>();

  protected readonly language = inject(LanguageService).language;
  protected readonly selected = signal<string | null>(null);

  protected readonly profile = computed(() => {
    const { profiles } = this.guarantors();
    return profiles.find(({ id }) => id === this.selected()) ?? profiles[0];
  });

  protected readonly documents = computed(() => [
    ...this.guarantors().common,
    ...this.profile().documents,
  ]);
}
