import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { ContentPage } from '../../core/models/content';
import { GLOSSARY_CATEGORIES, GlossaryCategory, GlossaryEntry } from '../../core/models/glossary';
import { filterGlossary } from '../../core/services/glossary-search';
import { LanguageService } from '../../core/services/language.service';
import { ContentBody } from '../../shared/content/content-body';
import { PageHeader } from '../../shared/content/page-header';
import { LocalePathPipe } from '../../shared/pipes/locale-path.pipe';

@Component({
  selector: 'app-lexique',
  imports: [ContentBody, LocalePathPipe, PageHeader, RouterLink, TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './lexique.html',
})
export class Lexique {
  /** Both inputs are bound from the route resolvers. */
  readonly content = input.required<ContentPage>();
  readonly glossary = input.required<readonly GlossaryEntry[]>();

  protected readonly language = inject(LanguageService).language;
  protected readonly categories = GLOSSARY_CATEGORIES;
  protected readonly query = signal('');
  protected readonly category = signal<GlossaryCategory | ''>('');

  protected readonly results = computed(() =>
    filterGlossary(this.glossary(), this.query(), this.category(), this.language()),
  );

  protected choose(value: string): void {
    this.category.set(GLOSSARY_CATEGORIES.find((category) => category === value) ?? '');
  }
}
