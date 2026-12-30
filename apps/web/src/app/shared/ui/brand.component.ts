import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocaleService } from '../../core/i18n/locale.service';

@Component({
  selector: 'rb-brand',
  imports: [RouterLink],
  template: ` <a [routerLink]="['/', i.locale()]" class="gap-2.5" [class.dark]="dark()">
    <span
      aria-hidden="true"
      lang="en"
      class="mark bg-forest font-display text-[#e8cfa0] italic text-[22px] grid place-items-center size-9"
      >r</span
    >
    <span>
      <strong lang="en" class="block text-forest text-[17px] leading-tight tracking-tight"
        >resort<span class="font-medium text-brass-700">escape</span></strong
      >
      <small class="block text-ink-600 text-[9px] font-semibold tracking-[.24em] uppercase">{{
        i.t('country')
      }}</small><span class="sr-only">{{ i.t('home') }}</span>
    </span>
  </a>`,
  styles: `
    .mark {
      border-radius: 50% 50% 50% 6px;
    }
    small:lang(km) {
      font-size: 11px; line-height:1.5;
    }
    .dark strong,
    .dark small {
      color: white;
    }
    .dark strong span {
      color: var(--rb-brass-300);
    }
  `,
})
export class BrandComponent {
  readonly dark = input(false);
  readonly i = inject(LocaleService);
}

@Component({
  selector: 'rb-language',
  template: `<button
    type="button"
    class="inline-flex gap-0.5 items-center rounded-pill border border-cream-200 bg-secondary/70 p-1 text-[13px] transition-colors hover:border-border-strong"
    (click)="i.switchLanguage()"
  >
    <span class="sr-only">{{ i.t('locale') }}</span>
    <span lang="en" class="rounded-full px-2.5 py-1 transition-all" [class.active-tab]="!i.isKhmer()">{{ i.t('languageEn') }}</span>
    <span lang="km" class="rounded-full px-2.5 py-1 transition-all" [class.active-tab]="i.isKhmer()" style="font-family:'Noto Sans Khmer'">{{
      i.t('languageKm')
    }}</span>
  </button>`,
 styles: `
 .active-tab { background:var(--card);color:var(--primary);font-weight:700;box-shadow:0 1px 2px rgba(27,59,47,.12),0 0 0 1px rgba(230,224,212,.8) }
 :host-context(footer) button { background:rgb(255 255 255 / .06);border-color:rgb(255 255 255 / .18) }
 :host-context(footer) .active-tab { background:rgb(255 255 255 / .18);color:var(--rb-cream-50);box-shadow:none }
 `,
})
export class LanguageComponent {
  readonly i = inject(LocaleService);
}
