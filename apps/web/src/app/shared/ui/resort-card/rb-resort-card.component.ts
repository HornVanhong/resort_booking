import { Component, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocaleService } from '../../../core/i18n/locale.service';
import { Resort } from '../../../core/models/marketplace.models';

import { IconComponent } from '../icon.component';
import { PhotoComponent } from '../photo.component';
import { SpotlightDirective } from '../motion/rb-spotlight.directive';
import { TiltDirective } from '../motion/rb-tilt.directive';

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

@Component({
  selector: 'rb-resort-card',
  imports: [IconComponent, PhotoComponent, SpotlightDirective, TiltDirective, RouterLink],
  template: ` @let item = resort();
    @let lang = i.locale();
    <article
      rbSpotlight
      rbTilt
      [maxTilt]="2"
      class="group rounded-card border border-cream-200 hover:border-brass/50 bg-white h-full flex flex-col hover:shadow-sticky transition-[box-shadow,border-color]"
    >
      <div class="relative overflow-hidden rounded-t-card aspect-[4/3]">
        <rb-photo class="rounded-t-card" [url]="item.imageUrl" [alt]="item.imageAlt[lang]" />
        <div class="absolute right-4 top-4">

          <button
            type="button"
            class="round bg-white/85 backdrop-blur-sm hover:bg-white shadow-sm text-forest"
            [attr.aria-pressed]="saved()"
            [attr.aria-label]="t('save') + ' ' + item.name[lang]"
            (click)="toggle.emit(item.id)"
          >
            <rb-icon name="heart" [filled]="saved()" [size]="20" [class.text-terracotta]="saved()" />
          </button>
        </div>
      </div>
      <div class="p-4 xl:p-5 flex flex-col flex-1">
        <div class="flex justify-between items-start gap-2">
          <h3 class="min-h-[2.6rem] leading-snug break-words" [title]="item.name[lang]"><a class="resort-title-link" [routerLink]="['/', lang, 'resorts', item.slug]" [queryParams]="queryParams()">{{ item.name[lang] }}</a></h3>
          <span class="inline-flex items-center gap-1 text-sm font-bold">
            <span class="sr-only">{{ t('rating') }}</span>
            <rb-icon name="star" class="text-brass-700" [filled]="true" [size]="14" />{{ item.rating }}
          </span>
        </div>
        <p class="mt-1 mb-4 text-sm text-ink-600">{{ item.destinationName[lang] }}</p>
        <div class="rate mt-auto border-t border-cream-200 pt-4 flex justify-between items-start gap-2">
          <span class="text-ink-600 text-[13px] leading-snug">
            @for (a of item.topAmenities; track a.en) {
              {{ a[lang] }}
              @if (!$last) {
                ·
              }
            }
          </span>
          <span class="text-ink-600 text-[13px] whitespace-nowrap"
            ><b class="tabular-price text-forest text-lg">{{ usd.format(item.nightlyPriceUsd) }}</b> /
            {{ t('night') }}</span
          >
        </div>
      </div>
    </article>`,
  styles: `
    article { container-type: inline-size }
    .resort-title-link { color: inherit; text-decoration: none; }
    .resort-title-link:hover { color: #7a5d30; text-decoration: underline; text-underline-offset: 3px; }
    .resort-title-link:focus-visible { outline: 2px solid #7a5d30; outline-offset: 3px; border-radius: 3px; }
    @container (max-width: 265px) {
      .rate { flex-direction: column; align-items: start }
    }
  `,
})
export class ResortCardComponent {
  readonly i = inject(LocaleService);
  readonly t = this.i.t;
  readonly usd = usd;
  readonly resort = input.required<Resort>();
  readonly queryParams = input<Record<string, string | string[] | null>>({});
  readonly saved = input(false);
  readonly toggle = output<string>();
}
