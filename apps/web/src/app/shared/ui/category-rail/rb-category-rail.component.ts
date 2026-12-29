import { Component, inject, input, output } from '@angular/core';
import { LocaleService } from '../../../core/i18n/locale.service';
import { Category } from '../../../core/models/marketplace.models';
import { IconComponent } from '../icon.component';

@Component({
  selector: 'rb-category-rail',
  imports: [IconComponent],
  template: ` <div class="border-b border-cream-200 pt-6 md:pt-9">
    <div role="group" [attr.aria-label]="t('category')" class="overflow-x-auto flex px-4 gap-6 md:gap-9">
      @for (key of categories(); track key) {
        <button
          type="button"
          [attr.aria-pressed]="activeSlug() === key"
          aria-controls="featured"
          class="flex flex-col items-center shrink-0 gap-2 text-[13px] font-medium text-ink-600 hover:text-forest border-b-2 border-transparent pt-2 pb-4"
          (click)="select.emit(key)"
        >
          <rb-icon [name]="key" [size]="22" />{{ t(key) }}
        </button>
      }
    </div>
  </div>`,
  styles: `
    button:first-child {
      margin-left: auto;
    }
    button:last-child {
      margin-right: auto;
    }
    button[aria-pressed='true'] {
      color: var(--rb-forest-800);
      font-weight: 700;
      border-color: currentColor;
    }
    button:focus-visible {
      outline-offset: -3px;
    }
  `,
})
export class CategoryRailComponent {
  readonly t = inject(LocaleService).t;
  readonly categories = input.required<readonly Category[]>();
  readonly activeSlug = input.required<Category>();
  readonly select = output<Category>();
}
