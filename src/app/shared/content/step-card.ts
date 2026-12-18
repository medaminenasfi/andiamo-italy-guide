import { booleanAttribute, ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentSummary } from '../../core/models/content';
import { LanguageService } from '../../core/services/language.service';
import { LocalePathPipe } from '../pipes/locale-path.pipe';
import { Icon } from '../ui/icon';
import { StatusBadge } from '../ui/status-badge';

/** Whole-card link to a content page. */
@Component({
  selector: 'app-step-card',
  imports: [Icon, LocalePathPipe, RouterLink, StatusBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      class="flex h-full items-start gap-4 rounded-card border border-line bg-surface p-4 hover:border-primary sm:p-5"
      [routerLink]="step().path | localePath: language()"
    >
      <div class="min-w-0 flex-1">
        @if (step().period) {
          <p class="text-sm text-ink-soft">{{ step().period }}</p>
        }
        <h3 class="text-lg">{{ step().title }}</h3>
        @if (!compact()) {
          <p class="mt-1 text-ink-soft">{{ step().description }}</p>
          <app-status-badge class="mt-3 block" [status]="step().status" />
        }
      </div>
      <app-icon name="arrow" class="text-primary" />
    </a>
  `,
})
export class StepCard {
  readonly step = input.required<ContentSummary>();
  /** Hides the description and badge, for previews. */
  readonly compact = input(false, { transform: booleanAttribute });
  protected readonly language = inject(LanguageService).language;
}
