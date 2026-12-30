import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CopyKey } from '../../core/i18n/translations.en';
import { months as khmerMonths, shortDays as khmerShortDays, weekdays as khmerWeekdays } from '../../core/i18n/translations.km';
import { LocaleService } from '../../core/i18n/locale.service';
import { MockMarketplaceService } from '../../core/services/mock-marketplace.service';
import { PortalDemoStateService } from '../../core/services/portal-demo-state.service';
import { updateDemoState } from '../../core/services/demo-storage';
import { addDays, today } from '../../core/services/search.service';
import { ResortCardComponent } from '../../shared/ui/resort-card/rb-resort-card.component';
import { IconComponent } from '../../shared/ui/icon.component';
import { BrandComponent, LanguageComponent } from '../../shared/ui/brand.component';
import {
  SidebarComponent,
  SidebarContentComponent,
  SidebarFooterComponent,
  SidebarGroupComponent,
  SidebarGroupLabelComponent,
  SidebarMenuComponent,
  SidebarHeaderComponent,
  SidebarInsetComponent,
  SidebarProviderComponent,
  SidebarRailComponent,
  SidebarTriggerComponent,
} from '../../shared/ui/sidebar';

type Role = 'customer' | 'owner' | 'admin';
type NavIcon = 'layoutGrid' | 'island' | 'calendar' | 'heart' | 'settings' | 'user' | 'dollar' | 'barChart' | 'shieldCheck' | 'users' | 'tag' | 'activity' | 'bed' | 'home';
type NavItem = { screen: string; route: string; label: CopyKey; icon: NavIcon };
type NavGroup = { label: CopyKey; items: NavItem[] };
type CalendarCell = { date: string; day: number; currentMonth: boolean };
const roleNames: Record<Role, CopyKey> = { customer: 'customerPortal', owner: 'ownerPortal', admin: 'adminPortal' };
const pageNames: Record<string, CopyKey> = {
  dashboard: 'dashboard', login: 'login', register: 'register', forgot: 'forgotPassword', reset: 'resetPassword', bookings: 'bookings', 'booking-detail': 'bookingDetail', 'admin-booking-detail': 'bookingDetail', favorites: 'favorites', profile: 'profile', settings: 'settings', resorts: 'resorts', 'resort-edit': 'editSampleResort', rooms: 'rooms', availability: 'availabilityCalendar', pricing: 'pricingManagement', 'owner-bookings': 'bookingManagement', analytics: 'analytics', 'review-queue': 'reviewQueue', users: 'userManagement', 'admin-bookings': 'bookingManagement', reports: 'reports', categories: 'categories', activity: 'activityLog',
};

