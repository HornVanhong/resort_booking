import { ListingResort, SimulatedBookingSnapshot } from '../models/marketplace.models';
import { addDays, today, validDate } from './search.service';

export interface StoredDemoUser { id: string; name: string; email: string; role: 'customer' | 'owner' | 'admin'; status: 'active' | 'suspended'; }
export interface StoredDemoActivity { id: string; at: string; actor: 'customer' | 'owner' | 'admin' | 'system'; action: string; subject: string; }
export interface StoredDemoNotice { id: string; recipient: string; message: string; at: string; read: boolean; }

export interface PersistedDemoBooking extends SimulatedBookingSnapshot {
  customerEmail: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  workflowStatus?: 'CONFIRMED' | 'CANCELLED';
}

export interface DemoStorageState {
  version: 2;
  saved: string[];
  session: { email: string; role: 'customer' | 'owner' | 'admin' } | null;
  profile: { name: string; email: string };
  ownerProfile: { name: string; email: string };
  bookings: PersistedDemoBooking[];
  ownerDraft: Record<string, string>;
  ownerRoomDraft: Record<string, string>;
  ownerPreview: Record<string, string>;
  ownerNotifications: boolean;
  adminBanner: boolean;
  blockedDays: number[];
  blockedDates: string[];
  reviewDecisions: Record<string, 'Pending sample' | 'Approved preview' | 'Rejected preview'>;
  categories: string[];
  resorts: ListingResort[];
  inventoryReservations: Array<{ bookingReference: string; roomId: string; quantity: number; checkIn: string; checkOut: string; status: 'active' | 'released' }>;
  roomInventory: Record<string, number>;
  activity: StoredDemoActivity[];
  users: StoredDemoUser[];
  ownerResortNotes: Record<string, string>;
  notices: StoredDemoNotice[];
}

const KEY = 'resortescape.demo-state';
export function defaultSampleBlockedDates(): string[] {
  const base = today();
  return [addDays(base, 4), addDays(base, 9)];
}

const defaults: DemoStorageState = {
  version: 2,
  saved: [],
  session: null,
  profile: { name: 'Sample guest', email: 'guest@example.test' },
  ownerProfile: { name: 'Sample owner', email: 'owner@resortescape.demo' },
  bookings: [],
  ownerDraft: { resortName: 'New sample resort', roomName: 'Garden room', nightlyUsd: '120', maxGuests: '2' },
  ownerRoomDraft: { roomName: 'Garden Terrace Room', nightlyUsd: '120', maxGuests: '2', inventory: '3' },
  ownerPreview: { resortName: 'Sample owner resort', roomName: 'Garden Terrace Room', nightlyUsd: '285', maxGuests: '2' },
  ownerNotifications: true,
  adminBanner: false,
  blockedDays: [4, 9],
  blockedDates: defaultSampleBlockedDates(),
  reviewDecisions: { 'lazy-beach': 'Pending sample', 'kep-saltworks': 'Pending sample' },
  categories: ['Island', 'Riverside', 'Jungle', 'Heritage', 'Wellness'],
  resorts: [],
  inventoryReservations: [],
  roomInventory: {},
  activity: [],
  users: [
    { id: 'demo-customer', name: 'Sample guest', email: 'customer@resortescape.demo', role: 'customer', status: 'active' },
    { id: 'demo-owner', name: 'Sample owner', email: 'owner@resortescape.demo', role: 'owner', status: 'active' },
    { id: 'demo-owner-02', name: 'Sample owner two', email: 'owner-two@resortescape.demo', role: 'owner', status: 'active' },
    { id: 'demo-customer-02', name: 'Sample guest two', email: 'customer-two@resortescape.demo', role: 'customer', status: 'active' },
    { id: 'demo-admin', name: 'Demo administrator', email: 'admin@resortescape.demo', role: 'admin', status: 'active' },
  ],
  ownerResortNotes: {},
  notices: [],
};

function validState(value: unknown): value is DemoStorageState {
  if (!value || typeof value !== 'object') return false;
  const state = value as Partial<DemoStorageState>;
  const isObject = (item: unknown): item is Record<string, unknown> => !!item && typeof item === 'object' && !Array.isArray(item);
  const stringRecord = (item: unknown) => isObject(item) && Object.values(item).every((entry) => typeof entry === 'string');
  const sessionValid = state.session === null || (isObject(state.session) && typeof state.session.email === 'string' && ['customer', 'owner', 'admin'].includes(String(state.session.role)));
  return state.version === 2
    && Array.isArray(state.saved) && state.saved.every((item) => typeof item === 'string')
    && Array.isArray(state.bookings)
    && sessionValid
    && isObject(state.profile) && typeof state.profile.name === 'string' && typeof state.profile.email === 'string'
    && isObject(state.ownerProfile) && typeof state.ownerProfile.name === 'string' && typeof state.ownerProfile.email === 'string'
    && stringRecord(state.ownerDraft) && stringRecord(state.ownerRoomDraft) && stringRecord(state.ownerPreview)
    && Array.isArray(state.blockedDays) && state.blockedDays.every((day) => Number.isInteger(day) && day >= 1 && day <= 31)
    && Array.isArray(state.blockedDates) && state.blockedDates.every((date) => validDate(date))
    && Array.isArray(state.categories) && state.categories.every((category) => typeof category === 'string')
    && Array.isArray(state.resorts) && state.resorts.every((resort) => isObject(resort) && typeof resort.id === 'string' && typeof resort.slug === 'string')
    && Array.isArray(state.inventoryReservations)
    && isObject(state.roomInventory) && Object.values(state.roomInventory).every((quantity) => typeof quantity === 'number' && Number.isFinite(quantity) && quantity >= 0)
    && Array.isArray(state.activity) && Array.isArray(state.users) && Array.isArray(state.notices);
}

export function readDemoState(): DemoStorageState {
  try {
    if (typeof localStorage === 'undefined') return structuredClone(defaults);
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(defaults);
    const value: unknown = JSON.parse(raw);
    if (value && typeof value === 'object' && (value as { version?: unknown }).version === 1 && Array.isArray((value as { saved?: unknown }).saved) && Array.isArray((value as { bookings?: unknown }).bookings)) {
      const migrated = { ...structuredClone(defaults), ...(value as Partial<DemoStorageState>), version: 2, ownerProfile: (value as Partial<DemoStorageState>).ownerProfile ?? structuredClone(defaults.ownerProfile) } as DemoStorageState;
      if (validState(migrated)) {
        localStorage.setItem(KEY, JSON.stringify(migrated));
        return migrated;
      }
    }
    if (!value || typeof value !== 'object') return structuredClone(defaults);
    const merged = { ...structuredClone(defaults), ...value } as DemoStorageState;
    if (!Array.isArray((value as Partial<DemoStorageState>).blockedDates)) {
      const month = today().slice(0, 7);
      merged.blockedDates = (Array.isArray(merged.blockedDays) ? merged.blockedDays : [])
        .map((day) => `${month}-${String(day).padStart(2, '0')}`);
    }
    if (!validState(merged)) return structuredClone(defaults);
    return merged;
  } catch {
    return structuredClone(defaults);
  }
}

export function updateDemoState(update: Partial<DemoStorageState>): boolean {
  try {
    if (typeof localStorage === 'undefined') return false;
    localStorage.setItem(KEY, JSON.stringify({ ...readDemoState(), ...update, version: 2 }));
    return true;
  } catch {
    return false;
  }
}

export function resetDemoState(): void {
  try { localStorage.removeItem(KEY); } catch { /* Storage may be blocked by the browser. */ }
}
