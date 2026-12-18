import { Location } from '@angular/common';
import { afterNextRender, DOCUMENT, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FavouritesService } from './favourites.service';
import {
  DEFAULT_FILTERS,
  FilterParam,
  filtersFromParams,
  filtersToParams,
  ProgramFilters,
  withParam,
} from './program-search';

/**
 * Filters of the programme finder, mirrored in the address bar so a search can be shared.
 * Query changes do not re-run the route resolvers nor move focus (see `App`).
 * Provided by the finder page: each visit starts from the URL.
 */
@Injectable()
export class ProgramFinderState {
  private readonly location = inject(Location);
  private readonly router = inject(Router);
  private readonly window = inject(DOCUMENT).defaultView;
  private readonly favourites = inject(FavouritesService);
  private readonly state = signal<ProgramFilters>(DEFAULT_FILTERS);

  readonly filters = this.state.asReadonly();

  constructor() {
    // The prerendered page has no query: read it after hydration to avoid a mismatch.
    afterNextRender(() => {
      const query = this.location.path().split('?')[1] ?? '';
      this.state.set(filtersFromParams(new URLSearchParams(query)));
    });
  }

  update(patch: Partial<ProgramFilters>): void {
    this.state.update((filters) => ({ ...filters, ...patch }));
    this.writeUrl();
  }

  setParam(param: FilterParam, value: string): void {
    this.state.update((filters) => withParam(filters, param, value));
    this.writeUrl();
  }

  reset(): void {
    this.state.set(DEFAULT_FILTERS);
    this.writeUrl();
  }

  /** Full link to this search; favourites become an explicit list. */
  shareUrl(): string {
    const origin = this.window?.location.origin ?? '';
    const query = filtersToParams(this.state(), this.favourites.ids()).toString();
    return origin + this.path() + (query ? `?${query}` : '');
  }

  private path(): string {
    return this.location.path().split('?')[0];
  }

  /** Through the router, so links that keep the query (language switcher) see the filters. */
  private writeUrl(): void {
    const query = filtersToParams(this.state()).toString();
    void this.router.navigateByUrl(this.path() + (query ? `?${query}` : ''), {
      replaceUrl: true,
      scroll: 'manual',
    });
  }
}
