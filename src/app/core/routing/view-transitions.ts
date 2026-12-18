import { ActivatedRouteSnapshot, ViewTransitionInfo } from '@angular/router';

/** Full path of a router state, without query string or fragment. */
function pathOf(root: ActivatedRouteSnapshot): string {
  const segments: string[] = [];
  for (let route: ActivatedRouteSnapshot | null = root; route; route = route.firstChild) {
    segments.push(...route.url.map(({ path }) => path));
  }
  return segments.join('/');
}

/**
 * Page changes cross-fade. Filter changes (same page, new query string) and visitors
 * who ask for reduced motion get no transition.
 */
export function onViewTransitionCreated({ transition, from, to }: ViewTransitionInfo): void {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || pathOf(from) === pathOf(to)) {
    transition.skipTransition();
  }
}
