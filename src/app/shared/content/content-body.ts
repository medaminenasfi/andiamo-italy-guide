import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { ContentPage } from '../../core/models/content';
import { LANGUAGE_INFO } from '../../core/models/language';
import { LanguageService } from '../../core/services/language.service';
import { ContentBlocks } from './content-blocks';

/** Page body, with a notice and the right direction when it falls back to French. */
@Component({
  selector: 'app-content-body',
  imports: [ContentBlocks, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (fallback(); as info) {
      <p *transloco="let t" class="mb-8 rounded-control bg-sunken px-4 py-3 text-sm">
        {{ t('content.notTranslated') }}
      </p>
      <div [attr.lang]="info.code" [attr.dir]="info.dir">
        <app-content-blocks [blocks]="page().blocks" />
      </div>
    } @else {
      @if (!page().reviewed) {
        <p *transloco="let t" class="mb-8 rounded-control bg-sunken px-4 py-3 text-sm">
          {{ t('content.notReviewed') }}
        </p>
      }
      <app-content-blocks [blocks]="page().blocks" />
    }
  `,
})
export class ContentBody {
  readonly page = input.required<ContentPage>();
  private readonly language = inject(LanguageService).language;

  protected readonly fallback = computed(() => {
    const { bodyLanguage } = this.page();
    return bodyLanguage === this.language() ? null : LANGUAGE_INFO[bodyLanguage];
  });
}
