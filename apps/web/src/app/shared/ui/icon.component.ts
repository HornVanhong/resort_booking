import { Component, input } from '@angular/core';

const paths = {
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7v.5',
  dollar: 'M12 2v20M17 6H10a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6H7',
  all: 'M3 10.5 12 3l9 7.5V21H3Z M10 21v-7h4v7',
  island:
    'M2 20q10-5 20 0 M10 18Q9 12 14 6 M14 6q-5-6-10 1 4-2 10-1-8 1-9 7 5-4 9-7 0 6 4 8 0-5-4-8 4-1 8 2-1-6-8-2',
  riverside: 'M2 8q2.5-3 5 0t5 0 5 0 5 0M2 13q2.5-3 5 0t5 0 5 0 5 0M2 18q2.5-3 5 0t5 0 5 0 5 0',
  jungle: 'M12 2 5 12h3l-4 6h16l-4-6h3Z M12 18v4',
  heritage: 'M2 21h20M4 21V11l3-4 2 4v10m6 0V11l2-4 3 4v10M9 11V7l3-5 3 5v4M11 21v-6h2v6',
  wellness: 'M12 18Q4 10 12 2q8 8 0 16ZM8 10Q5 8 2 8q0 12 10 12T22 8q-3 0-6 2',
  'pool-villa': 'M4 14V9l8-6 8 6v5M10 14v-4h4v4M2 17q2.5-2 5 0t5 0 5 0 5 0M2 21q2.5-2 5 0t5 0 5 0 5 0',
  highlands: 'M2 20 10 4l5 10 3-6 5 12ZM7 10l3 2 3-2',
  heart: 'M12 21 3 12C-2 5 7 0 12 7 17 0 26 5 21 12Z',
  star: 'M12 2l3 6.6 7 .8-5.2 5 1.4 7L12 18l-6.2 3.4 1.4-7L2 9.4l7-.8z',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M19 5 5 19',
  arrow: 'M3 12h17m-7-7 7 7-7 7',
  up: 'M5 19 19 5M6 5h13v13',
  search: 'M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
  calendar: 'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18',
  pin: 'M12 22Q4 14 4 10a8 8 0 0 1 16 0q0 4-8 12M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  users: 'M2 20a7 6 0 0 1 14 0M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 4a4 4 0 0 1 0 8m2 3q4 1 4 5',
  check: 'M4 12l5 5L20 6',
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
  panelLeft: 'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5Z M9 3v18',
  chevronsUpDown: 'm7 15 5 5 5-5 M7 9l5-5 5 5',
  logOut: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9',
  rotateCcw: 'M3 12a9 9 0 1 0 3-6.7L3 8 M3 3v5h5',
  layoutGrid: 'M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z',
  shieldCheck: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z m-3-10 2 2 4-4',
  barChart: 'M3 3v18h18 M8 17v-5 M13 17V9 M18 17v-7',
  tag: 'M12 2H2v10l9.29 9.29a1 1 0 0 0 1.42 0l8.58-8.58a1 1 0 0 0 0-1.42L12 2Z M7 7h.01',
  activity: 'M22 12h-4l-3 9L9 3l-3 9H2',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
  settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z',
  bed: 'M2 4v16 M2 8h18a2 2 0 0 1 2 2v10 M2 17h20 M6 8v9',
  home: 'M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10.5Z',
};

@Component({
  selector: 'rb-icon',
  host: { 'aria-hidden': 'true', class: 'inline-flex shrink-0' },
  template: `<svg
    [attr.width]="size()"
    [attr.height]="size()"
    viewBox="0 0 24 24"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linejoin="round"
    stroke-linecap="round"
    [attr.fill]="filled() ? 'currentColor' : 'none'"
  >
    <path [attr.d]="paths[name()]" />
  </svg>`,
})
export class IconComponent {
  readonly paths = paths;
  readonly name = input.required<keyof typeof paths>();
  readonly filled = input(false);
  readonly size = input(18);
}
