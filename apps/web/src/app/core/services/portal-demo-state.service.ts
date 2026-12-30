import { Injectable, effect, signal } from '@angular/core';
import { SimulatedBookingSnapshot } from '../models/marketplace.models';
import { PersistedDemoBooking, StoredDemoActivity, StoredDemoNotice, StoredDemoUser, defaultSampleBlockedDates, readDemoState, updateDemoState } from './demo-storage';

export interface DemoBooking {
  id: string;
  resortSlug: string;
  checkIn: string;
  checkOut: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  totalUsd: number;
  guestName?: string;
  guestEmail?: string;
  roomName?: SimulatedBookingSnapshot['roomName'];
  quantity?: number;
  workflowStatus?: 'CONFIRMED' | 'CANCELLED';
}

export interface OwnerBookingPreview { id: string; resortSlug: string; date: string; status: 'confirmed' | 'cancelled'; }
export type DemoActivity = StoredDemoActivity;
export type DemoUser = StoredDemoUser;

@Injectable({ providedIn: 'root' })
export class PortalDemoStateService {
  readonly saved = readDemoState();
  readonly bookings = signal<DemoBooking[]>(this.saved.bookings.length
    ? this.saved.bookings.map((booking) => ({
        id: booking.reference, resortSlug: booking.resortSlug, checkIn: booking.checkIn,
        checkOut: booking.checkOut, status: booking.status, totalUsd: booking.totalUsd,
        guestName: booking.guestName, guestEmail: booking.customerEmail,
        roomName: booking.roomName, quantity: booking.quantity,
        workflowStatus: booking.workflowStatus,
      }))
    : [
        { id: 'SAMPLE-RBC-2026-0021', resortSlug: 'song-saa', checkIn: '2027-02-12', checkOut: '2027-02-15', status: 'upcoming', totalUsd: 855 },
        { id: 'SAMPLE-RBC-2026-0014', resortSlug: 'praek', checkIn: '2026-11-03', checkOut: '2026-11-05', status: 'completed', totalUsd: 290 },
      ]);
  readonly customerName = signal(this.saved.profile.name);
  readonly customerEmail = signal(this.saved.profile.email);
  readonly ownerName = signal(this.saved.ownerProfile.name);
  readonly ownerEmail = signal(this.saved.ownerProfile.email);
  readonly profileSavedPreview = signal(false);
  readonly ownerPreview = signal({ ...this.saved.ownerPreview });
  readonly ownerDraft = signal({ ...this.saved.ownerDraft });
  readonly ownerSampleNotifications = signal(this.saved.ownerNotifications);
  readonly adminSampleBanner = signal(this.saved.adminBanner);
  readonly closedSampleDays = signal(new Set(this.saved.blockedDates));
  readonly ownerBookings = signal<OwnerBookingPreview[]>([
    { id: 'SAMPLE-OWN-014', resortSlug: 'song-saa', date: '2027-02-12', status: 'confirmed' },
    { id: 'SAMPLE-OWN-009', resortSlug: 'praek', date: '2027-02-08', status: 'confirmed' },
    ...this.saved.bookings.map((booking) => ({ id: booking.reference, resortSlug: booking.resortSlug, date: booking.checkIn, status: booking.workflowStatus === 'CANCELLED' || booking.status === 'cancelled' ? 'cancelled' as const : 'confirmed' as const })),
  ]);
  readonly reviewDecisions = signal({ ...this.saved.reviewDecisions });
  readonly categories = signal([...this.saved.categories]);
  readonly ownerRoomDraft = signal<Record<string, string>>(this.saved.ownerRoomDraft);
  readonly session = signal(this.saved.session);
  readonly notice = signal('');
  readonly savedBookings = signal<PersistedDemoBooking[]>(this.saved.bookings);
  readonly inventoryReservations = signal(this.saved.inventoryReservations);
  readonly roomInventory = signal<Record<string, number>>(this.saved.roomInventory);
  readonly activity = signal<DemoActivity[]>(this.saved.activity);
  readonly users = signal<DemoUser[]>(this.saved.users);
  readonly ownerResortNotes = signal<Record<string, string>>(this.saved.ownerResortNotes);
  readonly notices = signal<StoredDemoNotice[]>(this.saved.notices);

