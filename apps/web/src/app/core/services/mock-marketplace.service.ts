import { Injectable, signal } from '@angular/core';
import { AmenityKey, Category, Destination, LocalizedText, ListingResort, Resort, ResortDetail, RoomTypeSample, categories } from '../models/marketplace.models';
import { readDemoState, updateDemoState } from './demo-storage';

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


const extended: ListingResort[] = [
  ...samples.map((r, fixtureOrder) => ({...r, amenityKeys: amenityKeys(r.topAmenities), fixtureOrder})),
  stay('bokor-mist',pair('Bokor Mist Villa','វីឡាបូកគោ មីស្ត'),'kampot',['highlands','wellness'],158,4.7,52,'hills',pair('Misty hills above a villa','វីឡាក្បែរជួរភ្នំក្នុងអ័ព្ទ'),[spa,pool]),
  stay('heritage-palm',pair('Heritage Palm Residence','ហេរីថេជ ផាម រេស៊ីដេនស៍'),'siem-reap',['heritage','wellness'],220,4.8,88,'courtyard',pair('Palm courtyard residence','ផ្ទះស្នាក់នៅទីធ្លាដើមត្នោត'),[pair('Garden','សួនច្បារ'),spa,breakfast]),
  stay('lazy-beach',pair('Lazy Beach Eco Cabins','ឡេហ្ស៊ី ប៊ិច អេកូ ខាប៊ីន'),'koh-rong-samloem',['island','jungle'],115,4.6,47,'samloem',pair('Eco cabins near a quiet beach','ខ្ទមអេកូក្បែរឆ្នេរស្ងប់ស្ងាត់'),[pair('Beach','ឆ្នេរ'),pair('Trails','ផ្លូវដើរ')]),
  stay('mondulkiri-pine',pair('Mondulkiri Pine Sanctuary','មណ្ឌលគិរី ផាញ សែនចូអារី'),'mondulkiri',['highlands','jungle'],132,4.7,39,'hills',pair('Pine retreat in the highlands','កន្លែងសម្រាកក្បែរព្រៃស្រល់លើខ្ពង់រាប'),[pair('Trails','ផ្លូវដើរ'),pair('Garden','សួនច្បារ')]),
  stay('kep-saltworks',pair('Kep Saltworks Boutique','កែប សលវើក ប៊ូទិក'),'kep',['riverside','wellness'],128,4.5,31,'cliff',pair('Boutique stay by Kep salt fields','រីសតប៊ូទិកក្បែរវាលអំបិលកែប'),[pair('Sea view','ទេសភាពសមុទ្រ'),spa]),
  stay('long-set-cove',pair('Long Set Cove Suites','ឡុង សេត ខូវ ស៊្វីត'),'koh-rong',['island','pool-villa'],320,4.9,67,'song',pair('Suites overlooking Long Set Cove','បន្ទប់ស្នាក់នៅមើលឈូងសមុទ្រឡុងសិត'),[pair('Private pool','អាងឯកជន'),pair('Beach','ឆ្នេរ'),breakfast]),
].map((r, fixtureOrder) => ({...r, amenityKeys: amenityKeys(r.topAmenities), fixtureOrder}));
const ownerReviewSeeds: ListingResort[] = [
  { ...stay('river-palm-demo', pair('River Palm Sample Retreat', 'រីសតគំរូ ដើមត្នោតមាត់ព្រែក'), 'kampot', ['riverside'], 118, 0, 0, 'kampot', pair('Sample riverside resort', 'រីសតគំរូមាត់ព្រែក'), [pool, breakfast]), status: 'PENDING_APPROVAL', amenityKeys: ['pool', 'breakfast'], fixtureOrder: 20 },
  { ...stay('forest-edge-demo', pair('Forest Edge Sample Lodge', 'ផ្ទះសំណាក់គំរូ គែមព្រៃ'), 'koh-kong', ['jungle'], 172, 0, 0, 'canopy', pair('Sample forest lodge', 'ផ្ទះសំណាក់គំរូក្នុងព្រៃ'), [spa]), status: 'PENDING_APPROVAL', amenityKeys: ['spa'], fixtureOrder: 21 },
  { ...stay('old-market-demo', pair('Old Market Sample House', 'ផ្ទះគំរូ ផ្សារចាស់'), 'siem-reap', ['heritage'], 96, 0, 0, 'courtyard', pair('Sample heritage house', 'ផ្ទះបេតិកភណ្ឌគំរូ'), [breakfast]), status: 'REJECTED', amenityKeys: ['breakfast'], fixtureOrder: 22 },
];
function amenityKeys(values: LocalizedText[]): AmenityKey[] {
 const text=values.map(v=>v.en.toLowerCase()); const all: [string,AmenityKey][]=[['private pool','privatePool'],['pool','pool'],['spa','spa'],['breakfast','breakfast'],['sea view','seaView'],['beach','beach'],['garden','garden'],['kayaks','kayaks'],['trails','trails'],['snorkeling','snorkeling']];
 return all.filter(([label])=>text.some(v=>v===label||v.includes(label))).map(([,key])=>key);
}

