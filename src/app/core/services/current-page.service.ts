import { computed, inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { stripLocale } from '../routing/locale-path';

/** Path of the current page without its language prefix, e.g. `parcours`. */
@Injectable({ providedIn: 'root' })
export class CurrentPageService {
  private readonly router = inject(Router);
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  readonly path = computed(() => stripLocale(this.url()));
}
