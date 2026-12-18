import { afterNextRender, DestroyRef, Directive, ElementRef, inject, signal } from '@angular/core';

/**
 * Fades an element in when it scrolls into view. Prerendered HTML stays visible:
 * only elements still below the fold after hydration are hidden, and never with reduced motion.
 */
@Directive({
  selector: '[appReveal]',
  host: { '[class.reveal-ready]': 'ready()', '[class.reveal-hidden]': 'hidden()' },
})
export class Reveal {
  protected readonly ready = signal(false);
  protected readonly hidden = signal(false);

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || element.getBoundingClientRect().top < innerHeight) {
        return;
      }
      this.hidden.set(true);
      // Next frame: the hidden state is painted before the transition is switched on.
      requestAnimationFrame(() => this.ready.set(true));
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            this.hidden.set(false);
            observer.disconnect();
          }
        },
        { rootMargin: '0px 0px -8% 0px' },
      );
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