export const publicStays = (items: Resort[]) => items.filter((item) => item.status === 'APPROVED');

function detailFor(resort: ListingResort): ResortDetail {
  const room = (id: string, name: LocalizedText, description: LocalizedText, maxGuests: number, areaSqm: number, rate: number, image: string): RoomTypeSample => ({
    id: `${resort.slug}-${id}`,
    slug: id,
    name,
    description,
    maxGuests,
    bedLabel: maxGuests === 2 ? pair('King bed', 'គ្រែធំ') : pair('King bed · daybed', 'គ្រែធំ · គ្រែសម្រាក'),
    areaSqm,
    sampleNightlyUsd: rate,
    amenities: [pair('Breakfast', 'អាហារពេលព្រឹក'), pair('Private terrace', 'រានហាលឯកជន')],
    imageUrl: image,
    imageAlt: pair(`${name.en} at ${resort.name.en}`, `${name.km} នៅ ${resort.name.km}`),
  });
  const destinationPhoto = destinations.find((item) => item.slug === resort.destinationSlug)?.imageUrl ?? photo('canopy');
  const gallery: ResortDetail['gallery'] = [
    { url: resort.imageUrl, alt: resort.imageAlt, caption: resort.name },
    { url: destinationPhoto, alt: pair(`Landscape near ${resort.destinationName.en}`, `ទេសភាពក្បែរ ${resort.destinationName.km}`) },
    { url: photo('promise'), alt: pair('A quiet resort terrace', 'រានហាលរីសតស្ងប់ស្ងាត់') },
    { url: photo('kampot'), alt: pair('Cambodian riverside scenery', 'ទេសភាពមាត់ទឹកនៅកម្ពុជា') },
    { url: photo('kep'), alt: pair('Cambodian coast at golden hour', 'ឆ្នេរកម្ពុជាពេលថ្ងៃលិច') },
  ];
  return {
    ...resort,
    address: pair(`${resort.destinationName.en}, Cambodia`, `${resort.destinationName.km} ប្រទេសកម្ពុជា`),
    description: pair(`${resort.name.en} is presented here as a sample stay in ${resort.destinationName.en}. This editorial overview is illustrative and does not describe live services or availability.`, `${resort.name.km} ត្រូវបានបង្ហាញជាកន្លែងស្នាក់នៅគំរូនៅ ${resort.destinationName.km}។ ព័ត៌មាននេះជាគំរូ ហើយមិនបញ្ជាក់សេវាកម្ម ឬបន្ទប់ទំនេរពិតប្រាកដទេ។`),
    checkInTime: '14:00',
    checkOutTime: '12:00',
    timezone: 'Asia/Phnom_Penh',
    transferNote: pair('Transport details are sample information and should be confirmed directly with the property.', 'ព័ត៌មានធ្វើដំណើរនេះជាគំរូ ហើយគួរបញ្ជាក់ជាមួយរីសតដោយផ្ទាល់។'),
    policyNotes: [
      pair('Sample property information only; policies have not been verified.', 'ព័ត៌មានរីសតនេះជាគំរូ ហើយគោលការណ៍មិនទាន់បានផ្ទៀងផ្ទាត់ទេ។'),
      pair('Illustrative prices are in USD per night. Availability has not been checked.', 'តម្លៃជាគំរូគិតជា USD ក្នុងមួយយប់។ មិនទាន់បានពិនិត្យបន្ទប់ទំនេរទេ។'),
    ],
    gallery,
    amenitiesByGroup: [
      { group: pair('Comfort', 'ផាសុកភាព'), items: resort.topAmenities },
      { group: pair('Around the stay', 'តំបន់ជុំវិញ'), items: [pair('Cambodian setting', 'បរិយាកាសកម្ពុជា'), pair('Sample property details', 'ព័ត៌មានរីសតគំរូ')] },
    ],
    rooms: resort.roomSamples ?? [
      room('garden-terrace', pair('Garden Terrace Room', 'បន្ទប់រានហាលសួនច្បារ'), pair('A sample room with a private outdoor sitting area.', 'បន្ទប់គំរូមានកន្លែងអង្គុយខាងក្រៅឯកជន។'), 2, 38, Math.max(55, Math.round(resort.nightlyPriceUsd * 0.72)), photo('promise')),
      room('deluxe-suite', pair('Deluxe View Suite', 'បន្ទប់ស្វីតទេសភាពពិសេស'), pair('A larger sample room with a calm view and lounge space.', 'បន្ទប់គំរូទំហំធំជាង មានទេសភាពស្ងប់ស្ងាត់ និងកន្លែងសម្រាក។'), 3, 56, resort.nightlyPriceUsd, destinationPhoto),
    ],
  };
}