  constructor() {
    effect(() => {
      updateDemoState({
        session: this.session(),
        profile: { name: this.customerName(), email: this.customerEmail() },
        ownerProfile: { name: this.ownerName(), email: this.ownerEmail() },
        bookings: this.savedBookings(),
        inventoryReservations: this.inventoryReservations(),
        roomInventory: this.roomInventory(),
        activity: this.activity(), users: this.users(), ownerResortNotes: this.ownerResortNotes(), notices: this.notices(),
        ownerDraft: this.ownerDraft(), ownerPreview: this.ownerPreview(), ownerRoomDraft: this.ownerRoomDraft(),
        ownerNotifications: this.ownerSampleNotifications(), adminBanner: this.adminSampleBanner(),
        blockedDates: [...this.closedSampleDays()],
        blockedDays: [...new Set([...this.closedSampleDays()].map((date) => Number(date.slice(-2))))],
        reviewDecisions: this.reviewDecisions(), categories: this.categories(),
      });
    });
    this.users().forEach((user) => this.ensureUser(user));
  }

  canReserve(roomId: string, checkIn: string, checkOut: string, quantity: number): boolean {
    if (this.stayContainsBlockedDay(checkIn, checkOut)) return false;
    const overlapping = this.inventoryReservations().filter((reservation) => reservation.status === 'active' && reservation.roomId === roomId && reservation.checkIn < checkOut && reservation.checkOut > checkIn);
    const capacity = this.roomInventory()[roomId] ?? 3;
    return overlapping.reduce((sum, reservation) => sum + reservation.quantity, 0) + quantity <= capacity;
  }

  availableQuantity(roomId: string, checkIn: string, checkOut: string): number {
    if (this.stayContainsBlockedDay(checkIn, checkOut)) return 0;
    const capacity = this.roomInventory()[roomId] ?? 3;
    const used = this.inventoryReservations().filter((reservation) => reservation.status === 'active' && reservation.roomId === roomId && reservation.checkIn < checkOut && reservation.checkOut > checkIn).reduce((sum, reservation) => sum + reservation.quantity, 0);
    return Math.max(0, capacity - used);
  }

  private stayContainsBlockedDay(checkIn: string, checkOut: string): boolean {
    const blocked = this.closedSampleDays();
    for (let time = Date.parse(`${checkIn}T00:00:00Z`); time < Date.parse(`${checkOut}T00:00:00Z`); time += 86_400_000) {
      if (blocked.has(new Date(time).toISOString().slice(0, 10))) return true;
    }
    return false;
  }

  resetSampleAvailability(): void {
    this.closedSampleDays.set(new Set(defaultSampleBlockedDates()));
  }

  setRoomInventory(roomId: string, quantity: number) {
    this.roomInventory.update((items) => ({ ...items, [roomId]: Math.max(0, Math.min(20, Math.floor(quantity))) }));
    this.recordActivity('owner', 'room inventory updated', roomId);
  }

