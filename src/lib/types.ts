export type DealType = 'free' | 'sale' | 'swap';

export type ListingStatus = 'active' | 'pending' | 'reserved' | 'given' | 'expired' | 'ended' | 'rehomed';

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
  city: string;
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
  /** Free-form tags picked when posting, e.g. Furniture, Repairable, Vintage. */
  tags?: string[];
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

/** Private seller-side numbers: page visits and taps on the ask button. */
export interface ListingStats {
  views: number;
  clicks: number;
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

/** A conversation is one listing plus the neighbour who asked about it. */
export interface Thread {
  id: string;
  listingId: string;
  askerId: string;
  createdAt: number;
  updatedAt: number;
}

export interface Message {
  id: string;
  threadId: string;
  senderId: string;
  body: string;
  createdAt: number;
}

export interface Category {
  id: CategoryId;
  label: string;
  shortLabel: string;
}
