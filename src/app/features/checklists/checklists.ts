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
import { UniversitalyStatus } from '../../core/models/universitaly';
import { ChecklistService } from '../../core/services/checklist.service';
import { DownloadService } from '../../core/services/download.service';
import { LanguageService } from '../../core/services/language.service';
import { ConfirmDialog } from '../../shared/ui/confirm-dialog';
import { Icon } from '../../shared/ui/icon';
import { ProgressRing } from '../../shared/ui/progress-ring';
import { Reveal } from '../../shared/ui/reveal';
import { ChecklistSection } from './checklist-section';
import { checklistText } from './checklist-text';
import { UniversitalyStatuses } from './universitaly-statuses';

@Component({
  selector: 'app-checklists',
  imports: [
    ChecklistSection,
    ConfirmDialog,
    Icon,
    ProgressRing,
    Reveal,
    RouterLink,
    TranslocoDirective,
    UniversitalyStatuses,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './checklists.html',
})
export class Checklists {
  readonly groups = input.required<readonly ChecklistGroup[]>();
  readonly statuses = input.required<readonly UniversitalyStatus[]>();

  protected readonly checklist = inject(ChecklistService);
  protected readonly language = inject(LanguageService).language;
  private readonly transloco = inject(TranslocoService);
  private readonly download = inject(DownloadService);
  private readonly window = inject(DOCUMENT).defaultView;
  private readonly dialog = viewChild.required(ConfirmDialog);

  protected readonly itemCount = computed(() =>
    this.groups().reduce((sum, group) => sum + group.items.length, 0),
  );
  protected readonly doneCount = computed(() =>
    this.groups().reduce((sum, group) => sum + this.checklist.doneIn(group), 0),
  );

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
