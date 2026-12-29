import { CATEGORIES, USERS } from './mock-data';
import type { Listing, MockUser } from './types';

export function giverFor(listing: Listing): MockUser {
  return USERS.find((user) => user.id === listing.giverId) ?? USERS[0];
}

export function categoryLabel(listing: Listing): string {
  return CATEGORIES.find((category) => category.id === listing.category)?.label ?? '';
}

/** A short, plain description of the deal for ticket metadata and dialogs. */
export function dealPhrase(listing: Listing): string {
  if (listing.dealType === 'free') return 'Free';
  if (listing.dealType === 'sale') return `$${listing.price ?? 0}`;
  return 'Swap';
}
