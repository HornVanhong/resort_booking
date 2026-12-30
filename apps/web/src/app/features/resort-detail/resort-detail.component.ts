import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { IconComponent } from '../../shared/ui/icon.component';
import { LocaleService } from '../../core/i18n/locale.service';
import { ResortDetail } from '../../core/models/marketplace.models';
import { MockMarketplaceService } from '../../core/services/mock-marketplace.service';
import { BookingDraftService } from '../../core/services/booking-draft.service';
import { addDays, dateError, defaults, today } from '../../core/services/search.service';

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const safeCount = (raw: string | null, min: number, max: number, fallback: number) => {
  if (!raw || !/^\d+$/.test(raw)) return fallback;
  const value = Number(raw);
  return Number.isSafeInteger(value) && value >= min && value <= max ? value : fallback;
};

@Component({
  selector: 'rb-resort-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent],
  templateUrl: './resort-detail.component.html',
  styleUrl: './resort-detail.component.css',
})
export class ResortDetailComponent {
  readonly locale = inject(LocaleService);
  readonly t = this.locale.t;
  readonly market = inject(MockMarketplaceService);
  private readonly bookingDraft = inject(BookingDraftService);
  readonly money = money;
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly slug = signal(this.route.snapshot.paramMap.get('slug') ?? '');
  readonly resort = computed(() => this.market.detailBySlug(this.slug()));
  readonly selectedRoom = signal<string | null>(null);
  readonly quantity = signal(safeCount(this.route.snapshot.queryParamMap.get('quantity') ?? this.route.snapshot.queryParamMap.get('rooms'), 1, 3, 1));
  readonly lightbox = signal(false);
  readonly galleryIndex = signal(0);
  private readonly initialDates = this.validInitialDates();
  readonly checkIn = signal(this.initialDates.checkIn);
  readonly checkOut = signal(this.initialDates.checkOut);
  readonly adults = signal(safeCount(this.route.snapshot.queryParamMap.get('adults'), 1, 8, 2));
  readonly children = signal(safeCount(this.route.snapshot.queryParamMap.get('children'), 0, 6, 0));
  private lightboxOpener: HTMLElement | null = null;
  readonly nights = computed(() => {
    const start = Date.parse(`${this.checkIn()}T00:00:00Z`);
    const end = Date.parse(`${this.checkOut()}T00:00:00Z`);
    return Number.isFinite(start) && Number.isFinite(end) && end > start ? Math.max(1, Math.round((end - start) / 86_400_000)) : 1;
  });
  readonly activeRoom = computed(() => this.resort()?.rooms.find((room) => room.id === this.selectedRoom()) ?? null);
  readonly roomFits = computed(() => !this.activeRoom() || this.activeRoom()!.maxGuests >= this.adults() + this.children());
  readonly totalCents = computed(() => Math.round((this.activeRoom()?.sampleNightlyUsd ?? 0) * 100) * this.nights() * this.quantity());
  readonly total = computed(() => money.format(this.totalCents() / 100));

  private validInitialDates() {
    const fallback = defaults();
    const checkIn = this.route.snapshot.queryParamMap.get('checkIn') ?? fallback.checkIn;
    const checkOut = this.route.snapshot.queryParamMap.get('checkOut') ?? addDays(checkIn, 3);
    return dateError(checkIn, checkOut, today()) ? fallback : { checkIn, checkOut };
  }

  selectRoom(roomId: string) {
    const room = this.resort()?.rooms.find((item) => item.id === roomId);
    if (!room || room.maxGuests < this.adults() + this.children()) return;
    this.selectedRoom.set(roomId);
  }

  setQuantity(next: number) {
    this.quantity.set(Math.max(1, Math.min(3, next)));
  }

  openGallery(index: number, opener: HTMLElement) {
    this.galleryIndex.set(index);
    this.lightboxOpener = opener;
    this.lightbox.set(true);
    setTimeout(() => document.querySelector<HTMLElement>('[data-gallery-dialog] button')?.focus(), 0);
  }

  closeGallery() {
    this.lightbox.set(false);
    setTimeout(() => this.lightboxOpener?.focus(), 0);
  }

  galleryKey(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.closeGallery();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.moveGallery(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.moveGallery(-1);
    } else if (event.key === 'Tab') {
      const buttons = Array.from(document.querySelectorAll<HTMLElement>('[data-gallery-dialog] button'));
      const first = buttons[0];
      const last = buttons.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }
  }

  moveGallery(delta: number) {
    const count = this.resort()?.gallery.length ?? 1;
    this.galleryIndex.set((this.galleryIndex() + delta + count) % count);
  }

  continueToBooking() {
    const resort = this.resort();
    const room = this.activeRoom();
    if (!resort || !room || !this.roomFits()) return;
    this.bookingDraft.begin({
      resortSlug: resort.slug,
      roomId: room.id,
      quantity: this.quantity(),
      checkIn: this.checkIn(),
      checkOut: this.checkOut(),
      adults: this.adults(),
      children: this.children(),
    });
    void this.router.navigate(['/', this.locale.locale(), 'bookings', 'new'], {
      queryParams: {
        resort: resort.slug,
        room: room.id,
        quantity: this.quantity(),
        checkIn: this.checkIn(),
        checkOut: this.checkOut(),
        adults: this.adults(),
        children: this.children(),
      },
    });
  }
}
