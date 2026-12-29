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
      font-size: 11px;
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
    class="inline-flex gap-2 items-center rounded-pill border border-current/20 px-3 text-[13px] hover:underline"
    (click)="i.switchLanguage()"
  >
    <span class="sr-only">{{ i.t('locale') }}</span>
    <span lang="en" [class.font-bold]="!i.isKhmer()">{{ i.t('languageEn') }}</span><span class="opacity-30"
      >|</span
    >
    <span lang="km" [class.font-bold]="i.isKhmer()" style="font-family:'Noto Sans Khmer'">{{
      i.t('languageKm')
    }}</span>
  </button>`,
})
export class LanguageComponent {
  readonly i = inject(LocaleService);
}
