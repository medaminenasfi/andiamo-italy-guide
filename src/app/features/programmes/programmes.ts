import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { ContentPage } from '../../core/models/content';
import { LANGUAGE_INFO } from '../../core/models/language';
import { ProgramData } from '../../core/models/program';
import { FavouritesService } from '../../core/services/favourites.service';
import { LanguageService } from '../../core/services/language.service';
import { ProgramFinderState } from '../../core/services/program-finder.state';
import { filterPrograms, sortPrograms } from '../../core/services/program-search';
import { ContentBody } from '../../shared/content/content-body';
import { PageHeader } from '../../shared/content/page-header';
import { VerificationNote } from '../../shared/content/verification-note';
import { ProgramCard } from './program-card';
import { ProgramFilters } from './program-filters';
import { UniversityCards } from './university-cards';

@Component({
  selector: 'app-programmes',
  imports: [
    ContentBody,
    PageHeader,
    ProgramCard,
    ProgramFilters,
    TranslocoDirective,
    UniversityCards,
    VerificationNote,
  ],
  providers: [ProgramFinderState],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './programmes.html',
})
export class Programmes {
  /** Both inputs are bound from the route resolvers. */
  readonly content = input.required<ContentPage>();
  readonly programs = input.required<ProgramData>();

  protected readonly finder = inject(ProgramFinderState);
  private readonly favourites = inject(FavouritesService);
  private readonly language = inject(LanguageService).language;

  protected readonly universities = computed(
    () => new Map(this.programs().universities.map((university) => [university.id, university])),
  );

  protected readonly cities = computed(() =>
    [...new Set(this.programs().programs.map(({ city }) => city))].sort(),
  );

  protected readonly results = computed(() => {
    const filters = this.finder.filters();
    const found = filterPrograms(
      this.programs().programs,
      filters,
      this.universities(),
      this.favourites.set(),
    );
    return sortPrograms(
      found,
      filters.sort,
      this.universities(),
      LANGUAGE_INFO[this.language()].dateLocale,
    );
  });
}
