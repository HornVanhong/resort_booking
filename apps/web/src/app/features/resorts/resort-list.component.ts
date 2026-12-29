import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CopyKey } from '../../core/i18n/translations.en';
import { LocaleService } from '../../core/i18n/locale.service';
import { MockMarketplaceService } from '../../core/services/mock-marketplace.service';
import { dateError } from '../../core/services/search.service';

@Component({
  imports: [RouterLink],
  template: ` <section class="page py-20 min-h-[60vh]">
    <div class="max-w-2xl mx-auto">
      <span class="eyebrow">{{ t('demo') }}</span>
      <h1 class="my-6 !text-4xl">{{ t(heading()) }}</h1>
      @if (heading() === 'preview') {
        @if (summary(); as details) {
          @if (details.length) {
            <dl class="p-6 bg-white border border-cream-200 rounded-card mb-6">
              @for (row of details; track row[0]) {
                <div class="flex flex-wrap justify-between gap-3 py-2">
                  <dt>{{ t(row[0]) }}</dt>
                  <dd class="font-semibold">{{ row[1] }}</dd>
                </div>
              }
            </dl>
          }
          <p>{{ t('notice') }}</p>
        } @else {
          <p role="alert">{{ t('invalid') }}</p>
        }
      } @else {
        <p>{{ t('later') }}</p>
      }
      <a [routerLink]="['/', i.locale()]" class="pill mt-8">{{ t('back') }}</a>
    </div>
  </section>`,
})
export class ResortListComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly market = inject(MockMarketplaceService);
  private readonly params = toSignal(this.route.queryParamMap, { requireSync: true });
  private readonly segments = toSignal(this.route.url, { requireSync: true });
  readonly i = inject(LocaleService);
  readonly t = this.i.t;
  readonly heading = computed<CopyKey>(() => {
    const path = this.segments()
      .map((s) => s.path)
      .join('/');
    if (path === 'resorts') return 'preview';
    if (path === 'auth/login') return this.params().get('role') === 'owner' ? 'ownerLogin' : 'login';
    if (path === 'auth/register') return 'list';
    return (
      (['terms', 'privacy', 'bookings', 'cancel', 'how', 'faq'] as const).find((k) => k === path) ?? 'demo'
    );
  });
  readonly summary = computed(() => {
    const p = this.params();
    const rows: [CopyKey, string][] = [];
    const keys = ['destination', 'category', 'checkIn', 'checkOut', 'guests', 'rooms'];
    if (keys.some((k) => p.getAll(k).length > 1)) return null;
    if (p.has('destination')) {
      const place = this.market.destinations.find((d) => d.slug === p.get('destination'));
      if (!place) return null;
      rows.push(['destination', place.name[this.i.locale()]]);
    }
    if (p.has('category')) {
      const category = this.market.categories.find((c) => c === p.get('category'));
      if (!category) return null;
      rows.push(['category', this.t(category)]);
    }
    if (keys.slice(2).some((k) => p.has(k))) {
      const start = p.get('checkIn') || '',
        end = p.get('checkOut') || '';
      const guests = p.get('guests') || '',
        rooms = p.get('rooms') || '';
      if (
        dateError(start, end) ||
        ![guests, rooms].every((v) => /^[1-9]\d*$/.test(v) && Number.isSafeInteger(+v))
      )
        return null;
      if (!p.has('destination')) rows.push(['destination', this.t('any')]);
      rows.push(
        ['checkIn', this.i.formatDate(start)],
        ['checkOut', this.i.formatDate(end)],
        ['guestLinks', guests],
        ['rooms', rooms],
      );
    }
    return rows;
  });
}
