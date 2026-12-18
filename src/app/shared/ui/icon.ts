import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

const ICONS = {
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  moon: 'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  chevron: 'M9 6l6 6-6 6',
  down: 'M6 9l6 6 6-6',
  up: 'M12 19V5M6 11l6-6 6 6',
  info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 11v5M12 8h.01',
  tip: 'M9 18h6M10 21h4M8.5 14.5a6 6 0 1 1 7 0c-.6.5-1 1.2-1 2v.5h-5v-.5c0-.8-.4-1.5-1-2z',
  warning: 'M12 4L2.5 20h19zM12 10v4M12 17h.01',
  star: 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  circle: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16',
  translate: 'M4 5h8M8 3v2M6 5c0 4 3 7 6 8M10 5c-1 4-3 7-6 8M13 21l4-9 4 9M14.5 18h5',
  stamp:
    'M10 3h4v4.5c0 1 .6 1.6 1.5 2l2 1c.9.4 1.5 1.3 1.5 2.3V15H5v-2.2c0-1 .6-1.9 1.5-2.3l2-1c.9-.4 1.5-1 1.5-2zM5 18h14M7 21h10',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M20 20l-4-4',
  pencil: 'M4 20l4.5-1 10.5-10.5-3.5-3.5L5 15.5zM13.5 6.5l4 4',
  send: 'M21 3L3 10.5l7.5 3 3 7.5zM10.5 13.5L21 3',
  home: 'M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-6h4v6',
  folder:
    'M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2h7.5A2.5 2.5 0 0 1 21 9.5v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z',
  calendar: 'M4 6h16v14H4zM4 10.5h16M8.5 3v4M15.5 3v4M8 14.5h3',
  plane:
    'M12 2.5c.9 0 1.5.9 1.5 2V9l7 4.5v2l-7-2v4l2.5 2v1.5L12 20l-4 1v-1.5l2.5-2v-4l-7 2v-2l7-4.5V4.5c0-1.1.6-2 1.5-2z',
  key: 'M15 3a6 6 0 1 1-4.6 9.9L4 19.2V21h3v-2h2v-2h2l1.2-1.2A6 6 0 0 1 15 3M16.5 7.5h.01',
  idcard:
    'M3 5h18v14H3zM6.5 15.5c.5-1.5 1.5-2 2.5-2s2 .5 2.5 2M9 8.5a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5M14.5 9.5h4M14.5 13h4',
  hash: 'M5 9h14M5 15h14M10.5 4L8.5 20M15.5 4l-2 16',
  school: 'M2 9.5l10-5 10 5-10 5zM6 11.5V16c3.5 2.5 8.5 2.5 12 0v-4.5M22 9.5v6',
  health:
    'M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20zM12 10.5v4M10 12.5h4',
  card: 'M3 6h18v12H3zM3 10h18M6.5 14.5h4',
  briefcase: 'M3 8h18v12H3zM9 8V5h6v3M3 13.5h18',
  chat: 'M4 5h16v11H9.5L5 20v-4H4z',
  flag: 'M5 21V4M5 4h12l-2.5 4 2.5 4H5',
  pin: 'M12 21s-7-6-7-11.5a7 7 0 0 1 14 0C19 15 12 21 12 21zM12 7.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4',
} as const;

export type IconName = keyof typeof ICONS;

/** Decorative line icon: always pair it with text or an accessible name on the parent. */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex shrink-0', 'aria-hidden': 'true' },
  template: `
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      [attr.fill]="filled() ? 'currentColor' : 'none'"
      [class]="directional() ? 'rtl:-scale-x-100' : ''"
    >
      <path [attr.d]="path()" />
    </svg>
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly filled = input(false);

  protected readonly path = computed(() => ICONS[this.name()]);
  protected readonly directional = computed(() => ['arrow', 'chevron'].includes(this.name()));
}
