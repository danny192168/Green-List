import type { Category, ListingStats, MockUser, SeedListing } from './types';
import { DAY, HOUR, MINUTE } from './time';

export const CITY_NAME = 'Baguio';
export const CITY_LABEL = 'Baguio, Benguet';

/** Cities and towns on the board. Baguio is the default. */
export const CITIES = ['Baguio', 'La Trinidad', 'Itogon', 'Tuba'] as const;
export type City = (typeof CITIES)[number];

/** Barangays and places people can pick from, or type their own. */
export const AREAS_BY_CITY: Record<City, readonly string[]> = {
  Baguio: [
    'Trancoville',
    'Session Road',
    'Mines View',
    'Aurora Hill',
    'Camp John Hay',
    'Scout Barrio',
    'Upper General Luna',
  ],
  'La Trinidad': ['Poblacion', 'Balili', 'Betag', 'Puguis'],
  Itogon: ['Poblacion', 'Tuding', 'Ucab'],
  Tuba: ['Poblacion', 'Camp 4', 'Twin Peaks'],
};

export const AREAS = AREAS_BY_CITY.Baguio;

/** The shorter set the landing page shows as quick links. */
export const POST_CONDITIONS = [
  'New',
  'Like new',
  'Good',
  'Fair',
  'Needs repair',
] as const;

export const TAG_SUGGESTIONS = [
  'Furniture',
  'Electronics',
  'Home & kitchen',
  'Books & media',
  'Clothing',
  'Outdoors',
  'Hobbies',
  'Repairable',
  'Vintage',
  'Kids',
  'Moving',
  'Bundle',
  'Lighting',
  'Decor',
  'Kitchen',
  'Tools',
  'Plants',
  'Sports',
] as const;

/** How many tags one listing can carry, and how long a typed tag can be. */
export const MAX_TAGS = 8;
export const MAX_TAG_LENGTH = 20;

/**
 * Demo view and click counts for the seeded listings, so the owner's
 * numbers have something to show before anyone visits in this browser.
 * Listings posted in the app start at zero.
 */
export const SEED_LISTING_STATS: Record<string, ListingStats> = {
  'emerald-sofa': { views: 86, clicks: 9 },
  'noise-cancelling-headphones': { views: 64, clicks: 8 },
  'polaroid-onestep2': { views: 52, clicks: 7 },
  'blue-stoneware': { views: 41, clicks: 5 },
  'mustard-chair': { views: 37, clicks: 4 },
  'ceramic-canisters': { views: 29, clicks: 3 },
  'design-books': { views: 22, clicks: 2 },
  'pendant-lamp': { views: 34, clicks: 3 },
  'steel-road-bike': { views: 96, clicks: 12 },
  'shell-chair': { views: 27, clicks: 2 },
  'painted-stool': { views: 45, clicks: 6 },
  'knitwear-bundle': { views: 39, clicks: 5 },
  'smartwatch': { views: 58, clicks: 7 },
  'grey-metal-lamp': { views: 33, clicks: 4 },
};

export const LANDING_AREAS = [
  'Trancoville',
  'Session Road',
  'Mines View',
  'Aurora Hill',
  'Camp John Hay',
] as const;

/** Every area across every city, in a stable order. */
export const ALL_AREAS: readonly string[] = Array.from(
  new Set(Object.values(AREAS_BY_CITY).flat()),
);

export function areasForCity(city: string | null): readonly string[] {
  if (city && city in AREAS_BY_CITY) return AREAS_BY_CITY[city as City];
  return ALL_AREAS;
}

