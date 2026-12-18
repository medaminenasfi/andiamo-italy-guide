import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { LANGUAGE_INFO } from '../../core/models/language';
import { LanguageService } from '../../core/services/language.service';
import { RichHtml } from './rich-html';

/** Warning signs to tick for one listing. Not saved: each listing starts fresh. */
@Component({
  selector: 'app-red-flags',
  imports: [RichHtml, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div *transloco="let t" class="rounded-card border border-line bg-surface">
      <ul class="divide-y divide-line">
        @for (item of items(); track item) {
          <li>
            <label class="flex min-h-touch cursor-pointer items-start gap-4 p-4">
              <input type="checkbox" class="checkbox" (change)="toggle(item)" />
              <span [appRichHtml]="item"></span>
            </label>
          </li>
        }
      </ul>
      <p
        role="status"
        class="rounded-b-card p-4 font-semibold"
        [class]="ticked().size ? 'bg-danger-tint text-danger' : 'bg-sunken'"
        [attr.lang]="info().code"
        [attr.dir]="info().dir"
      >
        {{ ticked().size ? t('redFlags.some', { count: ticked().size }) : t('redFlags.none') }}
      </p>
    </div>
  `,
})
export class RedFlags {
  readonly items = input.required<readonly string[]>();
  protected readonly ticked = signal<ReadonlySet<string>>(new Set());

  private readonly language = inject(LanguageService).language;
  /** The items may be a French fallback, while this message is always translated. */
  protected readonly info = computed(() => LANGUAGE_INFO[this.language()]);

  protected toggle(item: string): void {
    const next = new Set(this.ticked());
    if (!next.delete(item)) {
      next.add(item);
    }
    this.ticked.set(next);
  }
}
