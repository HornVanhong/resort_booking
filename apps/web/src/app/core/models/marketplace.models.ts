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
export interface ListingResort extends Resort { amenityKeys: readonly AmenityKey[]; fixtureOrder: number; }
