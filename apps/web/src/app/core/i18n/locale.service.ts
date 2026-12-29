import { DOCUMENT, Injectable, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, UrlSegment } from '@angular/router';
import { CopyKey, en } from './translations.en';
import { km, months, weekdays, shortDays } from './translations.km';

export function translate(catalog: Partial<Record<CopyKey, string>>, key: CopyKey): string {
  return catalog[key]?.trim() || en[key];
}

@Injectable({ providedIn: 'root' })
export class LocaleService {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly language = signal<'en' | 'km'>('en');
  readonly locale = this.language.asReadonly();
  readonly isKhmer = computed(() => this.locale() === 'km');
  readonly t = (key: CopyKey) => translate(this.isKhmer() ? km : en, key);

  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.language.set(/^\/km(?:[/?#]|$)/.test(event.urlAfterRedirects) ? 'km' : 'en');
        this.document.documentElement.lang = this.locale();
        this.document.title = this.t('title');
      }
    });
  }

  switchLanguage() {
    const url = this.router.parseUrl(this.router.url);
    url.root.children['primary'].segments[0] = new UrlSegment(this.isKhmer() ? 'en' : 'km', {});
    return this.router.navigateByUrl(url);
  }

  formatDate(
    value: string,
    options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' },
  ) {
    const date = new Date(value + 'T00:00:00Z');
    if (!this.isKhmer())
      return new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'UTC' }).format(date);
    if (options.weekday === 'short') return shortDays[date.getUTCDay()];
    const monthYear = months[date.getUTCMonth()] + ' ' + date.getUTCFullYear();
    if (options.month === 'long') return monthYear;
    const prefix = options.dateStyle === 'full' ? weekdays[date.getUTCDay()] + ' ' : '';
    return prefix + date.getUTCDate() + ' ' + monthYear;
  }
}
