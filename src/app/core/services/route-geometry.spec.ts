import { milestoneT, pointAt, ROUTES, routePath, routePathTo } from './route-geometry';

describe('route geometry', () => {
  const route = ROUTES.wide;

  it('starts in Tunis and ends in Italy', () => {
    expect(pointAt(route, 0)).toEqual({ x: 64, y: 262 });
    expect(pointAt(route, 1)).toEqual({ x: 580, y: 72 });
    expect(pointAt(route, 2)).toEqual(pointAt(route, 1));
  });

  it('joins curves at their shared point', () => {
    expect(pointAt(route, 0.5)).toEqual({ x: 320, y: 196 });
  });

  it('writes one path through every curve', () => {
    expect(routePath(route)).toBe('M64 262C150 300 230 190 320 196C410 202 470 90 580 72');
  });

  it('spaces milestones away from both ends', () => {
    expect(milestoneT(0, 3)).toBe(0.25);
    expect(milestoneT(2, 3)).toBe(0.75);
  });
});

describe('routePathTo', () => {
  const route = ROUTES.wide;

  it('is empty at the start and the whole route at the end', () => {
    expect(routePathTo(route, 0)).toBe('M64 262');
    expect(routePathTo(route, 1)).toBe(routePath(route));
  });

  it('stops where the travelling marker is', () => {
    const path = routePathTo(route, 0.25);
    const { x, y } = pointAt(route, 0.25);
    expect(path.endsWith(`${x} ${y}`)).toBe(true);
    expect(path.match(/C/g)).toHaveLength(1);
  });
});
