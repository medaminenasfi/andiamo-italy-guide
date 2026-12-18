import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DocumentItem } from '../../core/models/content';
import { StatusBadge } from '../ui/status-badge';
import { RichHtml } from './rich-html';

@Component({
  selector: 'app-document-cards',
  imports: [RichHtml, StatusBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul class="grid gap-3 sm:grid-cols-2">
      @for (item of items(); track item.title) {
        <li class="rounded-card border border-line bg-surface p-4">
          <p class="font-semibold">{{ item.title }}</p>
          @if (item.form) {
            <p class="text-sm text-ink-soft">{{ item.form }}</p>
          }
          @if (item.html) {
            <p class="rich-text mt-1" [appRichHtml]="item.html"></p>
          }
          @if (item.status; as status) {
            <app-status-badge class="mt-2 block" [status]="status" />
          }
        </li>
      }
    </ul>
  `,
})
export class DocumentCards {
  readonly items = input.required<readonly DocumentItem[]>();
}
