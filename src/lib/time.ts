import type { Claim, ClaimKind, Listing } from './types';

export const MINUTE = 60_000;
export const HOUR = 60 * MINUTE;
export const DAY = 24 * HOUR;

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WEEKDAYS_LONG = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];
const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export type TimingKind =
  | 'none'
  | 'scheduled'
  | 'endingSoon'
  | 'lastCall'
  | 'grace'
  | 'graceLastCall'
  | 'expired'
  | 'closed';

export interface Timing {
  kind: TimingKind;
  endsAt: number | null;
  effectiveEndsAt: number | null;
  msLeft: number | null;
  inGrace: boolean;
}

export function getTiming(listing: Listing, now: number): Timing {
  if (listing.status !== 'active') {
    return {
      kind: 'closed',
      endsAt: listing.endsAt,
      effectiveEndsAt: listing.endsAt,
      msLeft: null,
      inGrace: false,
    };
  }

  if (listing.endsAt == null) {
    return { kind: 'none', endsAt: null, effectiveEndsAt: null, msLeft: null, inGrace: false };
  }

  const graceActive =
    listing.graceEndsAt != null && listing.graceEndsAt > listing.endsAt && now >= listing.endsAt;
  const effectiveEndsAt = graceActive ? listing.graceEndsAt : listing.endsAt;
  const msLeft = effectiveEndsAt! - now;

  if (msLeft <= 0) {
    return { kind: 'expired', endsAt: listing.endsAt, effectiveEndsAt, msLeft: 0, inGrace: false };
  }

  if (msLeft <= HOUR) {
    return {
      kind: graceActive ? 'graceLastCall' : 'lastCall',
      endsAt: listing.endsAt,
      effectiveEndsAt,
      msLeft,
      inGrace: graceActive,
    };
  }

  if (graceActive) {
    return {
      kind: 'grace',
      endsAt: listing.endsAt,
      effectiveEndsAt,
      msLeft,
      inGrace: true,
    };
  }

  if (msLeft <= DAY) {
    return {
      kind: 'endingSoon',
      endsAt: listing.endsAt,
      effectiveEndsAt,
      msLeft,
      inGrace: false,
    };
  }

  return {
    kind: 'scheduled',
    endsAt: listing.endsAt,
    effectiveEndsAt,
    msLeft,
    inGrace: false,
  };
}

export function isEndingSoon(kind: TimingKind): boolean {
  return (
    kind === 'endingSoon' ||
    kind === 'lastCall' ||
    kind === 'grace' ||
    kind === 'graceLastCall'
  );
}

export function isPubliclyListed(listing: Listing, now: number): boolean {
  // Pending listings stay visible with a "Pending" label, and their clock is paused.
  if (listing.status === 'pending') return true;
  const timing = getTiming(listing, now);
  return timing.kind !== 'expired' && timing.kind !== 'closed';
}

export function formatTimeLeft(ms: number): string {
  const safe = Math.max(1, ms);
  if (safe >= DAY) {
    const days = Math.floor(safe / DAY);
    return days === 1 ? '1 day' : `${days} days`;
  }
  if (safe >= HOUR) {
    const hours = Math.max(1, Math.floor(safe / HOUR));
    return hours === 1 ? '1 hour' : `${hours} hours`;
  }
  const minutes = Math.max(1, Math.ceil(safe / MINUTE));
  return minutes === 1 ? '1 minute' : `${minutes} minutes`;
}