export const USERS: MockUser[] = [
  {
    id: 'maya',
    name: 'Maya Chen',
    shortName: 'Maya',
    initials: 'MC',
    city: 'Baguio',
    area: 'Trancoville',
    replyTime: 'Usually replies within a day',
    bio: 'Slowly clearing out the spare room. Porch pickups welcome.',
    tone: 'marker',
  },
  {
    id: 'jonah',
    name: 'Jonah Reyes',
    shortName: 'Jonah',
    initials: 'JR',
    city: 'Baguio',
    area: 'Session Road',
    replyTime: 'Usually replies in the evening',
    bio: 'Trying to keep fewer things and fix more of what I keep.',
    tone: 'coral',
  },
  {
    id: 'priya',
    name: 'Priya Shah',
    shortName: 'Priya',
    initials: 'PS',
    city: 'Baguio',
    area: 'Mines View',
    replyTime: 'Usually replies within a few hours',
    bio: 'Downsizing after a move. Everything needs to go by the weekend.',
    tone: 'ink',
  },
];

export const CATEGORIES: Category[] = [
  { id: 'furniture', label: 'Furniture', shortLabel: 'Furniture' },
  { id: 'electronics', label: 'Electronics', shortLabel: 'Electronics' },
  { id: 'home', label: 'Home & kitchen', shortLabel: 'Home' },
  { id: 'books', label: 'Books & media', shortLabel: 'Books' },
  { id: 'clothing', label: 'Clothing', shortLabel: 'Clothing' },
  { id: 'outdoors', label: 'Outdoors', shortLabel: 'Outdoors' },
  { id: 'hobbies', label: 'Hobbies', shortLabel: 'Hobbies' },
];