@Injectable({ providedIn: 'root' })
export class MockMarketplaceService {
  readonly destinations = destinations;
  readonly categories = categories;
  readonly demoCategories = signal<string[]>(readDemoState().categories);
  readonly resorts = publicStays(samples);
  readonly listingDestinations = [...destinations, place('koh-kong',pair('Koh Kong','កោះកុង'),pair('Coastal wilderness','ព្រៃធម្មជាតិតាមឆ្នេរ'),pair('Rainforest rivers & quiet shores','ព្រៃភ្លៀង មាត់ព្រែក និងឆ្នេរស្ងប់ស្ងាត់'),6,'canopy',pair('Rainforest lodge in Koh Kong','ផ្ទះស្នាក់ក្បែរព្រៃភ្លៀងនៅកោះកុង'))];
  get resortDetails(): ResortDetail[] { return this.listingResorts.map(detailFor); }
  readonly saved = signal(new Set<string>(readDemoState().saved));
  readonly managedResorts = signal<ListingResort[]>((() => {
    const base = [...extended, ...ownerReviewSeeds].map((item) => ({
      ...item,
      ownerEmail: ['song-saa', 'praek', 'river-palm-demo', 'forest-edge-demo'].includes(item.slug) ? 'owner@resortescape.demo' : item.slug === 'old-market-demo' ? 'owner-two@resortescape.demo' : item.ownerEmail,
    }));
    const persisted = readDemoState().resorts;
    const byId = new Map(persisted.map((item) => [item.id, item]));
    return [...base.map((item) => byId.get(item.id) ?? item), ...persisted.filter((item) => !base.some((baseItem) => baseItem.id === item.id))];
  })());

  get listingResorts(): ListingResort[] { return this.managedResorts().filter((resort) => resort.status === 'APPROVED'); }
  get allManagedResorts(): ListingResort[] { return this.managedResorts(); }
  get pendingResorts(): ListingResort[] { return this.managedResorts().filter((resort) => resort.status === 'PENDING_APPROVAL'); }

  detailBySlug(slug: string, includeUnpublished = false): ResortDetail | undefined {
    const resort = this.managedResorts().find((item) => item.slug === slug);
    if (!resort || (!includeUnpublished && resort.status !== 'APPROVED')) return undefined;
    return detailFor(resort);
  }