@Component({
  selector: 'rb-portal',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    ResortCardComponent,
    IconComponent,
    BrandComponent,
    LanguageComponent,
    SidebarProviderComponent,
    SidebarComponent,
    SidebarHeaderComponent,
    SidebarContentComponent,
    SidebarGroupComponent,
    SidebarGroupLabelComponent,
    SidebarMenuComponent,
    SidebarFooterComponent,
    SidebarRailComponent,
    SidebarInsetComponent,
    SidebarTriggerComponent,
  ],
  templateUrl: './portal.component.html',
  styleUrl: './portal.component.css',
})
export class PortalComponent {
  readonly locale = inject(LocaleService);
  readonly t = this.locale.t;
  readonly market = inject(MockMarketplaceService);
  readonly state = inject(PortalDemoStateService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly role = signal((this.route.snapshot.data['portalRole'] ?? 'customer') as Role);
  readonly screen = signal(String(this.route.snapshot.data['portalScreen'] ?? 'dashboard'));
  readonly bookingReference = signal(this.route.snapshot.paramMap.get('reference') ?? '');
  readonly selectedBooking = computed(() => this.state.bookings().find((booking) => booking.id === this.bookingReference()));
  readonly title = computed(() => this.t(pageNames[this.screen()] ?? 'dashboard'));
  readonly roleTitle = computed(() => this.t(roleNames[this.role()]));
  readonly dashboardMetricLabel = computed<CopyKey>(() => this.role() === 'customer' ? 'upcomingStays' : this.role() === 'owner' ? 'bookingManagement' : 'reviewQueue');
  readonly ownedSlugs = computed(() => {
    const email = this.state.session()?.email ?? 'owner@resortescape.demo';
    return this.market.allManagedResorts.filter((resort) => resort.ownerEmail === email || (!resort.ownerEmail && email === 'owner@resortescape.demo' && ['song-saa', 'praek'].includes(resort.slug))).map((resort) => resort.slug);
  });
  readonly dashboardStats = computed(() => this.state.dashboardStats(this.role(), this.ownedSlugs(), this.market.allManagedResorts));
  readonly dashboardCount = computed(() => this.role() === 'customer' ? this.dashboardStats().upcoming : this.role() === 'owner' ? this.dashboardStats().bookings : this.market.pendingResorts.length);
  readonly ownerResorts = computed(() => this.market.allManagedResorts.filter((resort) => this.ownedSlugs().includes(resort.slug)));
  readonly selectedOwnerSlug = signal('');
  readonly selectedOwnerResort = computed(() => this.ownerResorts().find((item) => item.slug === this.selectedOwnerSlug()) ?? this.ownerResorts()[0]);
  readonly selectedOwnerRooms = computed(() => { const resort = this.selectedOwnerResort(); return resort ? this.market.detailBySlug(resort.slug, true)?.rooms ?? [] : []; });
  readonly selectedOwnerRoomId = signal('');
  readonly selectedDraftRoomName = computed(() => {
    const draftName = this.state.ownerRoomDraft()['roomName'];
    const rooms = this.selectedOwnerRooms();
    const room = rooms.find((item) => item.id === this.selectedOwnerRoomId()) ?? rooms.find((item) => item.name.en === draftName);
    return room && draftName === room.name.en ? room.name[this.locale.locale()] : draftName;
  });
  readonly selectedDraftRoomRate = computed(() => Number(this.state.ownerRoomDraft()['nightlyUsd']) || 0);
  readonly selectedDraftRoomInventory = computed(() => Number(this.state.ownerRoomDraft()['inventory']) || 0);
  readonly selectedDraftRoomCapacity = computed(() => Number(this.state.ownerRoomDraft()['maxGuests']) || 0);
  readonly ownerPreviewRoomName = computed(() => {
    const sampleName = this.state.ownerPreview()['roomName'];
    return this.selectedOwnerRooms().find((room) => room.name.en === sampleName)?.name[this.locale.locale()] ?? sampleName;
  });
  readonly ownerResortCount = computed(() => this.ownerResorts().length);
  readonly activeBookingCount = computed(() => this.state.bookings().filter((booking) => booking.status !== 'cancelled').length);
  readonly favorites = computed(() => this.market.listingResorts.filter((resort) => this.market.saved().has(resort.id)));
  readonly notice = this.state.notice;
  readonly recipientNotices = computed(() => {
    const email = this.state.session()?.email;
    return email ? this.state.notices().filter((item) => item.recipient === email) : [];
  });
  readonly calendarMonth = signal(this.state.closedSampleDays().values().next().value?.slice(0, 7) ?? today().slice(0, 7));
  readonly calendarMonthLabel = computed(() => {
    const date = new Date(`${this.calendarMonth()}-01T00:00:00Z`);
    if (this.locale.locale() === 'km') return `${khmerMonths[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
    return new Intl.DateTimeFormat(this.locale.locale() === 'km' ? 'km-KH' : 'en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
  });
  readonly calendarWeekdays = computed(() => Array.from({ length: 7 }, (_, index) => {
    if (this.locale.locale() === 'km') return khmerShortDays[index];
    const date = new Date(Date.UTC(2023, 0, index + 1));
    return new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'UTC' }).format(date);
  }));
  readonly calendarCells = computed<CalendarCell[]>(() => {
    const [year, month] = this.calendarMonth().split('-').map(Number);
    const first = `${this.calendarMonth()}-01`;
    const leadingDays = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
    const start = addDays(first, -leadingDays);
    return Array.from({ length: 42 }, (_, index) => {
      const date = addDays(start, index);
      return { date, day: Number(date.slice(-2)), currentMonth: date.startsWith(this.calendarMonth()) };
    });
  });
  readonly blockedDates = this.state.closedSampleDays;
  readonly inventoryDraft = signal(3);
  readonly ownerFormError = signal(false);
  readonly selectedUser = signal<string | null>(null);
  readonly recordQuery = signal('');
  readonly resortStatusFilter = signal<'all' | 'APPROVED' | 'PENDING_APPROVAL' | 'REJECTED'>('all');
  readonly userRoleFilter = signal<'all' | Role>('all');
  readonly userStatusFilter = signal<'all' | 'active' | 'suspended'>('all');
  readonly ownerBookingFilter = signal<'all' | 'confirmed' | 'cancelled'>('all');
  readonly bookingStatus = signal<'all' | 'upcoming' | 'completed' | 'cancelled'>('all');
  readonly reportRange = signal<'30' | '90' | '365'>('30');
  readonly visibleBookings = computed(() => {
    const query = this.recordQuery().trim().toLocaleLowerCase();
    const accountEmail = this.state.session()?.email ?? this.state.customerEmail();
    return this.state.bookings().filter((booking) => {
      if (this.role() === 'customer' && booking.guestEmail && booking.guestEmail !== accountEmail) return false;
      if (this.role() === 'admin' && this.screen() !== 'admin-bookings' && this.screen() !== 'admin-booking-detail') return false;
      const statusMatches = this.bookingStatus() === 'all' || booking.status === this.bookingStatus();
      const searchMatches = !query || `${booking.id} ${booking.resortSlug} ${this.resortName(booking.resortSlug)}`.toLocaleLowerCase().includes(query);
      return statusMatches && searchMatches;
    });
  });
  readonly visibleOwnerBookings = computed(() => {
    const query = this.recordQuery().trim().toLocaleLowerCase();
    const owned = new Set(this.ownedSlugs());
    return this.state.ownerBookings().filter((booking) => owned.has(booking.resortSlug) && (this.ownerBookingFilter() === 'all' || booking.status === this.ownerBookingFilter()) && (!query || `${booking.id} ${this.resortName(booking.resortSlug)} ${booking.status}`.toLocaleLowerCase().includes(query)));
  });
  readonly visibleUsers = computed(() => {
    const query = this.recordQuery().trim().toLocaleLowerCase();
    return this.state.users().filter((user) => (this.userRoleFilter() === 'all' || user.role === this.userRoleFilter()) && (this.userStatusFilter() === 'all' || user.status === this.userStatusFilter()) && (!query || `${user.name} ${user.email} ${user.role}`.toLocaleLowerCase().includes(query)));
  });
  readonly customerUserCount = computed(() => this.state.users().filter((user) => user.role === 'customer' && user.status === 'active').length);
  readonly ownerUserCount = computed(() => this.state.users().filter((user) => user.role === 'owner' && user.status === 'active').length);
  readonly visibleResorts = computed(() => {
    const query = this.recordQuery().trim().toLocaleLowerCase();
    const resorts = this.role() === 'customer' ? this.market.listingResorts : this.role() === 'owner' ? this.ownerResorts() : this.market.allManagedResorts;
    return resorts.filter((resort) => (this.role() !== 'admin' || this.resortStatusFilter() === 'all' || resort.status === this.resortStatusFilter()) && (!query || `${resort.name[this.locale.locale()]} ${resort.destinationName[this.locale.locale()]}`.toLocaleLowerCase().includes(query)));
  });
  readonly ownerPreviewMatches = computed(() => {
    const query = this.recordQuery().trim().toLocaleLowerCase();
    return !query || this.state.ownerPreview()['resortName'].toLocaleLowerCase().includes(query);
  });
  readonly visibleActivity = computed(() => {
    const query = this.recordQuery().trim().toLocaleLowerCase();
    return this.state.activity().filter((item) => !query || `${item.at} ${item.actor} ${item.action} ${item.subject}`.toLocaleLowerCase().includes(query));
  });
  readonly categoryName = signal('');
  readonly editingCategory = signal<string | null>(null);
  readonly editingSlug = signal<string | undefined>(this.route.snapshot.paramMap.get('slug') ?? undefined);
  readonly loginEmail = signal('customer@resortescape.demo');
  readonly loginPassword = signal('');
  readonly loginError = signal(false);
  readonly registerError = signal(false);
  readonly rejectionReason = signal<Record<string, string>>({});
  readonly roleMenuOpen = signal(false);
  readonly isAuthScreen = computed(() =>
    ['login', 'register', 'forgot', 'reset'].includes(this.screen()),
  );
  readonly activeUserName = computed(() =>
    this.role() === 'customer'
      ? this.state.customerName()
      : this.role() === 'owner'
        ? this.state.ownerName()
        : 'Platform Admin',
  );
  readonly activeUserEmail = computed(() =>
    this.state.session()?.email ?? `${this.role()}@resortescape.demo`,
  );
  readonly activeUserInitial = computed(() => this.activeUserName().trim().slice(0, 1).toUpperCase() || 'D');

  readonly customerNavGroups: NavGroup[] = [
    {
      label: 'navGroupOverview',
      items: [
        { screen: 'dashboard', route: '/account', label: 'dashboard', icon: 'layoutGrid' },
        { screen: 'bookings', route: '/account/bookings', label: 'bookings', icon: 'calendar' },
        { screen: 'favorites', route: '/account/favorites', label: 'favorites', icon: 'heart' },
      ],
    },
    {
      label: 'navGroupAccount',
      items: [
        { screen: 'profile', route: '/account/profile', label: 'profile', icon: 'user' },
        { screen: 'settings', route: '/account/settings', label: 'settings', icon: 'settings' },
      ],
    },
  ];
  readonly ownerNavGroups: NavGroup[] = [
    {
      label: 'navGroupOverview',
      items: [
        { screen: 'dashboard', route: '/owner', label: 'dashboard', icon: 'layoutGrid' },
        { screen: 'analytics', route: '/owner/analytics', label: 'analytics', icon: 'barChart' },
      ],
    },
    {
      label: 'navGroupOperations',
      items: [
        { screen: 'resorts', route: '/owner/resorts', label: 'resorts', icon: 'island' },
        { screen: 'rooms', route: '/owner/rooms', label: 'rooms', icon: 'bed' },
        { screen: 'availability', route: '/owner/availability', label: 'availabilityCalendar', icon: 'calendar' },
        { screen: 'pricing', route: '/owner/pricing', label: 'pricingManagement', icon: 'dollar' },
        { screen: 'owner-bookings', route: '/owner/bookings', label: 'bookingManagement', icon: 'shieldCheck' },
      ],
    },
    {
      label: 'navGroupAccount',
      items: [
        { screen: 'settings', route: '/owner/settings', label: 'settings', icon: 'settings' },
      ],
    },
  ];
  readonly adminNavGroups: NavGroup[] = [
    {
      label: 'navGroupOverview',
      items: [
        { screen: 'dashboard', route: '/admin', label: 'dashboard', icon: 'layoutGrid' },
        { screen: 'reports', route: '/admin/reports', label: 'reports', icon: 'barChart' },
        { screen: 'activity', route: '/admin/activity', label: 'activityLog', icon: 'activity' },
      ],
    },
    {
      label: 'navGroupMarketplace',
      items: [
        { screen: 'review-queue', route: '/admin/resorts/review', label: 'reviewQueue', icon: 'shieldCheck' },
        { screen: 'resorts', route: '/admin/resorts', label: 'resorts', icon: 'island' },
        { screen: 'categories', route: '/admin/categories', label: 'categories', icon: 'tag' },
      ],
    },
    {
      label: 'navGroupManagement',
      items: [
        { screen: 'users', route: '/admin/users', label: 'userManagement', icon: 'users' },
        { screen: 'admin-bookings', route: '/admin/bookings', label: 'bookingManagement', icon: 'calendar' },
        { screen: 'settings', route: '/admin/settings', label: 'settings', icon: 'settings' },
      ],
    },
  ];
  readonly navGroups = computed(() =>
    this.role() === 'customer' ? this.customerNavGroups : this.role() === 'owner' ? this.ownerNavGroups : this.adminNavGroups,
  );

  constructor() {
    this.route.data.pipe(takeUntilDestroyed()).subscribe((data) => {
      this.role.set((data['portalRole'] ?? 'customer') as Role);
      this.screen.set(String(data['portalScreen'] ?? 'dashboard'));
      if (this.role() === 'owner' && ['rooms', 'availability', 'pricing'].includes(this.screen()) && !this.selectedOwnerSlug()) {
        const firstResort = this.ownerResorts()[0];
        if (firstResort) this.selectOwnerResort(firstResort.slug);
      }
    });
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const slug = params.get('slug') ?? undefined;
      this.editingSlug.set(slug);
      this.bookingReference.set(params.get('reference') ?? '');
      const resort = slug ? this.market.detailBySlug(slug, true) : undefined;
      if (resort && this.role() === 'owner') {
        this.selectedOwnerSlug.set(slug!);
        this.selectedOwnerRoomId.set(resort.rooms[0]?.id ?? '');
        this.state.ownerDraft.set({ resortName: resort.name.en, roomName: resort.rooms[0]?.name.en ?? 'Garden room', nightlyUsd: String(resort.nightlyPriceUsd), maxGuests: String(resort.rooms[0]?.maxGuests ?? 2) });
        this.state.ownerRoomDraft.update((current) => ({ ...current, roomName: resort.rooms[0]?.name.en ?? 'Garden room', nightlyUsd: String(resort.nightlyPriceUsd), maxGuests: String(resort.rooms[0]?.maxGuests ?? 2) }));
      }
    });
  }

  localized(path: string) { return ['/', this.locale.locale(), ...path.split('/').filter(Boolean)]; }
  resortName(slug: string) { return this.market.detailBySlug(slug)?.name[this.locale.locale()] ?? slug; }
  resortImage(slug: string) { return this.market.detailBySlug(slug)?.imageUrl ?? ''; }
  resortStatusLabel(status: string): CopyKey {
    return status === 'APPROVED' ? 'approvedPreview' : status === 'REJECTED' ? 'rejectedPreview' : status === 'PENDING_APPROVAL' ? 'pendingSample' : 'demoOnly';
  }
  ownerStatusLabel(): CopyKey {
    const resort = this.ownerResorts().find((item) => item.name.en === this.state.ownerPreview()['resortName']);
    return resort ? this.resortStatusLabel(resort.status) : 'pendingSample';
  }
  openDemo() { this.quickLogin('customer'); }
  signIn() {
    const role = this.state.loginDemo(this.loginEmail(), this.loginPassword());
    this.loginError.set(!role);
    if (role) {
      this.state.showNotice(this.t('demoLoginSuccess'));
      void this.router.navigate(this.localized(role === 'customer' ? '/account' : role === 'owner' ? '/owner' : '/admin'));
    }
  }
  quickLogin(role: Role) {
    this.roleMenuOpen.set(false);
    const email = `${role}@resortescape.demo`;
    this.state.loginDemo(email, 'Demo123!');
    this.loginEmail.set(email);
    this.loginPassword.set('');
    this.loginError.set(false);
    this.state.showNotice(this.t('demoLoginSuccess'));
    void this.router.navigate(this.localized(role === 'customer' ? '/account' : role === 'owner' ? '/owner' : '/admin'));
  }
  registerDemo() {
    const ok = this.state.registerDemo(this.state.customerName(), this.state.customerEmail());
    this.registerError.set(!ok);
    if (ok) {
      this.state.showNotice(this.t('demoRegistrationSuccess'));
      void this.router.navigate(this.localized('/account'));
    }
  }
  logout() { this.state.logoutDemo(); this.state.showNotice(this.t('demoLogout')); void this.router.navigate(this.localized('/account/login')); }
  cancelBooking(id: string) {
    const cancelled = this.state.cancelBooking(id);
    this.state.showNotice(this.t(cancelled ? 'cancellationConfirmed' : 'cancellationUnavailable'));
  }
  confirmCancelBooking(id: string) {
    if (!confirm(this.t('cancelBookingConfirm'))) return;
    this.cancelBooking(id);
  }
  resetDemoData() {
    if (!confirm(this.t('resetDemoConfirm'))) return;
    try { localStorage.removeItem('resortescape.demo-state'); } catch { /* Browser storage may be unavailable. */ }
    location.reload();
  }
  showPreview() { this.state.showNotice(this.t('changesArePreviewOnly')); }
  saveProfile() {
    const name = this.state.customerName().trim();
    if (name.length < 2) { this.state.showNotice(this.t('nameRequired')); return; }
    this.state.customerName.set(name);
    this.state.profileSavedPreview.set(true);
    this.state.recordActivity('customer', 'profile updated', this.state.customerEmail());
    this.state.showNotice(this.t('changesArePreviewOnly'));
  }
  saveOwnerProfile() {
    if (!this.state.updateOwnerProfile(this.state.ownerName())) { this.state.showNotice(this.t('nameRequired')); return; }
    this.state.showNotice(this.t('changesArePreviewOnly'));
  }
  resetProfile() { this.state.resetProfile(); this.state.showNotice(this.t('sampleValuesRestored')); }
  clearFavorites() {
    if (!confirm(this.t('clearFavoritesConfirm'))) return;
    this.market.saved.set(new Set<string>());
    updateDemoState({ saved: [] });
    this.state.showNotice(this.t('sampleValuesRestored'));
  }
  saveOwnerPreview() {
    const draft = this.state.ownerDraft();
    const rate = Number(draft['nightlyUsd']);
    if (!draft['resortName']?.trim() || !draft['roomName']?.trim() || !Number.isFinite(rate) || rate < 1) { this.ownerFormError.set(true); return; }
    this.ownerFormError.set(false);
    const roomName = draft['roomName'].trim();
    const maxGuests = Math.max(1, Math.min(8, Number(draft['maxGuests']) || 2));
    const saved = this.market.saveOwnerResort(draft['resortName'], rate, roomName, maxGuests, this.editingSlug(), this.state.session()?.email ?? 'owner@resortescape.demo');
    if (!saved) { this.ownerFormError.set(true); return; }
    this.state.ownerPreview.set({ resortName: saved.name.en, roomName, nightlyUsd: String(saved.nightlyPriceUsd), maxGuests: String(maxGuests) });
    this.state.recordActivity('owner', this.editingSlug() ? 'resort updated and resubmitted' : 'resort submitted', saved.slug);
    this.state.showNotice(this.t('ownerResortSubmitted'));
  }
  updateOwnerDraft(key: 'resortName' | 'roomName' | 'nightlyUsd' | 'maxGuests', value: string) { this.state.ownerDraft.update((current) => ({ ...current, [key]: value })); }
  updateOwnerRoomDraft(key: 'roomName' | 'nightlyUsd' | 'maxGuests' | 'inventory', value: string) { this.state.ownerRoomDraft.update((current) => ({ ...current, [key]: value })); }
  saveOwnerRoomDraft() {
    const draft = this.state.ownerRoomDraft();
    const roomName = draft['roomName'].trim();
    const price = Number(draft['nightlyUsd']);
    const capacity = Number(draft['maxGuests']);
    const inventory = Number(draft['inventory']);
    if (!roomName || !Number.isFinite(price) || price < 1 || !Number.isFinite(capacity) || capacity < 1 || capacity > 8 || !Number.isFinite(inventory) || inventory < 0 || inventory > 20) {
      this.state.showNotice(this.t('ownerFormInvalid'));
      return;
    }
    if (this.screen() === 'availability') { this.saveInventory(); return; }
    const resort = this.selectedOwnerResort();
    if (!resort) return;
    const existingRoomId = this.selectedOwnerRoomId();
    const room = this.market.saveOwnerRoomSample(resort.slug, roomName, price, capacity, existingRoomId || undefined);
    if (!room) { this.state.showNotice(this.t('ownerFormInvalid')); return; }
    this.selectedOwnerRoomId.set(room.id);
    this.state.setRoomInventory(room.id, inventory);
    this.state.ownerDraft.update((current) => ({ ...current, nightlyUsd: String(Math.min(...(this.market.detailBySlug(resort.slug, true)?.rooms ?? []).map((item) => item.sampleNightlyUsd))) }));
    this.state.ownerPreview.set({ resortName: resort.name.en, roomName: room.name.en, nightlyUsd: String(room.sampleNightlyUsd), maxGuests: String(room.maxGuests) });
    this.state.recordActivity('owner', existingRoomId ? 'room sample saved' : 'room sample created', room.id);
    this.state.showNotice(this.t('changesArePreviewOnly'));
  }
  resetOwnerPreview() { this.state.ownerDraft.set({ resortName: 'New sample resort', roomName: 'Garden room', nightlyUsd: '120', maxGuests: '2' }); this.state.ownerPreview.set({ resortName: 'Sample owner resort', roomName: 'Garden Terrace Room', nightlyUsd: '285', maxGuests: '2' }); this.state.resetSampleAvailability(); const firstBlockedDate = this.state.closedSampleDays().values().next().value; this.calendarMonth.set(firstBlockedDate?.slice(0, 7) ?? today().slice(0, 7)); this.state.ownerSampleNotifications.set(true); this.ownerFormError.set(false); this.state.showNotice(this.t('sampleValuesRestored')); }
  toggleDay(date: string) { this.state.closedSampleDays.update((current) => { const next = new Set(current); if (next.has(date)) next.delete(date); else next.add(date); return next; }); this.showPreview(); }
  moveCalendarMonth(direction: -1 | 1) {
    const date = new Date(`${this.calendarMonth()}-01T00:00:00Z`);
    date.setUTCMonth(date.getUTCMonth() + direction);
    this.calendarMonth.set(date.toISOString().slice(0, 7));
  }
  isToday(date: string) { return date === today(); }
  calendarDateLabel(date: string) {
    const value = new Date(`${date}T00:00:00Z`);
    const localizedDate = this.locale.locale() === 'km'
      ? `${khmerWeekdays[value.getUTCDay()]} ${value.getUTCDate()} ${khmerMonths[value.getUTCMonth()]} ${value.getUTCFullYear()}`
      : new Intl.DateTimeFormat('en-US', { dateStyle: 'full', timeZone: 'UTC' }).format(value);
    return `${localizedDate} · ${this.t(this.state.closedSampleDays().has(date) ? 'sampleReserved' : 'sampleOpen')}`;
  }
  ownerRoomId() {
    const slug = this.selectedOwnerResort()?.slug ?? 'song-saa';
    return this.selectedOwnerRoomId() || this.market.detailBySlug(slug, true)?.rooms[0]?.id || `${slug}-garden-terrace`;
  }
  selectOwnerResort(slug: string) {
    this.selectedOwnerSlug.set(slug);
    const resort = this.market.detailBySlug(slug, true);
    if (resort) {
      const room = resort.rooms[0];
      this.selectedOwnerRoomId.set(room?.id ?? '');
      this.state.ownerDraft.set({ resortName: resort.name.en, roomName: room?.name.en ?? 'Garden room', nightlyUsd: String(resort.nightlyPriceUsd), maxGuests: String(room?.maxGuests ?? 2) });
      this.state.ownerRoomDraft.update((current) => ({ ...current, roomName: room?.name.en ?? 'Garden room', nightlyUsd: String(resort.nightlyPriceUsd), maxGuests: String(room?.maxGuests ?? 2), inventory: String(this.state.roomInventory()[room?.id ?? ''] ?? 3) }));
      this.inventoryDraft.set(this.state.roomInventory()[room?.id ?? ''] ?? 3);
    }
  }
  selectOwnerRoom(id: string) {
    const room = this.selectedOwnerRooms().find((item) => item.id === id);
    if (!room) return;
    this.selectedOwnerRoomId.set(room.id);
    this.state.ownerRoomDraft.update((current) => ({ ...current, roomName: room.name.en, nightlyUsd: String(room.sampleNightlyUsd), maxGuests: String(room.maxGuests), inventory: String(this.state.roomInventory()[room.id] ?? 3) }));
    this.inventoryDraft.set(this.state.roomInventory()[room.id] ?? 3);
  }
  resetOwnerRoomForm() {
    const room = this.selectedOwnerRooms().find((item) => item.id === this.selectedOwnerRoomId()) ?? this.selectedOwnerRooms()[0];
    if (room) this.selectOwnerRoom(room.id);
    this.state.showNotice(this.t('sampleValuesRestored'));
  }
  addOwnerRoom() {
    const resort = this.selectedOwnerResort();
    if (!resort) return;
    this.selectedOwnerRoomId.set('');
    this.state.ownerRoomDraft.update((current) => ({ ...current, roomName: '', nightlyUsd: String(resort.nightlyPriceUsd), maxGuests: '2', inventory: '3' }));
  }
  saveInventory() { this.state.setRoomInventory(this.ownerRoomId(), this.inventoryDraft()); this.state.showNotice(this.t('changesArePreviewOnly')); }
  selectUser(id: string) { this.selectedUser.set(this.selectedUser() === id ? null : id); }
  addCategory() { this.addCategoryValidated(); }
  resetAdminPreview() { this.state.resetReview(); this.showPreview(); }
  decideResort(slug: string, decision: 'APPROVED' | 'REJECTED') {
    if (decision === 'REJECTED' && !this.rejectionReason()[slug]?.trim()) {
      this.state.showNotice(this.t('rejectionReasonRequired'));
      return;
    }
    this.market.decideResort(slug, decision);
    this.state.decideResort(slug, decision === 'APPROVED' ? 'Approved preview' : 'Rejected preview');
    this.state.setResortReviewNote(slug, decision === 'REJECTED' ? this.rejectionReason()[slug].trim() : '');
    const resort = this.market.allManagedResorts.find((item) => item.slug === slug);
    if (resort) this.state.notifyOwner(resort.ownerEmail ?? 'owner@resortescape.demo', `${resort.name[this.locale.locale()]}: ${decision === 'APPROVED' ? this.t('approvedAndPublishedNotice') : this.t('changesRequestedNotice') + ' ' + this.rejectionReason()[slug].trim()}`);
    this.state.showNotice(this.t('changesArePreviewOnly'));
    this.state.recordActivity('admin', decision === 'APPROVED' ? 'resort approved' : 'resort rejected', slug);
  }
  updateRejectionReason(slug: string, reason: string) { this.rejectionReason.update((items) => ({ ...items, [slug]: reason })); }
  changeUserStatus(id: string, status: 'active' | 'suspended') {
    if (!confirm(this.t(status === 'suspended' ? 'suspendDemoUserConfirm' : 'restoreDemoUserConfirm'))) return;
    this.state.setUserStatus(id, status);
    this.state.showNotice(this.t('changesArePreviewOnly'));
  }
  toggleUserStatus(userId: string, status: 'active' | 'suspended') { this.changeUserStatus(userId, status); }
  removeCategory(category: string) {
    if (this.categoryReferenced(category)) { this.state.showNotice(this.t('categoryInUseError')); return; }
    if (!confirm(this.t('removeCategoryConfirm'))) return;
    this.state.categories.update((items) => items.filter((item) => item !== category));
    this.market.syncCategories(this.state.categories());
    this.state.recordActivity('admin', 'category removed', category);
  }
  resetCategories() {
    if (!confirm(this.t('resetCategoriesConfirm'))) return;
    this.state.resetCategories();
    this.market.syncCategories(this.state.categories());
    this.state.recordActivity('admin', 'categories restored', 'defaults');
  }
  categoryReferenced(category: string): boolean {
    const key = category.toLocaleLowerCase().replace(/[\s_-]+/g, '');
    return this.market.allManagedResorts.some((resort) => resort.categories.some((item) => item.toLocaleLowerCase().replace(/[\s_-]+/g, '') === key));
  }
  editCategory(category: string) {
    if (this.categoryReferenced(category)) { this.state.showNotice(this.t('categoryInUseError')); return; }
    this.editingCategory.set(category);
    this.categoryName.set(category);
  }
  exportDemoReport() {
    const rows = this.state.bookings().map((booking) => ({ reference: booking.id, resort: booking.resortSlug, checkIn: booking.checkIn, checkOut: booking.checkOut, status: booking.status, totalUsd: booking.totalUsd }));
    const blob = new Blob([JSON.stringify({ generatedAt: new Date().toISOString(), sampleOnly: true, bookings: rows }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'resortescape-demo-report.json';
    anchor.click();
    URL.revokeObjectURL(url);
    this.state.recordActivity('admin', 'sample report exported', String(rows.length));
  }
  addCategoryValidated() {
    const next = this.categoryName().trim();
    const current = this.editingCategory();
    if (!next || this.state.categories().some((item) => item.toLocaleLowerCase() === next.toLocaleLowerCase() && item !== current)) {
      this.state.showNotice(this.t('categoryDuplicateError'));
      return;
    }
    if (current && this.categoryReferenced(current)) { this.state.showNotice(this.t('categoryInUseError')); return; }
    this.state.categories.update((items) => current ? items.map((item) => item === current ? next : item) : [...items, next]);
    this.market.syncCategories(this.state.categories());
    this.state.recordActivity('admin', current ? 'category edited' : 'category added', `${current ?? ''} ${next}`.trim());
    this.categoryName.set('');
    this.editingCategory.set(null);
    this.state.showNotice(this.t('changesArePreviewOnly'));
  }
  toggleSampleDay(date: string) {
    if (!confirm(this.t('changeAvailabilityConfirm'))) return;
    this.toggleDay(date);
    this.state.recordActivity('owner', 'sample date blocked or opened', date);
  }
  resetPortalSettings() {
    if (!confirm(this.t('resetSettingsConfirm'))) return;
    if (this.role() === 'owner') this.state.ownerSampleNotifications.set(true);
    else this.state.adminSampleBanner.set(false);
    this.state.showNotice(this.t('sampleValuesRestored'));
  }
  categoryLabel(category: string): string {
    const keys: Record<string, CopyKey> = { Island: 'sampleIslandCategory', Riverside: 'sampleRiverCategory', Jungle: 'sampleJungleCategory', Heritage: 'sampleHeritageCategory', Wellness: 'sampleWellnessCategory' };
    return keys[category] ? this.t(keys[category]) : category;
  }
}
