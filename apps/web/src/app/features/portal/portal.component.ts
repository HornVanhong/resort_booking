import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CopyKey } from '../../core/i18n/translations.en';
import { LocaleService } from '../../core/i18n/locale.service';
import { MockMarketplaceService } from '../../core/services/mock-marketplace.service';
import { PortalDemoStateService } from '../../core/services/portal-demo-state.service';
import { ResortCardComponent } from '../../shared/ui/resort-card/rb-resort-card.component';
import { IconComponent } from '../../shared/ui/icon.component';

type Role = 'customer' | 'owner' | 'admin';
type NavItem = { screen: string; route: string; label: CopyKey; icon: 'all' | 'island' | 'calendar' | 'heart' | 'menu' | 'info' | 'dollar' | 'search' | 'check' };
const roleNames: Record<Role, CopyKey> = { customer: 'customerPortal', owner: 'ownerPortal', admin: 'adminPortal' };
const pageNames: Record<string, CopyKey> = {
  dashboard: 'dashboard', login: 'login', register: 'register', forgot: 'forgotPassword', reset: 'resetPassword', bookings: 'bookings', 'booking-detail': 'bookingDetail', 'admin-booking-detail': 'bookingDetail', favorites: 'favorites', profile: 'profile', settings: 'settings', resorts: 'resorts', 'resort-edit': 'editSampleResort', rooms: 'rooms', availability: 'availabilityCalendar', pricing: 'pricingManagement', 'owner-bookings': 'bookingManagement', analytics: 'analytics', 'review-queue': 'reviewQueue', users: 'userManagement', 'admin-bookings': 'bookingManagement', reports: 'reports', categories: 'categories', activity: 'activityLog',
};

@Component({
  selector: 'rb-portal',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ResortCardComponent, IconComponent],
  templateUrl: './portal.component.html',
  styleUrl: './portal.component.css',
})
export class PortalComponent {
  readonly locale = inject(LocaleService);
  readonly t = this.locale.t;
  readonly market = inject(MockMarketplaceService);
  readonly state = inject(PortalDemoStateService);
  private readonly route = inject(ActivatedRoute);
  readonly role = signal((this.route.snapshot.data['portalRole'] ?? 'customer') as Role);
  readonly screen = signal(String(this.route.snapshot.data['portalScreen'] ?? 'dashboard'));
  readonly bookingReference = this.route.snapshot.paramMap.get('reference') ?? '';
  readonly selectedBooking = computed(() => this.state.bookings().find((booking) => booking.id === this.bookingReference));
  readonly title = computed(() => this.t(pageNames[this.screen()] ?? 'dashboard'));
  readonly roleTitle = computed(() => this.t(roleNames[this.role()]));
  readonly dashboardMetricLabel = computed<CopyKey>(() => this.role() === 'customer' ? 'upcomingStays' : this.role() === 'owner' ? 'bookingManagement' : 'reviewQueue');
  readonly dashboardCount = computed(() => this.role() === 'customer' ? this.state.bookings().filter((booking) => booking.status === 'upcoming').length : this.role() === 'owner' ? this.state.ownerBookings().length : Object.keys(this.state.reviewDecisions()).length);
  readonly favorites = computed(() => this.market.listingResorts.filter((resort) => this.market.saved().has(resort.id)));
  readonly notice = this.state.notice;
  readonly calendarDays = Array.from({ length: 14 }, (_, index) => index + 1);
  readonly blockedDays = this.state.closedSampleDays;
  readonly ownerFormError = signal(false);
  readonly selectedUser = signal<string | null>(null);
  readonly recordQuery = signal('');
  readonly bookingStatus = signal<'all' | 'upcoming' | 'completed'>('all');
  readonly reportRange = signal<'30' | '90' | '365'>('30');
  readonly visibleBookings = computed(() => {
    const query = this.recordQuery().trim().toLocaleLowerCase();
    return this.state.bookings().filter((booking) => {
      const statusMatches = this.bookingStatus() === 'all' || booking.status === this.bookingStatus();
      const searchMatches = !query || `${booking.id} ${booking.resortSlug} ${this.resortName(booking.resortSlug)}`.toLocaleLowerCase().includes(query);
      return statusMatches && searchMatches;
    });
  });
  readonly visibleOwnerBookings = computed(() => {
    const query = this.recordQuery().trim().toLocaleLowerCase();
    return this.state.ownerBookings().filter((booking) => !query || `${booking.id} ${this.resortName(booking.resortSlug)} ${booking.status}`.toLocaleLowerCase().includes(query));
  });
  readonly visibleUsers = computed(() => {
    const query = this.recordQuery().trim().toLocaleLowerCase();
    return this.sampleUsers.filter((user) => !query || `${user.name} ${user.email} ${this.t(user.role)}`.toLocaleLowerCase().includes(query));
  });
  readonly visibleResorts = computed(() => {
    const query = this.recordQuery().trim().toLocaleLowerCase();
    const resorts = this.market.listingResorts.slice(0, this.role() === 'owner' ? 3 : 8);
    return resorts.filter((resort) => !query || `${resort.name[this.locale.locale()]} ${resort.destinationName[this.locale.locale()]}`.toLocaleLowerCase().includes(query));
  });
  readonly ownerPreviewMatches = computed(() => {
    const query = this.recordQuery().trim().toLocaleLowerCase();
    return !query || this.state.ownerPreview()['resortName'].toLocaleLowerCase().includes(query);
  });
  readonly sampleUsers = [
    { id: 'guest-1', name: 'Sample guest', email: 'guest@example.test', role: 'customerPortal' as const },
    { id: 'owner-1', name: 'Sample owner', email: 'owner@example.test', role: 'ownerPortal' as const },
  ];
  readonly sampleActivity: Array<{ date: string; label: CopyKey }> = [
    { date: '2026-12-28', label: 'sampleResortReviewed' },
    { date: '2026-12-27', label: 'sampleCategoryChanged' },
    { date: '2026-12-26', label: 'sampleGuestUpdated' },
  ];
  readonly visibleActivity = computed(() => {
    const query = this.recordQuery().trim().toLocaleLowerCase();
    return this.sampleActivity.filter((item) => !query || `${item.date} ${this.t(item.label)}`.toLocaleLowerCase().includes(query));
  });
  readonly categoryName = signal('');

