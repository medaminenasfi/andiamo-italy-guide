import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  signal,
} from '@angular/core';
import { MilestoneState } from '../../core/models/journey';
import {
  milestoneT,
  pointAt,
  ROUTES,
  routePath,
  routePathTo,
  RouteShape,
} from '../../core/services/route-geometry';

let nextId = 0;

/** Labels and flag position for each shape, in SVG units. */
const LAYOUT = {
  wide: {
    font: 22,
    tunis: { x: 64, y: 234, anchor: 'middle' },
    italia: { x: 580, y: 112, anchor: 'middle' },
  },
  tall: {
    font: 20,
    tunis: { x: 94, y: 404, anchor: 'start' },
    italia: { x: 240, y: 40, anchor: 'end' },
  },
} as const;

/**
 * The crossing from Tunis to Italy, drawn as a dotted route. Milestones light up as the
 * travelling marker passes them and it stops at the visitor's current step.
 * Geography: never mirrored in Arabic.
 */
@Component({
  selector: 'app-route-map',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  templateUrl: './route-map.html',
})
export class RouteMap {
  readonly shape = input<RouteShape>('wide');
  /** State of each milestone, in journey order. */
  readonly states = input.required<readonly MilestoneState[]>();
  /** Where the marker stops: 0 = Tunis, 1 = Italy. */
  readonly progress = input.required<number>();
  readonly label = input.required<string>();

  protected readonly maskId = `route-mask-${nextId++}`;
  /** Animated position of the marker, starting from Tunis. */
  protected readonly travelled = signal(0);

  protected readonly route = computed(() => ROUTES[this.shape()]);
  protected readonly layout = computed(() => LAYOUT[this.shape()]);
  protected readonly viewBox = computed(() => `0 0 ${this.route().width} ${this.route().height}`);
  protected readonly path = computed(() => routePath(this.route()));
  protected readonly travelledPath = computed(() => routePathTo(this.route(), this.travelled()));
  protected readonly start = computed(() => pointAt(this.route(), 0));
  protected readonly end = computed(() => pointAt(this.route(), 1));
  protected readonly marker = computed(() => pointAt(this.route(), this.travelled()));
  protected readonly arrived = computed(() => this.travelled() >= this.progress() - 0.001);

  protected readonly milestones = computed(() => {
    const states = this.states();
    return states.map((state, position) => {
      const t = milestoneT(position, states.length);
      return { ...pointAt(this.route(), t), state, reached: this.travelled() >= t - 0.001 };
    });
  });

  constructor() {
    let frame = 0;
    // frame stays 0 on the server, where there is no animation frame to cancel.
    inject(DestroyRef).onDestroy(() => frame && cancelAnimationFrame(frame));
    // Browser only: travel from where the marker is to the new target.
    afterRenderEffect(() => {
      const target = this.progress();
      cancelAnimationFrame(frame);
      const from = this.travelled();
      if (matchMedia('(prefers-reduced-motion: reduce)').matches || from === target) {
        this.travelled.set(target);
        return;
      }
      const duration = 600 + 1800 * Math.abs(target - from);
      const begin = performance.now();
      const step = (now: number) => {
        const u = Math.min(1, (now - begin) / duration);
        const eased = u < 0.5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2;
        this.travelled.set(from + (target - from) * eased);
        if (u < 1) {
          frame = requestAnimationFrame(step);
        }
      };
      frame = requestAnimationFrame(step);
    });
  }
}
