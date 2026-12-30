import type { Listing, Thread } from './types';

/** One conversation per listing and neighbour who asked about it. */
export function threadIdFor(listingId: string, askerId: string): string {
  return `${listingId}__${askerId}`;
}

/** Which side of a conversation a user is on, or null when they aren't in it. */
export function threadRole(
  thread: Thread,
  userId: string,
  listing: Listing | undefined,
): 'asker' | 'giver' | null {
  if (!listing) return null;
  if (listing.giverId === userId) return 'giver';
  if (thread.askerId === userId) return 'asker';
  return null;
}

export function otherUserIdFor(thread: Thread, listing: Listing, userId: string): string {
  return listing.giverId === userId ? thread.askerId : listing.giverId;
}