  addBookingPreview(snapshot: SimulatedBookingSnapshot): boolean {
    if (this.savedBookings().some((booking) => booking.reference === snapshot.reference)) return true;
    if (!this.canReserve(snapshot.roomId, snapshot.checkIn, snapshot.checkOut, snapshot.quantity)) return false;
    const saved: PersistedDemoBooking = { ...snapshot, customerEmail: snapshot.guestEmail, status: 'upcoming', workflowStatus: 'CONFIRMED' };
    this.savedBookings.update((items) => [saved, ...items]);
    this.inventoryReservations.update((items) => [...items, { bookingReference: snapshot.reference, roomId: snapshot.roomId, quantity: snapshot.quantity, checkIn: snapshot.checkIn, checkOut: snapshot.checkOut, status: 'active' }]);
    this.bookings.update((items) => [{ id: snapshot.reference, resortSlug: snapshot.resortSlug, checkIn: snapshot.checkIn, checkOut: snapshot.checkOut, status: 'upcoming', totalUsd: snapshot.totalUsd, guestName: snapshot.guestName, guestEmail: snapshot.guestEmail, roomName: snapshot.roomName, quantity: snapshot.quantity, workflowStatus: 'CONFIRMED' }, ...items]);
    this.ensureUser({ id: `customer-${snapshot.guestEmail.toLowerCase()}`, name: snapshot.guestName, email: snapshot.guestEmail.toLowerCase(), role: 'customer', status: 'active' });
    this.ownerBookings.update((items) => [{ id: snapshot.reference, resortSlug: snapshot.resortSlug, date: snapshot.checkIn, status: 'confirmed' }, ...items]);
    this.recordActivity('customer', 'booking created', snapshot.reference);
    return true;
  }

  loginDemo(email: string, password: string): 'customer' | 'owner' | 'admin' | null {
    if (password !== 'Demo123!') return null;
    const accounts = new Map<string, 'customer' | 'owner' | 'admin'>([
      ['customer@resortescape.demo', 'customer'],
      ['owner@resortescape.demo', 'owner'],
      ['admin@resortescape.demo', 'admin'],
    ]);
    const role = accounts.get(email.trim().toLowerCase()) ?? null;
    if (role) {
      const normalizedEmail = email.trim().toLowerCase();
      const existing = this.users().find((user) => user.email === normalizedEmail);
      if (existing?.status === 'suspended') return null;
      this.ensureUser({ id: `demo-${role}`, name: role === 'customer' ? this.customerName() : role === 'owner' ? 'Sample owner' : 'Demo administrator', email: normalizedEmail, role, status: 'active' });
      this.session.set({ email: normalizedEmail, role });
      updateDemoState({ session: this.session() });
    }
    return role;
  }

  registerDemo(name: string, email: string): boolean {
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return false;
    this.customerName.set(name.trim());
    this.customerEmail.set(email.trim().toLowerCase());
    this.ensureUser({ id: `customer-${email.trim().toLowerCase()}`, name: name.trim(), email: email.trim().toLowerCase(), role: 'customer', status: 'active' });
    this.session.set({ email: email.trim().toLowerCase(), role: 'customer' });
    updateDemoState({ session: this.session(), profile: { name: this.customerName(), email: this.customerEmail() } });
    return true;
  }

  logoutDemo() { this.session.set(null); updateDemoState({ session: null }); }

  ensureUser(user: DemoUser) {
    if (!this.users().some((item) => item.id === user.id)) this.users.update((items) => [...items, user]);
  }

  recordActivity(actor: DemoActivity['actor'], action: string, subject: string) {
    this.activity.update((items) => [{ id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, at: new Date().toISOString(), actor, action, subject }, ...items].slice(0, 100));
  }
  notifyOwner(email: string, message: string) {
    this.notices.update((items) => [{ id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, recipient: email, message, at: new Date().toISOString(), read: false }, ...items]);
  }
  markNoticeRead(id: string) { this.notices.update((items) => items.map((notice) => notice.id === id ? { ...notice, read: true } : notice)); }

  setUserStatus(id: string, status: DemoUser['status']) {
    this.users.update((items) => items.map((item) => item.id === id ? { ...item, status } : item));
    this.recordActivity('admin', `user ${status}`, id);
  }
  updateOwnerProfile(name: string) {
    const cleanName = name.trim();
    if (cleanName.length < 2) return false;
    this.ownerName.set(cleanName);
    const email = this.session()?.role === 'owner' ? this.session()?.email : this.ownerEmail();
    this.users.update((items) => items.map((item) => item.email === email ? { ...item, name: cleanName } : item));
    this.recordActivity('owner', 'owner profile updated', email ?? 'owner sample');
    return true;
  }