export function clockTime(ts: number): string {
  const d = new Date(ts);
  const hours24 = d.getHours();
  const hours = hours24 % 12 || 12;
  const minutes = String(d.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes} ${hours24 >= 12 ? 'pm' : 'am'}`;
}

export function exactEnd(ts: number): string {
  const d = new Date(ts);
  return `${WEEKDAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} at ${clockTime(ts)}`;
}

export function fullDate(ts: number): string {
  const d = new Date(ts);
  return `${WEEKDAYS_LONG[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

/**
 * "tonight at 6:30 pm", "tomorrow at 9:00 am", "on Fri at 5:00 pm".
 * Used in the listing's deadline banner and the posting summary ahead.
 */
export function relativeEndPhrase(ts: number, now: number): string {
  const target = new Date(ts);
  const today = new Date(now);
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  const startOfTarget = new Date(
    target.getFullYear(),
    target.getMonth(),
    target.getDate(),
  ).getTime();
  const dayDiff = Math.round((startOfTarget - startOfToday) / DAY);
  const time = clockTime(ts);

  if (dayDiff === 0) {
    const evening = target.getHours() >= 17 || target.getHours() < 4;
    return `${evening ? 'tonight' : 'today'} at ${time}`;
  }
  if (dayDiff === 1) {
    return `tomorrow at ${time}`;
  }
  if (dayDiff > 1 && dayDiff < 7) {
    return `on ${WEEKDAYS_LONG[target.getDay()]} at ${time}`;
  }
  return `on ${WEEKDAYS[target.getDay()]} ${target.getDate()} ${MONTHS[target.getMonth()]} at ${time}`;
}

/** The short line printed on coral deadline strips across cards and shelves. */
export function deadlineFlag(timing: Timing): string | null {
  if (timing.msLeft == null || !isEndingSoon(timing.kind)) return null;
  const left = formatTimeLeft(timing.msLeft);

  switch (timing.kind) {
    case 'lastCall':
      return `Last call · ends in ${left}`;
    case 'endingSoon':
      return `Ending soon · ends in ${left}`;
    case 'grace':
      return `Extra day added · ends in ${left}`;
    case 'graceLastCall':
      return `Last call · extra day, ${left} left`;
    default:
      return null;
  }
}

/** Short version of the card pill so it fits narrow 2-column phone cards. */
export function deadlineShortFlag(timing: Timing): string | null {
  if (timing.msLeft == null || !isEndingSoon(timing.kind)) return null;
  const safe = Math.max(1, timing.msLeft);
  const left =
    safe >= HOUR ? `${Math.max(1, Math.floor(safe / HOUR))}h` : `${Math.max(1, Math.ceil(safe / MINUTE))}m`;
  switch (timing.kind) {
    case 'lastCall':
      return `Last call · ${left} left`;
    case 'endingSoon':
      return `${left} left`;
    case 'grace':
      return `Extra day · ${left} left`;
    case 'graceLastCall':
      return `Last call · ${left} left`;
    default:
      return null;
  }
}

/** The full sentence used in the listing's deadline banner. */
export function deadlineBanner(timing: Timing, now: number, isGiver: boolean): string | null {
  if (timing.effectiveEndsAt == null) return null;

  switch (timing.kind) {
    case 'endingSoon':
      return `Ends ${relativeEndPhrase(timing.effectiveEndsAt, now)}. Still up for grabs if you want it.`;
    case 'lastCall':
      return `Last call. Ends ${relativeEndPhrase(timing.effectiveEndsAt, now)}, with ${formatTimeLeft(
        timing.msLeft!,
      )} left.`;
    case 'grace':
      return isGiver
        ? `Extra 24 hours added because someone's waiting on your reply. It now ends ${relativeEndPhrase(
            timing.effectiveEndsAt,
            now,
          )}.`
        : `An extra day was added. It now ends ${relativeEndPhrase(
            timing.effectiveEndsAt,
            now,
          )}.`;
    case 'graceLastCall':
      return isGiver
        ? `Extra 24 hours added because someone's waiting on your reply. Last call. It ends ${relativeEndPhrase(
            timing.effectiveEndsAt,
            now,
          )}.`
        : `An extra day was added. Last call. It ends ${relativeEndPhrase(
            timing.effectiveEndsAt,
            now,
          )}.`;
    case 'scheduled':
      return `On the board until ${exactEnd(timing.effectiveEndsAt)}.`;
    default:
      return null;
  }
}

export function listingAge(createdAt: number, now: number): string {
  const diff = Math.max(0, now - createdAt);
  if (diff < HOUR) return 'Listed just now';
  if (diff < DAY) {
    const hours = Math.floor(diff / HOUR);
    return hours === 1 ? 'Listed 1 hour ago' : `Listed ${hours} hours ago`;
  }
  const days = Math.floor(diff / DAY);
  return days === 1 ? 'Listed yesterday' : `Listed ${days} days ago`;
}

/** Short past-tense phrase for a sent request: "just now", "3 hours ago", "yesterday". */
export function sentAgo(ts: number, now: number): string {
  const diff = Math.max(0, now - ts);
  if (diff < MINUTE) return 'just now';
  if (diff < HOUR) {
    const minutes = Math.floor(diff / MINUTE);
    return minutes === 1 ? '1 minute ago' : `${minutes} minutes ago`;
  }
  if (diff < DAY) {
    const hours = Math.floor(diff / HOUR);
    return hours === 1 ? '1 hour ago' : `${hours} hours ago`;
  }
  const days = Math.floor(diff / DAY);
  return days === 1 ? 'yesterday' : `${days} days ago`;
}

export function claimKindLabel(kind: ClaimKind): string {
  if (kind === 'offer') return 'Offer';
  if (kind === 'swap') return 'Swap idea';
  return 'Request';
}

export function sortClaimsNewestFirst(claims: Claim[]): Claim[] {
  return [...claims].sort((a, b) => b.createdAt - a.createdAt);
}
