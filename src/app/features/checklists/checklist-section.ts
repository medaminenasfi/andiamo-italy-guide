import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { ChecklistGroup } from '../../core/models/checklist';
import { ChecklistService } from '../../core/services/checklist.service';
import { LanguageService } from '../../core/services/language.service';
import { LocalePathPipe } from '../../shared/pipes/locale-path.pipe';
import { ProgressBar } from '../../shared/ui/progress-bar';
import { ProgressRing } from '../../shared/ui/progress-ring';
import { StatusBadge } from '../../shared/ui/status-badge';

@Component({
  selector: 'app-checklist-section',
  imports: [LocalePathPipe, ProgressBar, ProgressRing, RouterLink, StatusBadge, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './checklist-section.html',
})
export class ChecklistSection {
  readonly group = input.required<ChecklistGroup>();
  readonly resetRequested = output();

  protected readonly checklist = inject(ChecklistService);
  protected readonly language = inject(LanguageService).language;
}
