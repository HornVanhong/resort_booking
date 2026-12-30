import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { IconComponent } from '../../shared/ui/icon.component';
import { LocaleService } from '../../core/i18n/locale.service';
import { BookingDraftService } from '../../core/services/booking-draft.service';
import { PortalDemoStateService } from '../../core/services/portal-demo-state.service';

@Component({
  selector: 'rb-booking-confirmation',
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent],
  templateUrl: './booking-confirmation.component.html',
  styleUrl: './booking-confirmation.component.css',
})
export class BookingConfirmationComponent {
  readonly locale = inject(LocaleService);
  readonly t = this.locale.t;
  private readonly booking = inject(BookingDraftService);
  private readonly portalState = inject(PortalDemoStateService);
  private readonly route = inject(ActivatedRoute);
  readonly reference = this.route.snapshot.paramMap.get('reference') ?? '';
  readonly snapshot = computed(() => {
    const item = this.booking.lastSnapshot();
    return item?.reference === this.reference ? item : this.portalState.bookingSnapshot(this.reference);
  });
  readonly cancelDialog = signal(false);
  readonly copied = signal(false);
  private opener: HTMLElement | null = null;

  async copyReference() {
    const reference = this.snapshot()?.reference;
    if (!reference) return;
    try { await navigator.clipboard.writeText(reference); } catch { /* Clipboard can be unavailable in local preview contexts. */ }
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2400);
  }

  printSummary() { window.print(); }
  openCancel(opener: HTMLElement) { this.opener = opener; this.cancelDialog.set(true); setTimeout(() => document.querySelector<HTMLElement>('[data-cancel-dialog] button')?.focus(), 0); }
  closeCancel() { this.cancelDialog.set(false); setTimeout(() => this.opener?.focus(), 0); }
  confirmCancel() { this.booking.cancelPreview(); this.portalState.cancelBooking(this.reference); this.closeCancel(); }
  dialogKey(event: KeyboardEvent) {
    if (event.key === 'Escape') { event.preventDefault(); this.closeCancel(); return; }
    if (event.key !== 'Tab') return;
    const controls = Array.from(document.querySelectorAll<HTMLElement>('[data-cancel-dialog] button'));
    const first = controls[0], last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
  }
}
