import { Component, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LocaleService } from '../../../core/i18n/locale.service';
import { BrandComponent, LanguageComponent } from '../brand.component';
import { IconComponent } from '../icon.component';

@Component({
  selector: 'rb-header',
  imports: [RouterLink, NgTemplateOutlet, BrandComponent, LanguageComponent, IconComponent],
  host: { class: 'block sticky top-0 z-40' },
  template: ` <header class="bg-white/95 border-b border-cream-200 backdrop-blur-md">
      <div
        class="page flex justify-between items-center min-h-16 lg:min-h-[76px] text-sm text-forest font-medium"
      >
        <rb-brand />
        <nav class="hidden lg:flex gap-6 xl:gap-9" [attr.aria-label]="t('nav')">
          <ng-container *ngTemplateOutlet="links" />
        </nav>
        <div class="flex items-center gap-1 lg:gap-5">
          <rb-language />
          <div class="hidden lg:flex items-center gap-5"><ng-container *ngTemplateOutlet="actions" /></div>
          <button
            class="round lg:hidden"
            aria-haspopup="dialog"
            [attr.aria-label]="t('open')"
            (click)="drawer.showModal()"
          >
            <rb-icon name="menu" [size]="23" />
          </button>
        </div>
      </div>
    </header>
    <dialog
      #drawer
      [attr.aria-label]="t('nav')"
      (keydown)="trap($event, drawer)"
      class="ml-auto mr-0 h-dvh max-h-none w-80 bg-cream p-6 text-forest backdrop:bg-forest-900/60"
      (click)="$event.target === drawer && drawer.close()"
    >
<div><div class="flex justify-between items-center mb-8">
        <rb-brand (click)="drawer.close()" />
        <button class="round" autofocus [attr.aria-label]="t('close')" (click)="drawer.close()">
          <rb-icon name="close" />
        </button>
      </div>
      <nav class="grid gap-3 font-semibold" [attr.aria-label]="t('nav')" (click)="drawer.close()">
        <ng-container *ngTemplateOutlet="links" />
        <hr />
        <ng-container *ngTemplateOutlet="actions" />
      </nav>
</div>
 <div class="border-t border-cream-200 pt-4"><rb-language (click)="drawer.close()" /><p class="mt-3 text-xs text-ink-600">{{ t('usd') }} · {{ t('pay') }}</p></div>
 </dialog>
    <ng-template #links>
      <a [routerLink]="['/', i.locale(), 'resorts']">{{ t('explore') }}</a>
      <a [routerLink]="['/', i.locale()]" fragment="destinations">{{ t('destinations') }}</a>
      <a [routerLink]="['/', i.locale()]" fragment="promise">{{ t('why') }}</a>
    </ng-template>
    <ng-template #actions>
      <a [routerLink]="['/', i.locale(), 'auth', 'login']">{{ t('login') }}</a>
      <a
        class="pill !px-5"
        [routerLink]="['/', i.locale(), 'auth', 'register']"
        [queryParams]="{ role: 'owner' }"
        >{{ t('list') }}</a
      >
    </ng-template>`,
  styles: `
    header {
      box-shadow: 0 1px 0 rgba(27, 59, 47, 0.04), 0 8px 28px -20px rgba(27, 59, 47, 0.22);
    }
    a:not(.pill) {
      position: relative;
    }
    a:not(.pill)::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 8px;
      height: 1.5px;
      background: var(--rb-brass-500);
      transform: scaleX(0);
      transform-origin: left center;
      transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    a:not(.pill):hover {
      color: var(--rb-brass-700);
    }
    nav a:not(.pill):hover::after {
      transform: scaleX(1);
    }
    dialog[open] {display:flex;flex-direction:column;justify-content:space-between;gap:32px;
      animation: slide 0.26s cubic-bezier(0.22, 1, 0.36, 1);
    }
    @keyframes slide {
      from {
        transform: translateX(100%);
      }
    }
  `,
})
export class HeaderComponent {
  trap(event: KeyboardEvent, drawer: HTMLDialogElement) {
    if (event.key !== 'Tab') return;
    const controls = drawer.querySelectorAll<HTMLElement>('a,button');
    const backwards = event.shiftKey;
    if (event.target === controls[backwards ? 0 : controls.length - 1]) {
      event.preventDefault();
      controls[backwards ? controls.length - 1 : 0].focus();
    }
  }
  readonly i = inject(LocaleService);
  readonly t = this.i.t;
}