  dashboardStats(role: 'customer' | 'owner' | 'admin', ownedSlugs: string[], resorts: Array<{ status: string }>) {
    const bookings = this.bookings();
    const relevant = role === 'customer' ? bookings.filter((item) => item.guestEmail === this.customerEmail()) : role === 'owner' ? bookings.filter((item) => ownedSlugs.includes(item.resortSlug)) : bookings;
    return {
      bookings: relevant.length,
      upcoming: relevant.filter((item) => item.status === 'upcoming').length,
      cancelled: relevant.filter((item) => item.status === 'cancelled').length,
      totalUsd: relevant.filter((item) => item.status !== 'cancelled').reduce((sum, item) => sum + item.totalUsd, 0),
      customers: this.users().filter((item) => item.role === 'customer' && item.status === 'active').length,
      owners: this.users().filter((item) => item.role === 'owner' && item.status === 'active').length,
      resorts: resorts.filter((item) => item.status !== 'ARCHIVED').length,
      pending: resorts.filter((item) => item.status === 'PENDING_APPROVAL').length,
      published: resorts.filter((item) => item.status === 'APPROVED').length,
    };
  }

  bookingSnapshot(reference: string): SimulatedBookingSnapshot | null {
    return this.savedBookings().find((booking) => booking.reference === reference) ?? null;
  }

  cancelBooking(id: string): boolean {
    const booking = this.bookings().find((item) => item.id === id);
    if (!booking) {
      const ownerBooking = this.ownerBookings().find((item) => item.id === id);
      if (!ownerBooking || ownerBooking.status === 'cancelled') return false;
      this.ownerBookings.update((items) => items.map((item) => item.id === id ? { ...item, status: 'cancelled' } : item));
      return true;
    }
    if (booking.status !== 'upcoming') return false;
    this.savedBookings.update((items) => items.map((item) => item.reference === id ? { ...item, status: 'cancelled', workflowStatus: 'CANCELLED', previewStatus: 'CANCELLED_PREVIEW' } : item));
    this.bookings.update((items) => items.map((item) => item.id === id ? { ...item, status: 'cancelled', workflowStatus: 'CANCELLED' } : item));
    this.ownerBookings.update((items) => items.map((item) => item.id === id ? { ...item, status: 'cancelled' } : item));
    this.inventoryReservations.update((items) => items.map((item) => item.bookingReference === id ? { ...item, status: 'released' } : item));
    this.recordActivity('customer', 'booking cancelled', id);
    return true;
  }

  showNotice(message: string) { this.notice.set(message); setTimeout(() => this.notice.set(''), 2600); }
  resetProfile() { this.customerName.set('Sample guest'); this.customerEmail.set('guest@example.test'); this.profileSavedPreview.set(false); }
  decideResort(slug: string, decision: 'Approved preview' | 'Rejected preview') { this.reviewDecisions.update((current) => ({ ...current, [slug]: decision })); }
  setResortReviewNote(slug: string, note: string) { this.ownerResortNotes.update((items) => ({ ...items, [slug]: note })); }
  syncOwnerResort(resort: { slug: string; name: { en: string }; nightlyPriceUsd: number; status: string }, roomName: string, maxGuests: number) {
    this.ownerDraft.set({ resortName: resort.name.en, roomName, nightlyUsd: String(resort.nightlyPriceUsd), maxGuests: String(maxGuests) });
    this.ownerPreview.set({ resortName: resort.name.en, roomName, nightlyUsd: String(resort.nightlyPriceUsd), maxGuests: String(maxGuests) });
  }
  resetReview() { this.reviewDecisions.set({ 'lazy-beach': 'Pending sample', 'kep-saltworks': 'Pending sample' }); }
  resetCategories() { this.categories.set(['Island', 'Riverside', 'Jungle', 'Heritage', 'Wellness']); }
}
