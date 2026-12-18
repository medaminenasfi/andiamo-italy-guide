import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TableBlock } from '../../core/models/content';
import { RichHtml } from './rich-html';

/** A real table from `md` up, one card per row below. ARIA roles survive the display change. */
@Component({
  selector: 'app-responsive-table',
  imports: [RichHtml],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './responsive-table.html',
})
export class ResponsiveTable {
  readonly table = input.required<TableBlock>();
}
