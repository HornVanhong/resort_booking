import {IconComponent} from '../icon.component';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocaleService } from '../../../core/i18n/locale.service';
import { MockMarketplaceService } from '../../../core/services/mock-marketplace.service';
import { BrandComponent, LanguageComponent } from '../brand.component';

@Component({
  selector: 'rb-footer',
  imports: [IconComponent, RouterLink, BrandComponent, LanguageComponent],
  template: ` <footer class="bg-forest-900 text-[#bac7bf] text-sm">
    <div class="page pt-16">
      <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr] pb-12">
        <div>
          <rb-brand [dark]="true" />
          <p class="my-5 max-w-56 leading-7">{{ t('tagline') }}</p>
          <div class="flex flex-wrap gap-2">
            @for (key of badges; track key) {
              <span class="inline-flex items-center gap-1 text-xs"><rb-icon [size]="14" [name]="key === 'usd' ? 'dollar' : 'check'" />{{ t(key) }}</span>@if (!$last) { · }
            }
          </div>
        </div>
        <div>
          <h2 class="eyebrow">{{ t('destinations') }}</h2>
          @for (place of market.destinations; track place.id) {
            <a [routerLink]="['/', i.locale(), 'resorts']" [queryParams]="{ destination: place.slug }">{{
              place.name[i.locale()]
            }}</a>
          }
        </div>
        @for (section of sections; track section.heading) {
          <div>
            <h2 class="eyebrow">{{ t(section.heading) }}</h2>
            @for (link of section.links; track link[0]) {
              <a
                [routerLink]="'/' + i.locale() + '/' + link[1]"
                [queryParams]="link[0] === 'ownerLogin' || link[0] === 'list' ? { role: 'owner' } : {}"
                >{{ t(link[0]) }}</a
              >
            }
          </div>
        }
      </div>
      <div class="flex flex-wrap items-center justify-between gap-3 py-6 border-t border-white/15">
        <span>{{ t('legal') }}</span><rb-language />
      </div>
    </div>
  </footer>`,
  styles: `
    a {
      display: flex;
      width: fit-content;
    }
    a:hover {
      color: var(--rb-brass-300);
    }
    h2 {
      color: var(--rb-brass-300);
      margin-bottom: 0.75rem;
      font-family: inherit;
    }
    h2:lang(km) {
      font-family: inherit;
      font-size: 15px;
    }
  `,
})
export class FooterComponent {
  readonly i = inject(LocaleService);
  readonly t = this.i.t;
  readonly market = inject(MockMarketplaceService);
  readonly badges = ['usd', 'pay'] as const;
  readonly sections = [
    {
      heading: 'guestLinks',
      links: [
        ['how', 'how'],
        ['faq', 'faq'],
        ['cancel', 'cancel'],
        ['bookings', 'bookings'],
      ],
    },
    {
      heading: 'partners',
      links: [
        ['list', 'auth/register'],
        ['ownerLogin', 'auth/login'],
        ['terms', 'terms'],
        ['privacy', 'privacy'],
      ],
    },
  ] as const;
}
