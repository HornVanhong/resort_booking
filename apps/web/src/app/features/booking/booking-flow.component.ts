import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { IconComponent } from '../../shared/ui/icon.component';
import { LocaleService } from '../../core/i18n/locale.service';
import { BookingDraftService } from '../../core/services/booking-draft.service';
import { MockMarketplaceService } from '../../core/services/mock-marketplace.service';
import { PortalDemoStateService } from '../../core/services/portal-demo-state.service';

@Component({
  selector: 'rb-booking-flow',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, IconComponent],
  templateUrl: './booking-flow.component.html',
  styleUrl: './booking-flow.component.css',
})
export class BookingFlowComponent {
  readonly locale = inject(LocaleService);
  readonly t = this.locale.t;
  readonly booking = inject(BookingDraftService);
  readonly market = inject(MockMarketplaceService);
  readonly portalState = inject(PortalDemoStateService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  readonly step = signal<'details' | 'review'>('details');
  readonly submitted = signal(false);
  readonly form = new FormGroup({
    guestName: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2), Validators.maxLength(100)] }),
    guestEmail: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email, Validators.maxLength(160)] }),
    guestPhone: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/^(?:\+?855|0)(?:[\s-]?\d){8,9}$/)] }),
    specialRequests: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(500)] }),
  });
  readonly acknowledged = signal(false);

  constructor() {
    const draft = this.booking.draft();
    if (draft) this.form.patchValue({ guestName: draft.guestName, guestEmail: draft.guestEmail, guestPhone: draft.guestPhone, specialRequests: draft.specialRequests });
  }

  get resort() { const slug = this.booking.draft()?.resortSlug; return slug ? this.market.detailBySlug(slug) : undefined; }
  get room() { const draft = this.booking.draft(); return draft ? this.resort?.rooms.find((item) => item.id === draft.roomId) : undefined; }
  get nights() { return this.booking.draft()?.checkIn && this.booking.draft()?.checkOut ? Math.max(1, Math.round((Date.parse(`${this.booking.draft()!.checkOut}T00:00:00Z`) - Date.parse(`${this.booking.draft()!.checkIn}T00:00:00Z`)) / 86_400_000)) : 1; }
  get total() { const room = this.room; const draft = this.booking.draft(); return room && draft ? this.booking.draft() && (Math.round(room.sampleNightlyUsd * 100) * this.nights * draft.quantity) / 100 : 0; }

  fieldInvalid(name: keyof typeof this.form.controls) { const control = this.form.controls[name]; return control.invalid && (control.touched || this.submitted()); }

  submitDetails() {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      setTimeout(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), 0);
      return;
    }
    this.booking.update(this.form.getRawValue());
    this.step.set('review');
  }

  editDetails() { this.step.set('details'); }

  confirmPreview() {
    const resort = this.resort;
    const room = this.room;
    if (!resort || !room || !this.acknowledged()) return;
    const draft = this.booking.draft();
    if (!draft || !this.portalState.canReserve(room.id, draft.checkIn, draft.checkOut, draft.quantity)) {
      this.portalState.showNotice(this.t('sampleRoomUnavailable'));
      return;
    }
    this.booking.update({ acknowledgedPrototype: true });
    const snapshot = this.booking.confirm(resort.name, resort.address, room.name, room.imageUrl, room.sampleNightlyUsd);
    if (snapshot) {
      if (this.portalState.addBookingPreview(snapshot)) {
        this.booking.saveSession(snapshot);
        void this.router.navigate(['/', this.locale.locale(), 'bookings', 'preview', snapshot.reference]);
      } else this.portalState.showNotice(this.t('sampleRoomUnavailable'));
    }
  }

  returnToDetails() { this.step.set('details'); }

  get recovery() { return !this.booking.draft() || !this.resort || !this.room; }
}
