import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DOCUMENT,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { SITE } from '../../core/config/site.config';
import { ChecklistGroup } from '../../core/models/checklist';
import { ChecklistService } from '../../core/services/checklist.service';
import { DownloadService } from '../../core/services/download.service';
import { LanguageService } from '../../core/services/language.service';
import { ConfirmDialog } from '../../shared/ui/confirm-dialog';
import { ProgressBar } from '../../shared/ui/progress-bar';
import { ChecklistSection } from './checklist-section';
import { checklistText } from './checklist-text';

@Component({
  selector: 'app-checklists',
  imports: [ChecklistSection, ConfirmDialog, ProgressBar, RouterLink, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './checklists.html',
})
export class Checklists {
  readonly groups = input.required<readonly ChecklistGroup[]>();

  protected readonly checklist = inject(ChecklistService);
  protected readonly language = inject(LanguageService).language;
  private readonly transloco = inject(TranslocoService);
  private readonly download = inject(DownloadService);
  private readonly window = inject(DOCUMENT).defaultView;
  private readonly dialog = viewChild.required(ConfirmDialog);

  protected readonly anyDone = computed(() =>
    this.groups().some((group) => this.checklist.doneIn(group) > 0),
  );

  private toReset: readonly ChecklistGroup[] = [];

  protected askReset(groups: readonly ChecklistGroup[]): void {
    this.toReset = groups;
    this.dialog().open();
  }

  protected reset(): void {
    this.checklist.reset(this.toReset);
  }

  protected print(): void {
    this.window?.print();
  }

  protected export(): void {
    const years = { rules: SITE.rulesYear, year: SITE.targetYear };
    const text = checklistText(
      this.groups(),
      this.language(),
      (id) => this.checklist.isChecked(id),
      this.transloco.translate('footer.rules', years),
    );
    this.download.save('checklist-italie.txt', text, 'text/plain;charset=utf-8');
  }
}
