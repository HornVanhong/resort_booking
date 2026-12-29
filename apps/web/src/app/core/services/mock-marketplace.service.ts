import { Injectable, signal } from '@angular/core';
import { Category, Destination, LocalizedText, Resort, categories } from '../models/marketplace.models';

const pair = (en: string, km: string): LocalizedText => ({ en, km });
const photo = (key: string) => 'assets/images/' + key + '.jpg';

function place(
  slug: string,
  name: LocalizedText,
  eyebrow: LocalizedText,
  tagline: LocalizedText,
  resortCount: number,
  image: string,
  imageAlt: LocalizedText,
): Destination {
  return { id: slug, slug, name, eyebrow, tagline, resortCount, imageUrl: photo(image), imageAlt };
}

const destinations = [
  place(
    'koh-rong',
    pair('Koh Rong', 'កោះរ៉ុង'),
    pair('Island life', 'ជីវិតលើកោះ'),
    pair('Turquoise lagoons & overwater villas', 'ទឹកសមុទ្រថ្លា និងវីឡាលើទឹក'),
    18,
    'rong',
    pair('Beach chairs beneath palms', 'កៅអីនៅឆ្នេរក្រោមដើមដូង'),
  ),
  place(
    'kampot',
    pair('Kampot', 'កំពត'),
    pair('Slow living', 'សម្រាកលំហែ'),
    pair('Riverside calm & Bokor mist', 'មាត់ព្រែកស្ងប់ស្ងាត់ និងអ័ព្ទភ្នំបូកគោ'),
    14,
    'kampot',
    pair('River below forested hills', 'ទន្លេក្បែរភ្នំព្រៃខៀវស្រងាត់'),
  ),
  place(
    'siem-reap',
    pair('Siem Reap', 'សៀមរាប'),
    pair('Heritage', 'បេតិកភណ្ឌ'),
    pair('Walled gardens & Angkor light', 'សួនត្រូពិក និងពន្លឺអង្គរ'),
    24,
    'angkor',
    pair('Angkor Wat reflected in water', 'ស្រមោលប្រាសាទអង្គរវត្តលើផ្ទៃទឹក'),
  ),
  place(
    'kep',
    pair('Kep', 'កែប'),
    pair('Seaside', 'មាត់សមុទ្រ'),
    pair('Sunset sails & coastal trails', 'ទូកពេលថ្ងៃលិច និងផ្លូវតាមឆ្នេរ'),
    9,
    'kep',
    pair('Fishing boat at dusk', 'ទូកនេសាទពេលព្រលប់'),
  ),
  place(
    'koh-rong-samloem',
    pair('Koh Rong Samloem', 'កោះរ៉ុងសន្លឹម'),
    pair('Barefoot days', 'លំហែកាយ'),
    pair('White sand & quiet coves', 'ខ្សាច់ស និងឈូងសមុទ្រស្ងប់ស្ងាត់'),
    12,
    'samloem',
    pair('White sand from above', 'ឆ្នេរខ្សាច់សមើលពីលើ'),
  ),
  place(
    'mondulkiri',
    pair('Mondulkiri', 'មណ្ឌលគិរី'),
    pair('Highlands', 'ខ្ពង់រាប'),
    pair('Rolling hills & forest walks', 'ជួរភ្នំ និងផ្លូវដើរក្នុងព្រៃ'),
    7,
    'hills',
    pair('Misty green mountains', 'ភ្នំបៃតងក្នុងអ័ព្ទ'),
  ),
];

function stay(
  slug: string,
  name: LocalizedText,
  location: string,
  categories: Category[],
  nightlyPriceUsd: number,
  rating: number,
  reviewCount: number,
  image: string,
  imageAlt: LocalizedText,
  topAmenities: LocalizedText[],
): Resort {
  const destinationName =
    location === 'koh-kong' ? pair('Koh Kong', 'កោះកុង') : destinations.find((d) => d.slug === location)!.name;
  return {
    id: slug,
    slug,
    name,
    destinationSlug: location,
    destinationName,
    categories,
    nightlyPriceUsd,
    rating,
    reviewCount,
    imageUrl: photo(image),
    imageAlt,
    topAmenities,
    status: 'APPROVED',
    paymentMode: 'PAY_AT_PROPERTY',
  };
}

