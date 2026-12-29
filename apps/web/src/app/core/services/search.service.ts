import { Injectable, signal } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

const localCalendar = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Phnom_Penh',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function today(now = new Date()) {
  const parts = localCalendar.formatToParts(now);
  return ['year', 'month', 'day'].map((type) => parts.find((p) => p.type === type)!.value).join('-');
}

// UTC is used only to do calendar arithmetic on date-only strings.
export function addDays(date: string, days: number) {
  const d = new Date(date + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function defaults(now = new Date()) {
  const checkIn = addDays(today(now), 1);
  return { checkIn, checkOut: addDays(checkIn, 3) };
}

export function validDate(date: string) {
  return /^\d{4}-\d\d-\d\d$/.test(date) && Number.isFinite(Date.parse(date)) && addDays(date, 0) === date;
}

export function dateError(
  start: string,
  end: string,
  minimum = today(),
): 'missing' | 'rangeError' | 'arrivalError' | null {
  if (!validDate(start) || !validDate(end)) return 'missing';
  if (start < minimum) return 'arrivalError';
  return end <= start ? 'rangeError' : null;
}

const field = <T>(value: T) => new FormControl(value, { nonNullable: true });

@Injectable({ providedIn: 'root' })
export class SearchService {
  private readonly initial = defaults();
  readonly form = new FormGroup({
    destination: field(''),
    checkIn: field(this.initial.checkIn),
    checkOut: field(this.initial.checkOut),
    adults: field(2),
    children: field(0),
    rooms: field(1),
  });
  readonly submitted = signal(false);
}
