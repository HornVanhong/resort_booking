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
