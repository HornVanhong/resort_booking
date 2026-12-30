import { Injectable, signal } from '@angular/core';
import { SimulatedBookingSnapshot } from '../models/marketplace.models';

export interface DemoBooking {
  id: string;
  resortSlug: string;
  checkIn: string;
  checkOut: string;
  status: 'upcoming' | 'completed' | 'preview';
  totalUsd: number;
}

export interface OwnerBookingPreview {
  id: string;
  resortSlug: string;
  date: string;
  status: 'pending' | 'confirmed';
}

@Injectable({ providedIn: 'root' })
export class PortalDemoStateService {
  readonly bookings = signal<DemoBooking[]>([
    { id: 'SAMPLE-RBC-2026-0021', resortSlug: 'song-saa', checkIn: '2027-02-12', checkOut: '2027-02-15', status: 'upcoming', totalUsd: 855 },
    { id: 'SAMPLE-RBC-2026-0014', resortSlug: 'praek', checkIn: '2026-11-03', checkOut: '2026-11-05', status: 'completed', totalUsd: 290 },
  ]);
  readonly customerName = signal('Sample guest');
  readonly customerEmail = signal('guest@example.test');
  readonly profileSavedPreview = signal(false);
  readonly ownerPreview = signal<Record<string, string>>({ resortName: 'Sample owner resort', roomName: 'Garden Terrace Room', nightlyUsd: '285', maxGuests: '2' });
  readonly ownerDraft = signal<Record<string, string>>({ resortName: 'New sample resort', roomName: 'Garden room', nightlyUsd: '120', maxGuests: '2' });
  readonly ownerSampleNotifications = signal(true);
  readonly adminSampleBanner = signal(false);
  readonly closedSampleDays = signal(new Set([4, 9]));
  readonly ownerBookings = signal<OwnerBookingPreview[]>([
    { id: 'SAMPLE-OWN-014', resortSlug: 'song-saa', date: '2027-02-12', status: 'pending' },
    { id: 'SAMPLE-OWN-009', resortSlug: 'praek', date: '2027-02-08', status: 'confirmed' },
  ]);
  readonly reviewDecisions = signal<Record<string, 'Pending sample' | 'Approved preview' | 'Rejected preview'>>({
    'lazy-beach': 'Pending sample',
    'kep-saltworks': 'Pending sample',
  });
  readonly categories = signal(['Island', 'Riverside', 'Jungle', 'Heritage', 'Wellness']);
  readonly notice = signal('');

  addBookingPreview(snapshot: SimulatedBookingSnapshot) {
    this.bookings.update((items) => items.some((booking) => booking.id === snapshot.reference) ? items : [{
      id: snapshot.reference,
      resortSlug: snapshot.resortSlug,
      checkIn: snapshot.checkIn,
      checkOut: snapshot.checkOut,
      status: 'preview',
      totalUsd: snapshot.totalUsd,
    }, ...items]);
  }

  showNotice(message: string) {
    this.notice.set(message);
    setTimeout(() => this.notice.set(''), 2600);
  }

  resetProfile() {
    this.customerName.set('Sample guest');
    this.customerEmail.set('guest@example.test');
    this.profileSavedPreview.set(false);
  }

  decideResort(slug: string, decision: 'Approved preview' | 'Rejected preview') {
    this.reviewDecisions.update((current) => ({ ...current, [slug]: decision }));
  }

  resetReview() {
    this.reviewDecisions.set({ 'lazy-beach': 'Pending sample', 'kep-saltworks': 'Pending sample' });
  }

  resetCategories() {
    this.categories.set(['Island', 'Riverside', 'Jungle', 'Heritage', 'Wellness']);
  }
}
