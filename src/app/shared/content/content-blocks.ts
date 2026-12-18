import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CalloutKind, ContentBlock } from '../../core/models/content';
import { Icon, IconName } from '../ui/icon';
import { DocumentCards } from './document-cards';
import { RedFlags } from './red-flags';
import { ResponsiveTable } from './responsive-table';
import { RichHtml } from './rich-html';

const CALLOUT_ICONS: Readonly<Record<CalloutKind, IconName>> = {
  info: 'info',
  tip: 'tip',
  warning: 'warning',
  danger: 'warning',
};

/** Renders compiled content. Callouts contain blocks, so the component renders itself. */
@Component({
  selector: 'app-content-blocks',
  imports: [DocumentCards, Icon, RedFlags, ResponsiveTable, RichHtml],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './content-blocks.html',
})
export class ContentBlocks {
  readonly blocks = input.required<readonly ContentBlock[]>();
  protected readonly icons = CALLOUT_ICONS;
}