export const SEED_LISTINGS: SeedListing[] = [
  {
    id: 'emerald-sofa',
    title: 'Emerald velvet sofa',
    description:
      "Three-seater in emerald green with solid wooden legs. It's comfortable, the frame is solid, and the cushions still have plenty of life. There's one small mark on the back that you'd never see against a wall. We're rearranging the living room and simply don't have space for it. Free to anyone who can collect this evening. Bring a friend and a van.",
    category: 'furniture',
    condition: 'Good, one small mark on the back',
    tags: ['Furniture', 'Living room', 'Free'],
    dealType: 'free',
    area: 'Mines View',
    city: CITY_NAME,
    pickupNote:
      'Porch pickup in Mines View. I can help you load it if you bring someone with you.',
    giverId: 'priya',
    photos: [
      {
        src: '/photos/sofa.jpg',
        alt: 'An emerald green three-seater sofa with wooden legs against a pale wall.',
      },
      {
        src: '/photos/sofa-2.jpg',
        alt: 'A closer view of the emerald sofa cushions and armrest.',
      },
      {
        src: '/photos/sofa-3.jpg',
        alt: 'The emerald sofa seen from a slightly higher angle.',
      },
    ],
    createdAtMin: 150,
    endsInMin: 300,
    status: 'active',
  },
  {
    id: 'noise-cancelling-headphones',
    title: 'Noise-cancelling over-ear headphones',
    description:
      'Over-ear noise-cancelling headphones in black. I bought them for commuting and then started working from home, so they have maybe ten hours of use. No scuffs. Comes with the case, charging cable, and original box. Cash or GCash when you pick them up.',
    category: 'electronics',
    condition: 'Like new, box and cable included',
    tags: ['Electronics', 'Audio', 'Like new'],
    dealType: 'sale',
    price: 2800,
    area: 'Session Road',
    city: CITY_NAME,
    pickupNote: 'Session Road, near Burnham Park. Weekday evenings or Saturday morning.',
    giverId: 'jonah',
    photos: [
      {
        src: '/photos/headphones.jpg',
        alt: 'Black over-ear headphones lying flat on a bright yellow background.',
      },
    ],
    createdAtMin: 1180,
    endsInMin: 38,
    status: 'active',
  },
  {
    id: 'polaroid-onestep2',
    title: 'Polaroid OneStep 2 instant camera',
    description:
      "My first instant camera, finally passing it on. The body is in good shape with a few small scuffs, and it works exactly as it should. Takes i-Type and 600 film. It comes with the original box, a charging cable, and two unopened packs of film I never got around to using. I shot a pack through it last month and the flash and exposure were spot on. It's a fun thing to learn instant photography on; I just shoot digital now.",
    category: 'hobbies',
    condition: 'Good, light scuffs, everything works',
    tags: ['Electronics', 'Cameras', 'Hobby'],
    dealType: 'sale',
    price: 2500,
    area: 'Trancoville',
    city: CITY_NAME,
    pickupNote: 'Porch pickup in Trancoville. I can leave it in the cabinet by the door.',
    giverId: 'maya',
    photos: [
      {
        src: '/photos/polaroid.jpg',
        alt: 'A white and black Polaroid OneStep 2 instant camera resting on a pale table.',
      },
      {
        src: '/photos/polaroid-2.jpg',
        alt: 'A closer view of the Polaroid camera body and lens.',
      },
    ],
    createdAtMin: 2880,
    endsInMin: 2 * 1440 + 5 * 60,
    status: 'active',
  },
  {
    id: 'blue-stoneware',
    title: 'Blue stoneware plates & bowls',
    description:
      "A service for four in a soft blue glaze: four dinner plates, four side plates, and four bowls. Dishwasher and microwave safe. We switched to a smaller set before the holidays and these have been stacked in the cupboard ever since. They're a little too nice to keep unused.",
    category: 'home',
    condition: 'Like new, no chips or scratches',
    tags: ['Home & kitchen', 'Ceramics', 'Dishware'],
    dealType: 'free',
    area: 'Mines View',
    city: CITY_NAME,
    pickupNote: 'Mines View, a short walk from the ridge. Easy to collect from the front porch.',
    giverId: 'priya',
    photos: [
      {
        src: '/photos/plates.jpg',
        alt: 'A stack of pale blue stoneware plates and bowls on a wooden table.',
      },
    ],
    createdAtMin: 1800,
    endsInMin: -120,
    graceEndsInMin: 22 * 60,
    status: 'active',
  },
  {
    id: 'mustard-chair',
    title: 'Mustard reading chair',
    description:
      "A low armchair in mustard yellow. The frame is solid and the cushion is still springy. The fabric has a little wear on the arms, which is why I'm pricing it low. It's been in our spare room for two years and has mostly held laundry, honestly. It deserves a better spot.",
    category: 'furniture',
    condition: 'Good, solid frame, light wear on the arms',
    tags: ['Furniture', 'Living room', 'Vintage'],
    dealType: 'sale',
    price: 1200,
    area: 'Session Road',
    city: CITY_NAME,
    pickupNote: 'Session Road. It fits in the back of a hatchback with the seats down.',
    giverId: 'jonah',
    photos: [
      {
        src: '/photos/mustard-chair.jpg',
        alt: 'A mustard yellow armchair in a bright room with a framed print on the wall.',
      },
      {
        src: '/photos/mustard-chair-2.jpg',
        alt: 'A closer view of the mustard reading chair and its cushion.',
      },
    ],
    createdAtMin: 240,
    endsInMin: 19 * 60,
    status: 'active',
  },
  {
    id: 'ceramic-canisters',
    title: 'Ceramic kitchen canisters (set of 3)',
    description:
      "Three stoneware canisters with wooden lids: one tall and two shorter ones. The tallest is about 20cm. Airtight enough for coffee, flour, or oats. They don't fit the shelves in our new kitchen, so I'd love to swap them for a healthy houseplant or a small bookshelf.",
    category: 'home',
    condition: 'Very good, no chips or cracks',
    tags: ['Home & kitchen', 'Storage', 'Kitchen'],
    dealType: 'swap',
    swapFor: 'a healthy houseplant or a small bookshelf',
    area: 'Trancoville',
    city: CITY_NAME,
    pickupNote: 'Trancoville, a few minutes from the barangay hall. Weekday evenings work best.',
    giverId: 'maya',
    photos: [
      {
        src: '/photos/canisters.jpg',
        alt: 'Three natural ceramic canisters with wooden lids in different heights.',
      },
      {
        src: '/photos/canisters-2.jpg',
        alt: 'A second view of the three ceramic kitchen canisters.',
      },
    ],
    createdAtMin: 1380,
    endsInMin: 2 * 1440 + 2 * 60,
    status: 'active',
  },
  {
    id: 'design-books',
    title: 'Six design and business books',
    description:
      "A starter shelf for someone running a small studio or shop: The Design of Everyday Things, Building a StoryBrand, The Lean Startup, The Corporate Startup, and two more on creative practice. A couple have pencil notes in the margins and one has a folded corner. All readable, none falling apart.",
    category: 'books',
    condition: 'Good, light pencil notes in two books',
    tags: ['Books & media', 'Design', 'Business'],
    dealType: 'sale',
    price: 500,
    area: 'Camp John Hay',
    city: CITY_NAME,
    pickupNote: 'Camp John Hay. Can leave them at the gatehouse for an easy pickup.',
    giverId: 'maya',
    photos: [
      {
        src: '/photos/books.jpg',
        alt: 'A hand balancing a stack of six books against a pale background.',
      },
    ],
    createdAtMin: 2880,
    endsInMin: 3 * 1440 + 6 * 60,
    status: 'active',
  },
  {
    id: 'pendant-lamp',
    title: 'White cone pendant lamp',
    description:
      'A matte white cone pendant lamp on a white cord. We fitted it once, decided it was too low for our ceiling, and took it back down. It has been in its box since. Takes a standard bulb; bulb not included.',
    category: 'home',
    condition: 'Like new, fitted once',
    tags: ['Home & kitchen', 'Lighting'],
    dealType: 'sale',
    price: 600,
    area: 'Aurora Hill',
    city: CITY_NAME,
    pickupNote: 'Aurora Hill. Porch pickup any afternoon this week.',
    giverId: 'priya',
    photos: [
      {
        src: '/photos/pendant-lamp.jpg',
        alt: 'A white cone-shaped pendant lamp hanging against a teal wall.',
      },
    ],
    createdAtMin: 1440,
    endsInMin: 3 * 1440 + 8 * 60,
    status: 'active',
  },
  {
    id: 'steel-road-bike',
    title: 'Vintage steel road bike, 56cm',
    description:
      "Built up from an old steel frame two winters ago. Rides well around town and holds its speed on longer weekend rides. I've switched to a cargo bike and this has been hanging in the hallway since. New tyres and brake pads last month. The frame is 56cm; I'm 5'10\" and it fits me well. Cash on collection from Session Road.",
    category: 'outdoors',
    condition: 'Good, recently tuned, new tyres',
    tags: ['Outdoors', 'Bicycle', 'Sports'],
    dealType: 'sale',
    price: 6500,
    area: 'Session Road',
    city: CITY_NAME,
    pickupNote: 'Session Road. Meet by the post office, or collect from the porch.',
    giverId: 'jonah',
    photos: [
      {
        src: '/photos/road-bike.jpg',
        alt: 'A steel-framed road bike leaning against a dark wall.',
      },
    ],
    createdAtMin: 420,
    endsInMin: 4 * 1440 + 3 * 60,
    status: 'active',
  },
  {
    id: 'shell-chair',
    title: 'Black moulded shell chair',
    description:
      "One black moulded shell chair with wooden legs. It's sturdy and comfortable for a dining table or a desk. There's a tiny scuff near the base that doesn't show when it's pushed in. Open to a small bookshelf or a few good paperbacks in return.",
    category: 'furniture',
    condition: 'Very good, one tiny scuff on the base',
    tags: ['Furniture', 'Vintage', 'Living room'],
    dealType: 'swap',
    swapFor: 'a small bookshelf or a few good paperbacks',
    area: 'Aurora Hill',
    city: CITY_NAME,
    pickupNote: 'Aurora Hill, near the covered court. Can help carry it to your car.',
    giverId: 'priya',
    photos: [
      {
        src: '/photos/shell-chair.jpg',
        alt: 'A black moulded shell chair with wooden legs against a teal background.',
      },
    ],
    createdAtMin: 360,
    endsInMin: 5 * 1440 + 60,
    status: 'active',
  },
  {
    id: 'painted-stool',
    title: 'Painted wooden stool',
    description:
      'A simple white wooden stool, 45cm tall. Sturdy enough to stand on and light enough to move around the kitchen. The paint is chipped in a couple of places, which I think gives it character. Free to a good home; it owes us nothing.',
    category: 'furniture',
    condition: 'Good, paint chipped in a couple of places',
    tags: ['Furniture', 'Handmade', 'Free'],
    dealType: 'free',
    area: 'Trancoville',
    city: CITY_NAME,
    pickupNote: 'Trancoville. I can leave it on the front porch any day this week.',
    giverId: 'maya',
    photos: [
      {
        src: '/photos/stool.jpg',
        alt: 'A tall white painted wooden stool against a pale blue wall.',
      },
      {
        src: '/photos/stool-2.jpg',
        alt: 'A second angle of the painted wooden stool.',
      },
    ],
    createdAtMin: 180,
    endsInMin: null,
    status: 'active',
  },
  {
    id: 'knitwear-bundle',
    title: 'Bundle of wool jumpers, size M/L',
    description:
      "Six jumpers and cardigans in cream, oatmeal, brown, and grey. Mostly lambswool and merino, all size M or a relaxed L. Everything has been washed. I've shrunk my wardrobe and these deserve to be worn properly. Take the whole bundle or pick a couple.",
    category: 'clothing',
    condition: 'Good, gently worn, all washed',
    tags: ['Clothing', 'Winter', 'Bundle'],
    dealType: 'free',
    area: 'Scout Barrio',
    city: CITY_NAME,
    pickupNote: 'Scout Barrio. Porch pickup near the main road, easy to find.',
    giverId: 'jonah',
    photos: [
      {
        src: '/photos/knitwear.jpg',
        alt: 'Neutral cream, beige, and brown knitwear hanging on a wooden rail.',
      },
    ],
    createdAtMin: 420,
    endsInMin: null,
    status: 'active',
  },
  {
    id: 'smartwatch',
    title: 'Round smartwatch with a spare strap',
    description:
      'Round silver smartwatch with a pale silicone strap and a spare strap in the box. Battery still lasts about a day. There is a small scratch on the bezel, shown in the photo. Resetting to factory settings before handoff.',
    category: 'electronics',
    condition: 'Good, small scratch on the bezel',
    tags: ['Electronics', 'Wearables'],
    dealType: 'sale',
    price: 3200,
    area: 'Mines View',
    city: CITY_NAME,
    pickupNote: 'Mines View. Porch pickup or meet near the viewpoint.',
    giverId: 'priya',
    photos: [
      {
        src: '/photos/smartwatch.jpg',
        alt: 'A round silver smartwatch with a pale strap, shown from the front and the back.',
      },
    ],
    createdAtMin: 1200,
    endsInMin: 10 * 60,
    status: 'reserved',
    reservedForUserId: 'maya',
  },
  {
    id: 'grey-metal-lamp',
    title: 'Grey metal lamp with adjustable neck',
    description:
      'A slim grey metal lamp with an adjustable neck. The switch is a little stiff but it works. Bulb included.',
    category: 'home',
    condition: 'Good, switch is a little stiff',
    tags: ['Home & kitchen', 'Lighting', 'Repairable'],
    dealType: 'free',
    area: 'Upper General Luna',
    city: CITY_NAME,
    pickupNote: 'Upper General Luna. Porch pickup.',
    giverId: 'maya',
    photos: [
      {
        src: '/photos/floor-lamp.jpg',
        alt: 'A slim grey metal lamp with a bent adjustable neck against a pale wall.',
      },
    ],
    createdAtMin: 5 * 1440,
    endsInMin: -26 * 60,
    status: 'expired',
  },
];

/** Relative offsets made available to later screens that exercise every state. */
export const MOCK_CLOCK_HINTS = {
  endingSoon: 5 * HOUR + 10 * MINUTE,
  lastCall: 38 * MINUTE,
  grace: 22 * HOUR,
  scheduled: 3 * DAY,
};
