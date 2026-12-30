import { Component, ElementRef, afterNextRender, inject, input, output, signal, OnDestroy } from '@angular/core';
import { LocaleService } from '../../../core/i18n/locale.service';
import { Category } from '../../../core/models/marketplace.models';
import { IconComponent } from '../icon.component';

@Component({
  selector: 'rb-category-rail',
  imports: [IconComponent],
  template: ` <div class="relative border-b border-cream-200 pt-3 md:pt-9">
    <div
      #rail
      role="group"
      [attr.aria-label]="t('category')"
      class="rail overflow-x-auto snap-x snap-mandatory scroll-px-4 flex px-4 gap-6 md:gap-9"
      (scroll)="measure()"
    >
      @for (key of categories(); track key) {
        <button
          type="button"
          [attr.aria-pressed]="activeSlug() === key"
          [attr.aria-controls]="resultsId()"
          class="snap-start flex flex-col items-center shrink-0 gap-2 text-[13px] font-medium text-ink-600 hover:text-forest border-b-2 border-transparent pt-2 pb-4"
          (click)="select.emit(key)"
        >
          <rb-icon [name]="key" [size]="22" />{{ t(key) }}
        </button>
      }
    </div>
    @if (canScrollRight()) {
      <div aria-hidden="true" class="fade-cue pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-cream-50 to-transparent md:hidden"></div>
    }
  </div>`,
  styles: `
    .rail {scrollbar-width:none} .rail::-webkit-scrollbar{display:none}
    button:first-child { margin-left: auto; }
    button:last-child { margin-right: auto; }
    button[aria-pressed='true'] { color: var(--rb-forest-800); font-weight:700; border-color:currentColor; }
    button:focus-visible { outline: 3px solid var(--rb-brass-700); outline-offset:-3px; }
  `,
})
export class CategoryRailComponent implements OnDestroy {
  readonly t = inject(LocaleService).t;
  readonly categories = input.required<readonly Category[]>();
  readonly activeSlug = input.required<Category>();
  readonly resultsId = input('featured');
  readonly select = output<Category>();
  readonly canScrollRight = signal(false);
  private readonly host = inject(ElementRef<HTMLElement>);
  private resizeObserver?: ResizeObserver;

  constructor() {
    afterNextRender(() => {
      const rail = this.railElement();
      this.resizeObserver = new ResizeObserver(() => this.measure());
      this.resizeObserver.observe(rail);
      this.resizeObserver.observe(rail.firstElementChild ?? rail);
      this.measure();
    });
  }

  private railElement(): HTMLElement {
    return this.host.nativeElement.querySelector('.rail')!;
  }

  ngOnDestroy(): void { this.resizeObserver?.disconnect(); }

  measure(): void {
    const rail = this.host.nativeElement.querySelector('.rail') as HTMLElement | null;
    if (!rail) return;
    this.canScrollRight.set(rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 2);
  }
}
