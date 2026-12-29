import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { LocaleService } from '../../../core/i18n/locale.service';
import { addDays, today } from '../../../core/services/search.service';
import { IconComponent } from '../icon.component';

@Component({
  selector: 'rb-calendar',
  imports: [IconComponent],
  template: ` <div class="flex justify-between items-center mb-2">
      <button
        type="button"
        class="round"
        [attr.aria-label]="i.t('prev')"
        [disabled]="month() <= minimum.slice(0, 7)"
        (click)="turn(-1)"
      >
        <rb-icon name="left" />
      </button>
      <strong aria-live="polite">{{
        i.formatDate(month() + '-01', { month: 'long', year: 'numeric' })
      }}</strong>
      <button type="button" class="round" [attr.aria-label]="i.t('next')" (click)="turn(1)">
        <rb-icon name="right" />
      </button>
    </div>
    <div class="grid grid-cols-7 text-center items-center">
      @for (day of weekdays; track day) {
        <span class="text-xs text-ink-600 py-2">{{ i.formatDate(day, { weekday: 'short' }) }}</span>
      }
      @for (date of days(); track date) {
        <button
          type="button"
          class="day rounded-full"
          [attr.data-day]="date"
          [disabled]="date < minimum"
          [attr.aria-label]="i.formatDate(date, { dateStyle: 'full' })"
          [attr.aria-pressed]="date === selected()"
          [class.between]="date > start() && date < end()"
          [style.grid-column-start]="$first ? offset() : null"
          [tabIndex]="date === cursor() ? 0 : -1"
          (keydown)="move($event, date)"
          (click)="pick.emit(date)"
        >
          {{ +date.slice(-2) }}
        </button>
      }
    </div>`,
  styles: `
    .between {
      background: var(--rb-forest-100);
    }
    .day:enabled:hover,
    .day[aria-pressed='true'] {
      background: var(--rb-forest-800);
      color: white;
    }
  `,
})
export class CalendarComponent {
  readonly i = inject(LocaleService);
  private readonly view = inject(ChangeDetectorRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly start = input.required<string>();
  readonly end = input.required<string>();
  readonly selected = input.required<string>();
  readonly pick = output<string>();
  readonly minimum = today();
  readonly weekdays = Array.from({ length: 7 }, (_, n) => addDays('2026-01-04', n));
  readonly cursor = signal(this.minimum);
  readonly month = computed(() => this.cursor().slice(0, 7));
  readonly offset = computed(() => new Date(this.month() + '-01').getUTCDay() + 1);
  readonly days = computed(() => {
    const first = this.month() + '-01';
    const count = new Date(this.adjacent(1)).getTime() - new Date(first).getTime();
    return Array.from({ length: count / 86400000 }, (_, n) => addDays(first, n));
  });

  ngOnInit() {
    if (this.selected() >= this.minimum) this.cursor.set(this.selected());
  }

  private adjacent(direction: number) {
    const date = new Date(this.month() + '-01');
    date.setUTCMonth(date.getUTCMonth() + direction);
    return date.toISOString().slice(0, 10);
  }

  turn(direction: number) {
    const next = this.adjacent(direction);
    this.cursor.set(next < this.minimum ? this.minimum : next);
  }

  move(event: KeyboardEvent, date: string) {
    const shift: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowDown: 7, ArrowUp: -7 };
    const delta = shift[event.key];
    if (!delta) return;
    event.preventDefault();
    const target = addDays(date, delta);
    if (target < this.minimum) return;
    this.cursor.set(target);
    this.view.detectChanges();
    this.host.nativeElement.querySelector<HTMLButtonElement>('[data-day="' + target + '"]')?.focus();
  }
}
