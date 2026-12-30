export type LocalizedText = Record<'en' | 'km', string>;
export const categories = [
  'all',
  'island',
  'riverside',
  'jungle',
  'heritage',
  'wellness',
  'pool-villa',
  'highlands',
] as const;
export type Category = (typeof categories)[number];

export interface Destination {
  id: string;
  slug: string;
  name: LocalizedText;
  eyebrow: LocalizedText;
  tagline: LocalizedText;
  resortCount: number;
  imageUrl: string;
  imageAlt: LocalizedText;
}

export interface Resort {
  id: string;
  slug: string;
  destinationSlug: string;
  destinationName: LocalizedText;
  name: LocalizedText;
  imageUrl: string;
  imageAlt: LocalizedText;
  categories: Category[];
  topAmenities: LocalizedText[];
  nightlyPriceUsd: number;
  rating: number;
  reviewCount: number;
  status: 'DRAFT' | 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED' | 'SUSPENDED' | 'ARCHIVED';
  paymentMode: 'PAY_AT_PROPERTY';
}


export type AmenityKey = 'privatePool' | 'pool' | 'spa' | 'breakfast' | 'seaView' | 'beach' | 'garden' | 'kayaks' | 'trails' | 'snorkeling';
export interface ListingResort extends Resort { amenityKeys: readonly AmenityKey[]; fixtureOrder: number; roomSamples?: RoomTypeSample[]; ownerEmail?: string; }

export interface GalleryImage {
  url: string;
  alt: LocalizedText;
  caption?: LocalizedText;
}

export interface RoomTypeSample {
  id: string;
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
  maxGuests: number;
  bedLabel: LocalizedText;
  areaSqm: number;
  sampleNightlyUsd: number;
  amenities: LocalizedText[];
  imageUrl: string;
  imageAlt: LocalizedText;
}

export interface ResortDetail extends ListingResort {
  address: LocalizedText;
  description: LocalizedText;
  checkInTime: string;
  checkOutTime: string;
  timezone: 'Asia/Phnom_Penh';
  transferNote: LocalizedText;
  policyNotes: LocalizedText[];
  gallery: GalleryImage[];
  amenitiesByGroup: { group: LocalizedText; items: LocalizedText[] }[];
  rooms: RoomTypeSample[];
}

export interface SimulatedBookingDraft {
  resortSlug: string;
  roomId: string;
  quantity: number;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests: string;
  acknowledgedPrototype: boolean;
}

export interface SimulatedBookingSnapshot extends SimulatedBookingDraft {
  reference: string;
  createdAtIso: string;
  resortName: LocalizedText;
  resortAddress: LocalizedText;
  roomName: LocalizedText;
  imageUrl: string;
  nights: number;
  nightlyUsd: number;
  subtotalUsd: number;
  totalUsd: number;
  bookingStatus: 'SIMULATED';
  paymentStatus: 'UNPAID';
  previewStatus: 'ACTIVE' | 'CANCELLED_PREVIEW';
}
