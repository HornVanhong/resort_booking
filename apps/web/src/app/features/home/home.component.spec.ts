import { TestBed } from '@angular/core/testing';
import { expect, it } from 'vitest';
import { HomeComponent } from './home.component';

it('TC-013 filters without filling sparse categories with unrelated cards', () => {
  const home = TestBed.runInInjectionContext(() => new HomeComponent());
  const ids = [
    ['song-saa', 'praek', 'angkor', 'kep-pavilion', 'cardamom', 'saracen'],
    ['song-saa', 'kep-pavilion', 'saracen'],
    ['praek'],
    ['cardamom'],
    ['angkor'],
    ['praek', 'kep-pavilion'],
    ['song-saa', 'angkor'],
    ['cardamom'],
  ];
  home.market.categories.forEach((c, n) => {
    home.active.set(c);
    expect(home.filtered().map((r) => r.id)).toEqual(ids[n]);
  });
  home.active.set('all');
  expect(home.filtered()).toHaveLength(6);
});