const pool = pair('Pool', 'អាងទឹក'),
  spa = pair('Spa', 'ស្ប៉ា'),
  breakfast = pair('Breakfast', 'អាហារព្រឹក');
const samples = [
  stay(
    'song-saa',
    pair('Song Saa Sanctuary Villa', 'សង្សារ សែងឈ័ររី វីឡា'),
    'koh-rong',
    ['island', 'pool-villa'],
    285,
    4.9,
    128,
    'song',
    pair('A private pool outside a villa at twilight', 'អាងទឹកឯកជនមុខវីឡាពេលព្រលប់'),
    [pair('Private pool', 'អាងឯកជន'), spa, breakfast],
  ),
  stay(
    'praek',
    pair('Praek Riverside Retreat', 'ព្រែក រីវើសាយ រីទ្រីត'),
    'kampot',
    ['riverside', 'wellness'],
    145,
    4.8,
    74,
    'praek',
    pair('A wooden terrace by the water', 'រានហាលឈើនៅមាត់ទឹក'),
    [pool, pair('Kayaks', 'ទូកកាយ៉ាក់'), spa],
  ),
  stay(
    'angkor',
    pair('Angkor Courtyard House', 'អង្គរ ខតយ៉ាត ហៅស៍'),
    'siem-reap',
    ['heritage', 'pool-villa'],
    195,
    4.9,
    212,
    'courtyard',
    pair('Courtyard pool fringed by palms', 'អាងហែលទឹកក្នុងទីធ្លាដែលមានដើមដូង'),
    [pair('Garden', 'សួនច្បារ'), pool, breakfast],
  ),
  stay(
    'kep-pavilion',
    pair('Kep Cliffside Pavilion', 'កែប ឃ្លីបសាយ ផាវីលាន'),
    'kep',
    ['island', 'wellness'],
    165,
    4.7,
    63,
    'cliff',
    pair('Sunbeds shaded by coconut palms', 'គ្រែសម្រាកក្រោមដើមដូង'),
    [pair('Sea view', 'ទេសភាពសមុទ្រ'), spa, pool],
  ),
  stay(
    'cardamom',
    pair('Cardamom Canopy Lodge', 'ក្រវាញ ខាណូពី ឡត'),
    'koh-kong',
    ['jungle', 'highlands'],
    240,
    4.9,
    41,
    'canopy',
    pair('Lodge nestled in dense forest', 'ផ្ទះសំណាក់កណ្តាលព្រៃឈើ'),
    [pair('Trails', 'ផ្លូវដើរ'), pool, breakfast],
  ),
  stay(
    'saracen',
    pair('Saracen Bay Bungalows', 'សារ៉ាសេន បេ បឹងហ្គាឡូ'),
    'koh-rong-samloem',
    ['island'],
    178,
    4.8,
    96,
    'bay',
    pair('Thatched bungalow on the shore', 'បឹងហ្គាឡូប្រក់ស្បូវនៅមាត់ឆ្នេរ'),
    [pair('Beach', 'ឆ្នេរ'), pair('Snorkeling', 'មើលផ្កាថ្ម'), breakfast],
  ),
];

export const publicStays = (items: Resort[]) => items.filter((item) => item.status === 'APPROVED');

@Injectable({ providedIn: 'root' })
export class MockMarketplaceService {
  readonly destinations = destinations;
  readonly categories = categories;
  readonly resorts = publicStays(samples);
  readonly saved = signal(new Set<string>());

  toggle(id: string) {
    const next = new Set(this.saved());
    if (next.has(id)) next.delete(id);
    else next.add(id);
    this.saved.set(next);
  }
}
