import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DOCUMENT,
  inject,
  input,
  signal,
} from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { ACCESS_TYPES, DEGREES, FIELDS, TEACHING_LANGUAGES } from '../../core/models/program';
import { ProgramFinderState } from '../../core/services/program-finder.state';
import { FilterParam, PROGRAM_SORTS } from '../../core/services/program-search';

interface SelectOption {
  readonly value: string;
  /** Translation key, or the text itself for city names. */
  readonly label: string;
  readonly translate: boolean;
}

interface SelectControl {
  readonly param: FilterParam;
  readonly label: string;
  readonly value: string;
  /** Adds an "all" choice. */
  readonly any: boolean;
  readonly options: readonly SelectOption[];
}

const translated = (prefix: string, values: readonly string[]): SelectOption[] =>
  values.map((value) => ({ value, label: prefix + value, translate: true }));

/** Search, filters, sort and sharing for the programme finder. */
@Component({
  selector: 'app-program-filters',
  imports: [TranslocoDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './program-filters.html',
})
export class ProgramFilters {
  readonly cities = input.required<readonly string[]>();

  protected readonly finder = inject(ProgramFinderState);
  private readonly window = inject(DOCUMENT).defaultView;
  protected readonly copy = signal<{ readonly ok: boolean; readonly url: string } | null>(null);

  protected readonly selects = computed<readonly SelectControl[]>(() => {
    const filters = this.finder.filters();
    const select = (
      param: FilterParam,
      label: string,
      value: string,
      options: readonly SelectOption[],
      any = true,
    ): SelectControl => ({ param, label: `programmesPage.${label}`, value, any, options });
    return [
      select('degree', 'degree', filters.degree, translated('programs.degree.', DEGREES)),
      select(
        'lang',
        'language',
        filters.language,
        translated('programs.language.', TEACHING_LANGUAGES),
      ),
      select('field', 'field', filters.field, translated('programs.field.', FIELDS)),
      select(
        'city',
        'city',
        filters.city,
        this.cities().map((city) => ({ value: city, label: city, translate: false })),
      ),
      select('access', 'access', filters.access, translated('programs.access.', ACCESS_TYPES)),
      select(
        'sort',
        'sort',
        filters.sort,
        translated('programmesPage.sorts.', PROGRAM_SORTS),
        false,
      ),
    ];
  });

  protected async share(): Promise<void> {
    const url = this.finder.shareUrl();
    try {
      const clipboard = this.window?.navigator.clipboard;
      if (!clipboard) {
        throw new Error('Clipboard unavailable');
      }
      await clipboard.writeText(url);
      this.copy.set({ ok: true, url });
    } catch {
      this.copy.set({ ok: false, url });
    }
  }
}