  readonly customerNav: NavItem[] = [
    { screen: 'dashboard', route: '/account', label: 'dashboard', icon: 'all' },
    { screen: 'bookings', route: '/account/bookings', label: 'bookings', icon: 'calendar' },
    { screen: 'favorites', route: '/account/favorites', label: 'favorites', icon: 'heart' },
    { screen: 'profile', route: '/account/profile', label: 'profile', icon: 'info' },
    { screen: 'settings', route: '/account/settings', label: 'settings', icon: 'menu' },
  ];
  readonly ownerNav: NavItem[] = [
    { screen: 'dashboard', route: '/owner', label: 'dashboard', icon: 'all' },
    { screen: 'resorts', route: '/owner/resorts', label: 'resorts', icon: 'island' },
    { screen: 'rooms', route: '/owner/rooms', label: 'rooms', icon: 'menu' },
    { screen: 'availability', route: '/owner/availability', label: 'availabilityCalendar', icon: 'calendar' },
    { screen: 'pricing', route: '/owner/pricing', label: 'pricingManagement', icon: 'dollar' },
    { screen: 'owner-bookings', route: '/owner/bookings', label: 'bookingManagement', icon: 'check' },
    { screen: 'analytics', route: '/owner/analytics', label: 'analytics', icon: 'search' },
    { screen: 'settings', route: '/owner/settings', label: 'settings', icon: 'info' },
  ];
  readonly adminNav: NavItem[] = [
    { screen: 'dashboard', route: '/admin', label: 'dashboard', icon: 'all' },
    { screen: 'review-queue', route: '/admin/resorts/review', label: 'reviewQueue', icon: 'check' },
    { screen: 'resorts', route: '/admin/resorts', label: 'resorts', icon: 'island' },
    { screen: 'users', route: '/admin/users', label: 'userManagement', icon: 'menu' },
    { screen: 'admin-bookings', route: '/admin/bookings', label: 'bookingManagement', icon: 'calendar' },
    { screen: 'reports', route: '/admin/reports', label: 'reports', icon: 'search' },
    { screen: 'categories', route: '/admin/categories', label: 'categories', icon: 'info' },
    { screen: 'activity', route: '/admin/activity', label: 'activityLog', icon: 'menu' },
    { screen: 'settings', route: '/admin/settings', label: 'settings', icon: 'dollar' },
  ];
  readonly nav = computed(() => this.role() === 'customer' ? this.customerNav : this.role() === 'owner' ? this.ownerNav : this.adminNav);

