import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { ContentBlock, HeadingBlock } from '../../core/models/content';
import { Icon } from '../ui/icon';
import { RichHtml } from './rich-html';

/** Sticky side list on desktop, collapsible list on small screens. */
@Component({
  selector: 'app-table-of-contents',
  imports: [Icon, NgTemplateOutlet, RichHtml, RouterLink, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'print:hidden' },
  templateUrl: './table-of-contents.html',
})
export class TableOfContents {
  readonly blocks = input.required<readonly ContentBlock[]>();

  protected readonly headings = computed(() =>
    this.blocks().filter(
      (block): block is HeadingBlock => block.type === 'heading' && block.level === 2,
    ),
  );
}
