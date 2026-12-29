import { expect, it, vi } from 'vitest';
import { dateError, defaults } from '../../../core/services/search.service';

it('TC-007 derives the next day and three nights across Cambodia midnight', () => {
  expect(defaults(new Date('2026-12-31T16:59Z'))).toEqual({ checkIn: '2027-01-01', checkOut: '2027-01-04' });
  expect(defaults(new Date('2026-12-31T17:00Z'))).toEqual({ checkIn: '2027-01-02', checkOut: '2027-01-05' });
});

it('TC-008 accepts today and leap day, rejects missing, invalid or expired dates', () => {
  vi.useFakeTimers();
  try {
    vi.setSystemTime(new Date('2028-02-28T16:59Z'));
    const from = '2028-02-28',
      to = '2028-02-29';
    expect(dateError(from, to)).toBeNull();
    expect(dateError(to, '2028-03-01')).toBeNull();
    expect(dateError(to, to)).toBe('rangeError');
    expect(dateError(to, from)).toBe('rangeError');
    expect(dateError('', to)).toBe('missing');
    expect(dateError(from, '')).toBe('missing');
    expect(dateError(from, '2028-02-30')).toBe('missing');
    vi.setSystemTime(new Date('2028-02-28T17:00Z'));
    expect(dateError(from, to)).toBe('arrivalError');
  } finally {
    vi.useRealTimers();
  }
});