  saveOwnerResort(name: string, nightlyUsd: number, roomName: string, maxGuests: number, existingSlug?: string, ownerEmail = 'owner@resortescape.demo'): ListingResort | null {
    const cleanName = name.trim();
    if (!cleanName || !roomName.trim() || !Number.isFinite(nightlyUsd) || nightlyUsd < 1) return null;
    const slug = existingSlug ?? `${cleanName.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'sample-stay'}-${Date.now().toString(36)}`;
    const old = this.managedResorts().find((resort) => resort.slug === slug);
    const roomSample: RoomTypeSample = {
      id: `${slug}-owner-room`, slug: 'owner-room', name: pair(roomName.trim(), `បន្ទប់គំរូ · ${roomName.trim()}`),
      description: pair('A locally managed sample room type.', 'ប្រភេទបន្ទប់គំរូដែលគ្រប់គ្រងក្នុងកម្មវិធីនេះ។'),
      maxGuests, bedLabel: pair('King bed', 'គ្រែធំ'), areaSqm: 42, sampleNightlyUsd: Math.round(nightlyUsd),
      amenities: [breakfast, pair('Private terrace', 'រានហាលឯកជន')], imageUrl: photo('promise'), imageAlt: pair(`${roomName} sample room`, `បន្ទប់គំរូ ${roomName}`),
    };
    const resort: ListingResort = old ? {
      ...old, ownerEmail: old.ownerEmail ?? ownerEmail, name: pair(cleanName, `រីសតគំរូ · ${cleanName}`), nightlyPriceUsd: Math.round(nightlyUsd), status: 'PENDING_APPROVAL', roomSamples: [roomSample],
    } : {
      id: `owner-${slug}`, ownerEmail, slug, destinationSlug: 'kampot', destinationName: pair('Kampot', 'កំពត'),
      name: pair(cleanName, `រីសតគំរូ · ${cleanName}`), imageUrl: photo('kampot'), imageAlt: pair(`${cleanName} sample resort`, `រីសតគំរូ ${cleanName}`),
      categories: ['riverside'], topAmenities: [pair('Garden', 'សួនច្បារ'), pair('Breakfast', 'អាហារព្រឹក')],
      amenityKeys: ['garden', 'breakfast'], fixtureOrder: this.managedResorts().length, roomSamples: [roomSample],
      nightlyPriceUsd: Math.round(nightlyUsd), rating: 0, reviewCount: 0, status: 'PENDING_APPROVAL', paymentMode: 'PAY_AT_PROPERTY',
    };
    if (old) this.managedResorts.update((items) => items.map((item) => item.id === old.id ? resort : item));
    else this.managedResorts.update((items) => [...items, resort]);
    this.persistResorts();
    return resort;
  }

  saveOwnerRoomSample(resortSlug: string, roomName: string, nightlyUsd: number, maxGuests: number, existingRoomId?: string): RoomTypeSample | null {
    const resort = this.managedResorts().find((item) => item.slug === resortSlug);
    const cleanName = roomName.trim();
    if (!resort || !cleanName || !Number.isFinite(nightlyUsd) || nightlyUsd < 1 || !Number.isFinite(maxGuests) || maxGuests < 1 || maxGuests > 8) return null;
    const slug = cleanName.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'sample-room';
    const roomId = existingRoomId ?? `${resort.slug}-${slug}`;
    const room: RoomTypeSample = {
      id: roomId, slug: existingRoomId ? (resort.roomSamples ?? []).find((item) => item.id === existingRoomId)?.slug ?? slug : slug,
      name: pair(cleanName, `បន្ទប់គំរូ · ${cleanName}`),
      description: pair('A locally managed sample room type.', 'ប្រភេទបន្ទប់គំរូដែលគ្រប់គ្រងក្នុងកម្មវិធីនេះ។'),
      maxGuests: Math.floor(maxGuests), bedLabel: pair('King bed', 'គ្រែធំ'), areaSqm: 42,
      sampleNightlyUsd: Math.round(nightlyUsd), amenities: [breakfast, pair('Private terrace', 'រានហាលឯកជន')],
      imageUrl: photo('promise'), imageAlt: pair(`${cleanName} sample room`, `បន្ទប់គំរូ ${cleanName}`),
    };
    const rooms = resort.roomSamples ? [...resort.roomSamples] : detailFor(resort).rooms;
    const index = rooms.findIndex((item) => item.id === roomId);
    if (index < 0) rooms.push(room); else rooms[index] = room;
    this.managedResorts.update((items) => items.map((item) => item.slug === resortSlug
      ? { ...item, roomSamples: rooms, nightlyPriceUsd: Math.min(...rooms.map((sample) => sample.sampleNightlyUsd)), status: item.status === 'APPROVED' ? 'PENDING_APPROVAL' : item.status }
      : item));
    this.persistResorts();
    return room;
  }

  decideResort(slug: string, decision: 'APPROVED' | 'REJECTED') {
    this.managedResorts.update((items) => items.map((item) => item.slug === slug ? { ...item, status: decision } : item));
    this.persistResorts();
  }

  toggle(id: string) {
    const next = new Set(this.saved());
    if (next.has(id)) next.delete(id);
    else next.add(id);
    this.saved.set(next);
    updateDemoState({ saved: [...next] });
  }

  private persistResorts() {
    updateDemoState({ resorts: this.managedResorts() });
  }

  syncCategories(next: string[]) { this.demoCategories.set([...next]); updateDemoState({ categories: [...next] }); }
}
