import { ChangeDetectorRef, Component, ElementRef, computed, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { LocaleService } from '../../../core/i18n/locale.service';
import { MockMarketplaceService } from '../../../core/services/mock-marketplace.service';
import { SearchService, dateError } from '../../../core/services/search.service';
import { IconComponent } from '../icon.component';
import { ButtonComponent } from '../button/rb-button.component';
import { CalendarComponent } from './rb-calendar.component';

type Panel = 'checkIn' | 'checkOut' | 'guests';

@Component({
  selector: 'rb-search-bar',
  imports: [ReactiveFormsModule, IconComponent, ButtonComponent, CalendarComponent],
  templateUrl: './rb-search-bar.component.html',
  styleUrl: './rb-search-bar.component.css',
  host: {
    '(document:pointerdown)': 'outside($event)',
    '(document:focusin)': 'outside($event)',
    '(keydown.escape)': 'close()',
  },
})
export class SearchBarComponent {
  readonly i = inject(LocaleService);
  readonly t = this.i.t;
  readonly market = inject(MockMarketplaceService);
  private readonly router = inject(Router);
  private readonly view = inject(ChangeDetectorRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly state = inject(SearchService);
  readonly form = this.state.form;
  readonly controls = this.form.controls;
  readonly changes = toSignal(this.form.valueChanges);
  readonly panel = signal<Panel | null>(null);
  readonly dates = ['checkIn', 'checkOut'] as const;
  readonly counts = ['adults', 'children', 'rooms'] as const;
  readonly min = { adults: 1, children: 0, rooms: 1 };
  readonly error = computed(() => {
    this.changes();
    const { checkIn, checkOut } = this.form.getRawValue();
    return this.state.submitted() ? dateError(checkIn, checkOut) : null;
  });

  destinationName() {
    return (
      this.market.destinations.find((place) => place.slug === this.controls.destination.value)?.name[
        this.i.locale()
      ] ?? this.t('where')
    );
  }

  summary() {
    const { adults, children, rooms } = this.form.getRawValue();
    const count = adults + children;
    return (
      count +
      ' ' +
      this.t(count === 1 ? 'guest' : 'people') +
      ' · ' +
      rooms +
      ' ' +
      this.t(rooms === 1 ? 'room' : 'roomPlural')
    );
  }

  toggle(name: Panel) {
    if (this.panel() === name) return this.close();
    this.panel.set(name);
    this.view.detectChanges();
    const box = this.host.nativeElement.querySelector<HTMLElement>('.popup');
    box?.querySelector<HTMLElement>('button[tabindex="0"],.step:enabled')?.focus({ preventScroll: true });
    box?.scrollIntoView({ block: 'nearest' });
  }

  close() {
    const name = this.panel();
    this.panel.set(null);
    this.view.detectChanges();
    if (name) this.host.nativeElement.querySelector<HTMLElement>('#' + name)?.focus({ preventScroll: true });
  }

  outside(event: Event) {
    const target = event.target;
    if (
      this.panel() &&
      target instanceof Element &&
      !target.closest('rb-search-bar .popup,rb-search-bar [aria-expanded]')
    )
      this.panel.set(null);
  }

  pick(value: string) {
    const key = this.panel();
    if (key === 'checkIn' || key === 'checkOut') this.controls[key].setValue(value);
    this.close();
  }

  submit() {
    this.panel.set(null);
    this.state.submitted.set(true);
    this.form.updateValueAndValidity();
    const { destination, checkIn, checkOut, adults, children, rooms } = this.form.getRawValue();
    if (this.error()) {
      const id = this.error() === 'arrivalError' ? 'checkIn' : 'checkOut';
      this.host.nativeElement.querySelector<HTMLElement>('#' + id)?.focus();
      return;
    }
    this.router.navigate(['/', this.i.locale(), 'resorts'], {
      queryParams: { destination: destination || null, checkIn, checkOut, guests: adults + children, rooms },
    });
  }
}
