export type DealType = 'free' | 'sale' | 'swap';

export type ListingStatus = 'active' | 'reserved' | 'expired' | 'ended' | 'rehomed';

export type CategoryId =
  | 'furniture'
  | 'electronics'
  | 'home'
  | 'books'
  | 'clothing'
  | 'outdoors'
  | 'hobbies';

export interface Photo {
  src: string;
  alt: string;
}

export interface MockUser {
  id: string;
  name: string;
  shortName: string;
  initials: string;
  area: string;
  replyTime: string;
  bio: string;
  tone: 'marker' | 'coral' | 'ink';
}

export interface SeedListing {
  id: string;
  title: string;
  description: string;
  category: CategoryId;
  condition: string;
  dealType: DealType;
  price?: number;
  swapFor?: string;
  area: string;
  city: string;
  pickupNote: string;
  giverId: string;
  photos: Photo[];
  /** Minutes before the demo's start time. */
  createdAtMin: number;
  /** Minutes from the demo's start time. Negative means the deadline has passed. */
  endsInMin: number | null;
  /** Set only when the one-time grace day has already been triggered. */
  graceEndsInMin?: number | null;
  status: ListingStatus;
  reservedForUserId?: string;
}

export interface Listing
  extends Omit<SeedListing, 'createdAtMin' | 'endsInMin' | 'graceEndsInMin'> {
  createdAt: number;
  endsAt: number | null;
  graceEndsAt: number | null;
}

export type ClaimKind = 'claim' | 'offer' | 'swap';

export interface Claim {
  id: string;
  listingId: string;
  fromUserId: string;
  kind: ClaimKind;
  amount?: number;
  swapOffer?: string;
  message: string;
  createdAt: number;
}

export interface Category {
  id: CategoryId;
  label: string;
  shortLabel: string;
}
