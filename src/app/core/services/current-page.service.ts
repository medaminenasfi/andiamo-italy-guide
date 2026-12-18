import { computed, inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { ContentPage } from '../models/content';
import { stripLocale } from '../routing/locale-path';

@Injectable({ providedIn: 'root' })
export class CurrentPageService {
  private readonly router = inject(Router);
  private readonly current = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.read()),
    ),
    { initialValue: this.read() },
  );

  /** Path without its language prefix, e.g. `parcours/dossier-visa`. */
  readonly path = computed(() => this.current().path);

  /** Title of the content page, empty on other pages. */
  readonly contentTitle = computed(() => this.current().contentTitle);

  private read(): { path: string; contentTitle: string } {
    let route: ActivatedRouteSnapshot = this.router.routerState.snapshot.root;
    while (route.firstChild) {
      route = route.firstChild;
    }
    const content = route.data['content'] as ContentPage | undefined;
    return { path: stripLocale(this.router.url), contentTitle: content?.title ?? '' };
  }
}
