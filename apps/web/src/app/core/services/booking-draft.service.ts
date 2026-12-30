import { Injectable, signal } from '@angular/core';
import { SimulatedBookingDraft, SimulatedBookingSnapshot } from '../models/marketplace.models';
import { readDemoState, updateDemoState } from './demo-storage';

export function calculateStayTotals(nightlyUsd: number, nights: number, quantity: number): number {
  const centsPerNight = Math.max(0, Math.round(nightlyUsd * 100));
  return (centsPerNight * Math.max(1, Math.floor(nights)) * Math.max(1, Math.min(3, Math.floor(quantity)))) / 100;
}

@Injectable({ providedIn: 'root' })
export class BookingDraftService {
  readonly draft = signal<SimulatedBookingDraft | null>(null);
  readonly lastSnapshot = signal<SimulatedBookingSnapshot | null>(null);
  private sequence = readDemoState().bookings.length;

  begin(draft: Omit<SimulatedBookingDraft, 'guestName' | 'guestEmail' | 'guestPhone' | 'specialRequests' | 'acknowledgedPrototype'>) {
    this.lastSnapshot.set(null);
    this.draft.set({ ...draft, guestName: '', guestEmail: '', guestPhone: '', specialRequests: '', acknowledgedPrototype: false });
  }

  update(patch: Partial<SimulatedBookingDraft>) {
    const current = this.draft();
    if (current) this.draft.set({ ...current, ...patch });
  }

  confirm(resortName: SimulatedBookingSnapshot['resortName'], resortAddress: SimulatedBookingSnapshot['resortAddress'], roomName: SimulatedBookingSnapshot['roomName'], imageUrl: string, nightlyUsd: number): SimulatedBookingSnapshot | null {
    const draft = this.draft();
    if (!draft || !draft.acknowledgedPrototype) return null;
    const nights = Math.max(1, Math.round((Date.parse(`${draft.checkOut}T00:00:00Z`) - Date.parse(`${draft.checkIn}T00:00:00Z`)) / 86_400_000));
    this.sequence += 1;
    const subtotalUsd = calculateStayTotals(nightlyUsd, nights, draft.quantity);
    const snapshot: SimulatedBookingSnapshot = {
      ...draft,
      reference: `SAMPLE-RBC-${new Date().getFullYear()}-${String(this.sequence).padStart(4, '0')}`,
      createdAtIso: new Date().toISOString(),
      resortName,
      resortAddress,
      roomName,
      imageUrl,
      nights,
      nightlyUsd,
      subtotalUsd,
      totalUsd: subtotalUsd,
      bookingStatus: 'SIMULATED',
      paymentStatus: 'UNPAID',
      previewStatus: 'ACTIVE',
    };
    this.lastSnapshot.set(snapshot);
    return snapshot;
  }

  cancelPreview() {
    const snapshot = this.lastSnapshot();
    if (snapshot) this.lastSnapshot.set({ ...snapshot, previewStatus: 'CANCELLED_PREVIEW' });
  }

  saveSession(snapshot: SimulatedBookingSnapshot) {
    updateDemoState({ bookings: [...readDemoState().bookings.filter((item) => item.reference !== snapshot.reference), { ...snapshot, customerEmail: snapshot.guestEmail, status: 'upcoming', workflowStatus: 'CONFIRMED' }] });
  }

  clear() {
    this.lastSnapshot.set(null);
    this.draft.set(null);
  }
}
