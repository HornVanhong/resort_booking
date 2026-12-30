import { expect, it } from 'vitest';
import { MockMarketplaceService, publicStays } from './mock-marketplace.service';

it('TC-003 exposes only approved bilingual examples', () => {
  const data = new MockMarketplaceService();
  expect(data.destinations).toHaveLength(6);
  expect(data.categories).toHaveLength(8);
  const stays = publicStays([...data.resorts, { ...data.resorts[0], status: 'PENDING_APPROVAL' }]);
  expect(stays).toHaveLength(6);
  for (const s of stays) {
    expect(s.status).toBe('APPROVED');
    expect(s.paymentMode).toBe('PAY_AT_PROPERTY');
    expect(s.nightlyPriceUsd).toBeGreaterThan(0);
    expect(s.topAmenities).toHaveLength(3);
    for (const label of [s.name, s.imageAlt, s.destinationName, ...s.topAmenities]) {
      expect(label.en).toMatch(/[a-z]/i);
      expect(label.km).toMatch(/[ក-៹]/);
    }
  }
});

it('TC-027 provides twelve stable bilingual listing fixtures without changing homepage order', () => {
  const data = new MockMarketplaceService();
  const catalog = data.listingResorts;
  expect(catalog).toHaveLength(12);
  expect(data.resorts.map((stay) => stay.id)).toEqual(catalog.slice(0, 6).map((stay) => stay.id));
  expect(new Set(catalog.map((stay) => stay.id)).size).toBe(12);
  expect(new Set(catalog.map((stay) => stay.slug)).size).toBe(12);
  expect(catalog.map((stay) => stay.fixtureOrder)).toEqual(Array.from({ length: 12 }, (_, index) => index));
  for (const stay of catalog) {
    expect(stay.name.en.length).toBeGreaterThan(0);
    expect(stay.name.km).toMatch(/[ក-៹]/);
    expect(data.listingDestinations.some((destination) => destination.slug === stay.destinationSlug)).toBe(true);
    expect(stay.categories.length).toBeGreaterThan(0);
    expect(stay.amenityKeys.length).toBeGreaterThan(0);
    expect(stay.nightlyPriceUsd).toBeGreaterThan(0);
    expect(stay.paymentMode).toBe('PAY_AT_PROPERTY');
    expect(stay.imageUrl).toMatch(/^assets\/images\/.+\.jpg$/);
  }
});