  constructor() {
    const slug = this.route.snapshot.paramMap.get('slug');
    const resort = slug ? this.market.detailBySlug(slug) : undefined;
    if (resort && this.role() === 'owner') this.state.ownerDraft.set({ resortName: resort.name.en, roomName: 'Garden room', nightlyUsd: String(resort.nightlyPriceUsd), maxGuests: '2' });
  }

  localized(path: string) { return ['/', this.locale.locale(), ...path.split('/').filter(Boolean)]; }
  resortName(slug: string) { return this.market.detailBySlug(slug)?.name[this.locale.locale()] ?? slug; }
  resortImage(slug: string) { return this.market.detailBySlug(slug)?.imageUrl ?? ''; }
  openDemo() { this.state.showNotice(this.t('demoSessionStarted')); }
  showPreview() { this.state.showNotice(this.t('changesArePreviewOnly')); }
  saveProfile() { this.state.profileSavedPreview.set(true); this.state.showNotice(this.t('changesArePreviewOnly')); }
  resetProfile() { this.state.resetProfile(); this.state.showNotice(this.t('sampleValuesRestored')); }
  clearFavorites() { this.market.saved.set(new Set<string>()); }
  saveOwnerPreview() {
    const draft = this.state.ownerDraft();
    const rate = Number(draft['nightlyUsd']);
    if (!draft['resortName']?.trim() || !draft['roomName']?.trim() || !Number.isFinite(rate) || rate < 1) { this.ownerFormError.set(true); return; }
    this.ownerFormError.set(false);
    this.state.ownerPreview.set({ resortName: draft['resortName'].trim(), roomName: draft['roomName'].trim(), nightlyUsd: String(Math.round(rate)), maxGuests: String(Math.max(1, Math.min(8, Number(draft['maxGuests']) || 2))) });
    this.showPreview();
  }
  updateOwnerDraft(key: 'resortName' | 'roomName' | 'nightlyUsd' | 'maxGuests', value: string) { this.state.ownerDraft.update((current) => ({ ...current, [key]: value })); }
  resetOwnerPreview() { this.state.ownerDraft.set({ resortName: 'New sample resort', roomName: 'Garden room', nightlyUsd: '120', maxGuests: '2' }); this.state.ownerPreview.set({ resortName: 'Sample owner resort', roomName: 'Garden Terrace Room', nightlyUsd: '285', maxGuests: '2' }); this.state.closedSampleDays.set(new Set([4, 9])); this.state.ownerSampleNotifications.set(true); this.ownerFormError.set(false); this.state.showNotice(this.t('sampleValuesRestored')); }
  toggleDay(day: number) { this.state.closedSampleDays.update((current) => { const next = new Set(current); if (next.has(day)) next.delete(day); else next.add(day); return next; }); this.showPreview(); }
  selectUser(id: string) { this.selectedUser.set(this.selectedUser() === id ? null : id); }
  addCategory() { const next = this.categoryName().trim(); if (next && !this.state.categories().includes(next)) this.state.categories.update((items) => [...items, next]); this.categoryName.set(''); this.showPreview(); }
  resetAdminPreview() { this.state.resetReview(); this.showPreview(); }
  resetPortalSettings() {
    if (this.role() === 'owner') this.state.ownerSampleNotifications.set(true);
    else this.state.adminSampleBanner.set(false);
    this.state.showNotice(this.t('sampleValuesRestored'));
  }
  categoryLabel(category: string): string {
    const keys: Record<string, CopyKey> = { Island: 'sampleIslandCategory', Riverside: 'sampleRiverCategory', Jungle: 'sampleJungleCategory', Heritage: 'sampleHeritageCategory', Wellness: 'sampleWellnessCategory' };
    return keys[category] ? this.t(keys[category]) : category;
  }
}
