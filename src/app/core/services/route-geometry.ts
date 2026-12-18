/** Point in SVG user units. */
export interface Point {
  readonly x: number;
  readonly y: number;
}

/** Cubic Bézier: start, two control points, end. */
export type Curve = readonly [Point, Point, Point, Point];

export interface Route {
  readonly width: number;
  readonly height: number;
  readonly curves: readonly Curve[];
}

const p = (x: number, y: number): Point => ({ x, y });

/** Tunis at the bottom left, Italy at the top right: never mirrored, it is geography. */
export const ROUTES = {
  wide: {
    width: 640,
    height: 320,
    curves: [
      [p(64, 262), p(150, 300), p(230, 190), p(320, 196)],
      [p(320, 196), p(410, 202), p(470, 90), p(580, 72)],
    ],
  },
  tall: {
    width: 320,
    height: 420,
    curves: [
      [p(70, 372), p(10, 290), p(230, 300), p(168, 214)],
      [p(168, 214), p(110, 132), p(300, 140), p(252, 62)],
    ],
  },
} as const satisfies Record<string, Route>;

export type RouteShape = keyof typeof ROUTES;

/** SVG path data for the route. */
export function routePath({ curves }: Route): string {
  const [start] = curves[0];
  const parts = curves.map(
    ([, c1, c2, end]) => `C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${end.x} ${end.y}`,
  );
  return `M${start.x} ${start.y}${parts.join('')}`;
}

/** Point at `t` (0 = start, 1 = end); each curve takes an equal share of `t`. */
export function pointAt({ curves }: Route, t: number): Point {
  const clamped = Math.min(1, Math.max(0, t));
  const scaled = clamped * curves.length;
  const index = Math.min(curves.length - 1, Math.floor(scaled));
  const u = scaled - index;
  const [a, b, c, d] = curves[index];
  const v = 1 - u;
  const mix = (k: 'x' | 'y') =>
    v * v * v * a[k] + 3 * v * v * u * b[k] + 3 * v * u * u * c[k] + u * u * u * d[k];
  return { x: Math.round(mix('x') * 10) / 10, y: Math.round(mix('y') * 10) / 10 };
}

/** Where milestone `position` (0-based) of `count` sits: evenly spaced, clear of both ends. */
export function milestoneT(position: number, count: number): number {
  return (position + 1) / (count + 1);
}

const lerp = (a: Point, b: Point, u: number): Point => ({
  x: a.x + (b.x - a.x) * u,
  y: a.y + (b.y - a.y) * u,
});

const round = (value: number) => Math.round(value * 10) / 10;

/** Path data from the start to `t`: the part of the journey already travelled. */
export function routePathTo(route: Route, t: number): string {
  const { curves } = route;
  const scaled = Math.min(1, Math.max(0, t)) * curves.length;
  const [start] = curves[0];
  const parts: string[] = [];
  curves.forEach(([a, b, c, d], index) => {
    const u = Math.min(1, scaled - index);
    if (u <= 0) {
      return;
    }
    // De Casteljau: the first part of the curve, cut at u.
    const ab = lerp(a, b, u);
    const bc = lerp(b, c, u);
    const cd = lerp(c, d, u);
    const abc = lerp(ab, bc, u);
    const bcd = lerp(bc, cd, u);
    const end = lerp(abc, bcd, u);
    parts.push(
      `C${round(ab.x)} ${round(ab.y)} ${round(abc.x)} ${round(abc.y)} ${round(end.x)} ${round(end.y)}`,
    );
  });
  return `M${start.x} ${start.y}${parts.join('')}`;
}
