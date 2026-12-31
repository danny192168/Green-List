'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { MAX_TAG_LENGTH, MAX_TAGS, SEED_LISTINGS, SEED_LISTING_STATS, USERS } from './mock-data';
import { threadIdFor } from './messaging';
import { isPubliclyListed } from './time';
import type {
  CategoryId,
  Claim,
  ClaimKind,
  DealType,
  Listing,
  ListingStats,
  Message,
  MockUser,
  Photo,
  Thread,
} from './types';

const STORAGE_KEY = 'greenlist:mock:v5';
const STALE_AFTER_MS = 48 * 60 * 60 * 1000;

export type ListingOverride = 'pending' | 'given';

/** Everything the posting wizard collects before a listing is created. */
export interface NewListingInput {
  title: string;
  description: string;
  category: CategoryId;
  condition: string;
  tags: string[];
  dealType: DealType;
  price?: number;
  swapFor?: string;
  city: string;
  area: string;
  pickupNote: string;
  photos: Photo[];
  endsAt: number | null;
}

interface StoredState {
  version: 4;
  baseAt: number;
  currentUserId: string;
  signedIn: boolean;
  savedIds: string[];
  claims: Claim[];
  statusOverrides: Record<string, ListingOverride>;
  threads: Thread[];
  messages: Message[];
  /** threadId → userId → timestamp of the last time they opened the thread. */
  threadReads: Record<string, Record<string, number>>;
  /** listingId → private owner stats (views, ask-button clicks). */
  listingStats: Record<string, ListingStats>;
  customListings: Listing[];
}

export interface SendClaimInput {
  listingId: string;
  kind: ClaimKind;
  amount?: number;
  swapOffer?: string;
  message: string;
}

interface GreenListContextValue {
  ready: boolean;
  now: number;
  users: MockUser[];
  currentUser: MockUser;
  signedIn: boolean;
  listings: Listing[];
  publicListings: Listing[];
  savedIds: Set<string>;
  listingStats: Record<string, ListingStats>;
  claims: Claim[];
  threads: Thread[];
  messages: Message[];
  unreadCount: number;
  isThreadUnread: (threadId: string) => boolean;
  switchUser: (userId: string) => void;
  signIn: (userId: string) => void;
  signOut: () => void;
  toggleSaved: (listingId: string) => void;
  isSaved: (listingId: string) => boolean;
  recordListingView: (listingId: string) => void;
  recordListingClick: (listingId: string) => void;
  claimFor: (listingId: string, userId?: string) => Claim | undefined;
  claimsForListing: (listingId: string) => Claim[];
  sendClaim: (input: SendClaimInput) => Claim;
  setListingStatus: (listingId: string, status: 'available' | ListingOverride) => void;
  addListing: (input: NewListingInput) => string | null;
  ensureThread: (listingId: string, askerId?: string) => string | null;
  sendMessage: (threadId: string, body: string) => void;
  markThreadRead: (threadId: string) => void;
  resetDemo: () => void;
}

const GreenListContext = createContext<GreenListContextValue | null>(null);

function makeSeed(baseAt: number): StoredState {
  const mayaThread = threadIdFor('blue-stoneware', 'maya');
  const jonahThread = threadIdFor('painted-stool', 'jonah');
  const blueClaimAt = baseAt - 3 * 60 * 60 * 1000;
  const stoolClaimAt = baseAt - 45 * 60 * 1000;
  return {
    version: 4,
    baseAt,
    currentUserId: 'maya',
    signedIn: true,
    savedIds: ['emerald-sofa', 'mustard-chair'],
    claims: [
      {
        id: 'claim-seed-blue-stoneware',
        listingId: 'blue-stoneware',
        fromUserId: 'maya',
        kind: 'claim',
        message:
          "Hi Priya! I'd love these for our kitchen. I could pick them up tomorrow afternoon if that works.",
        createdAt: blueClaimAt,
      },
      {
        id: 'claim-seed-painted-stool',
        listingId: 'painted-stool',
        fromUserId: 'jonah',
        kind: 'claim',
        message: 'Hi Maya! Is the stool still there? I could pick it up after work this evening.',
        createdAt: stoolClaimAt,
      },
    ],
    statusOverrides: {},
    threads: [
      {
        id: mayaThread,
        listingId: 'blue-stoneware',
        askerId: 'maya',
        createdAt: blueClaimAt,
        updatedAt: baseAt - 2 * 60 * 60 * 1000,
      },
      {
        id: jonahThread,
        listingId: 'painted-stool',
        askerId: 'jonah',
        createdAt: stoolClaimAt,
        updatedAt: baseAt - 30 * 60 * 1000,
      },
    ],
    messages: [
      {
        id: 'msg-seed-blue-1',
        threadId: mayaThread,
        senderId: 'priya',
        body: "Hi Maya! Tomorrow afternoon works. I'm home after 1pm, so just knock.",
        createdAt: baseAt - 2 * 60 * 60 * 1000,
      },
      {
        id: 'msg-seed-stool-1',
        threadId: jonahThread,
        senderId: 'jonah',
        body: "I'm along Session Road, so anywhere near Burnham works for me.",
        createdAt: baseAt - 30 * 60 * 1000,
      },
    ],
    threadReads: {
      // Maya has already read Priya's reply. Jonah's ask on the stool is still unread for her.
      [mayaThread]: { maya: baseAt - 90 * 60 * 1000, priya: baseAt },
      [jonahThread]: { jonah: baseAt - 25 * 60 * 1000 },
    },
    listingStats: Object.fromEntries(
      Object.entries(SEED_LISTING_STATS).map(([id, stats]) => [id, { ...stats }]),
    ),
    customListings: [],
  };
}

function fallbackStats(listingId: string): ListingStats {
  return SEED_LISTING_STATS[listingId] ?? { views: 0, clicks: 0 };
}

/** Trimmed, de-duplicated, capped tags ready to save on a listing. */
function cleanTags(tags: string[]): string[] | undefined {
  const seen = new Set<string>();
  const cleaned: string[] = [];
  for (const raw of tags) {
    const tag = raw.trim().slice(0, MAX_TAG_LENGTH);
    if (!tag) continue;
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    cleaned.push(tag);
    if (cleaned.length >= MAX_TAGS) break;
  }
  return cleaned.length ? cleaned : undefined;
}

function giverIdFor(
  listingId: string,
  customListings: Listing[] = [],
): string | undefined {
  return (
    customListings.find((listing) => listing.id === listingId)?.giverId ??
    SEED_LISTINGS.find((listing) => listing.id === listingId)?.giverId
  );
}

function materialize(
  baseAt: number,
  overrides: Record<string, ListingOverride>,
  customListings: Listing[],
): Listing[] {
  const seeds = SEED_LISTINGS.map((seed) => {
    const { createdAtMin, endsInMin, graceEndsInMin, ...rest } = seed;
    return {
      ...rest,
      status: overrides[seed.id] ?? seed.status,
      createdAt: baseAt - createdAtMin * 60_000,
      endsAt: endsInMin == null ? null : baseAt + endsInMin * 60_000,
      graceEndsAt: graceEndsInMin == null ? null : baseAt + graceEndsInMin * 60_000,
    };
  });
  const custom = customListings.map((listing) => ({
    ...listing,
    status: overrides[listing.id] ?? listing.status,
  }));
  return [...custom, ...seeds];
}

function writeStoredState(state: StoredState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage is full or blocked (private mode); the demo keeps working for this visit.
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readStoredState(): StoredState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return makeSeed(Date.now());
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    const valid =
      parsed.version === 4 &&
      typeof parsed.baseAt === 'number' &&
      Date.now() - parsed.baseAt < STALE_AFTER_MS &&
      typeof parsed.currentUserId === 'string' &&
      USERS.some((user) => user.id === parsed.currentUserId) &&
      typeof parsed.signedIn === 'boolean' &&
      Array.isArray(parsed.savedIds) &&
      Array.isArray(parsed.claims) &&
      isRecord(parsed.statusOverrides) &&
      Array.isArray(parsed.threads) &&
      Array.isArray(parsed.messages) &&
      isRecord(parsed.threadReads) &&
      isRecord(parsed.listingStats) &&
      Array.isArray(parsed.customListings);
    if (!valid) return makeSeed(Date.now());
    return {
      version: 4,
      baseAt: parsed.baseAt!,
      currentUserId: parsed.currentUserId!,
      signedIn: parsed.signedIn!,
      savedIds: parsed.savedIds!.filter((id): id is string => typeof id === 'string'),
      claims: parsed.claims as Claim[],
      statusOverrides: parsed.statusOverrides as Record<string, ListingOverride>,
      threads: parsed.threads as Thread[],
      messages: parsed.messages as Message[],
      threadReads: parsed.threadReads as Record<string, Record<string, number>>,
      listingStats: parsed.listingStats as Record<string, ListingStats>,
      customListings: parsed.customListings as Listing[],
    };
  } catch {
    return makeSeed(Date.now());
  }
}

/** Timestamp of the newest activity from someone other than `userId` in a thread. */
function latestIncoming(state: StoredState, thread: Thread, userId: string): number {
  let latest = 0;
  for (const message of state.messages) {
    if (message.threadId === thread.id && message.senderId !== userId) {
      latest = Math.max(latest, message.createdAt);
    }
  }
  const claim = state.claims.find(
    (item) => threadIdFor(item.listingId, item.fromUserId) === thread.id,
  );
  if (claim && claim.fromUserId !== userId) latest = Math.max(latest, claim.createdAt);
  return latest;
}

export function GreenListProvider({ children }: { children: ReactNode }) {
  const [stored, setStored] = useState<StoredState | null>(null);
  const [now, setNow] = useState(0);
  const hasLoaded = useRef(false);

  useEffect(() => {
    // localStorage can only be read after mount; reading it during render would
    // make the first client paint differ from the server-rendered shell.
    const initial = readStoredState();
    hasLoaded.current = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStored(initial);
    setNow(Date.now());
    writeStoredState(initial);

    const timer = window.setInterval(() => setNow(Date.now()), 30_000);
    const refresh = () => setNow(Date.now());
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  useEffect(() => {
    if (!stored || !hasLoaded.current) return;
    writeStoredState(stored);
  }, [stored]);

  const ready = stored !== null && now > 0;
  const baseAt = stored?.baseAt ?? 0;
  const overrides = stored?.statusOverrides;
  const customListings = stored?.customListings;

  const listings = useMemo(
    () => (baseAt ? materialize(baseAt, overrides ?? {}, customListings ?? []) : []),
    [baseAt, overrides, customListings],
  );

  const publicListings = useMemo(() => {
    if (!ready) return [];
    return listings.filter((listing) => isPubliclyListed(listing, now));
  }, [listings, now, ready]);

  const savedIds = useMemo(() => new Set(stored?.savedIds ?? []), [stored?.savedIds]);
  const listingStats = useMemo(() => stored?.listingStats ?? {}, [stored?.listingStats]);
  const claims = useMemo(() => stored?.claims ?? [], [stored?.claims]);
  const threads = useMemo(() => stored?.threads ?? [], [stored?.threads]);
  const messages = useMemo(() => stored?.messages ?? [], [stored?.messages]);
  const currentUser =
    USERS.find((user) => user.id === stored?.currentUserId) ?? USERS[0];
  const signedIn = stored?.signedIn ?? false;

  const unreadCount = useMemo(() => {
    if (!stored || !stored.signedIn) return 0;
    const who = stored.currentUserId;
    let count = 0;
    for (const thread of stored.threads) {
      const giverId = giverIdFor(thread.listingId, stored.customListings);
      if (!giverId) continue;
      if (who !== thread.askerId && who !== giverId) continue;
      const readAt = stored.threadReads[thread.id]?.[who] ?? 0;
      if (latestIncoming(stored, thread, who) > readAt) count += 1;
    }
    return count;
  }, [stored]);

  const isThreadUnread = useCallback(
    (threadId: string) => {
      if (!stored || !stored.signedIn) return false;
      const thread = stored.threads.find((item) => item.id === threadId);
      if (!thread) return false;
      const giverId = giverIdFor(thread.listingId, stored.customListings);
      const who = stored.currentUserId;
      if (who !== thread.askerId && who !== giverId) return false;
      const readAt = stored.threadReads[threadId]?.[who] ?? 0;
      return latestIncoming(stored, thread, who) > readAt;
    },
    [stored],
  );

  const switchUser = useCallback((userId: string) => {
    if (!USERS.some((user) => user.id === userId)) return;
    setStored((prev) => (prev ? { ...prev, currentUserId: userId } : prev));
  }, []);

  const signIn = useCallback((userId: string) => {
    if (!USERS.some((user) => user.id === userId)) return;
    setStored((prev) => (prev ? { ...prev, currentUserId: userId, signedIn: true } : prev));
  }, []);

  const signOut = useCallback(() => {
    setStored((prev) => (prev ? { ...prev, signedIn: false } : prev));
  }, []);

  const toggleSaved = useCallback((listingId: string) => {
    setStored((prev) => {
      if (!prev || !prev.signedIn) return prev;
      const has = prev.savedIds.includes(listingId);
      return {
        ...prev,
        savedIds: has
          ? prev.savedIds.filter((id) => id !== listingId)
          : [...prev.savedIds, listingId],
      };
    });
  }, []);

  const isSaved = useCallback(
    (listingId: string) => savedIds.has(listingId),
    [savedIds],
  );

  const bumpListingStat = useCallback((listingId: string, field: keyof ListingStats) => {
    setStored((prev) => {
      if (!prev) return prev;
      const giverId = giverIdFor(listingId, prev.customListings);
      if (!giverId) return prev;
      // The owner's own visits and taps never inflate their numbers.
      if (prev.signedIn && prev.currentUserId === giverId) return prev;
      const current = prev.listingStats[listingId] ?? fallbackStats(listingId);
      return {
        ...prev,
        listingStats: {
          ...prev.listingStats,
          [listingId]: { ...current, [field]: current[field] + 1 },
        },
      };
    });
  }, []);

  const recordListingView = useCallback(
    (listingId: string) => bumpListingStat(listingId, 'views'),
    [bumpListingStat],
  );

  const recordListingClick = useCallback(
    (listingId: string) => bumpListingStat(listingId, 'clicks'),
    [bumpListingStat],
  );

  const claimFor = useCallback(
    (listingId: string, userId?: string) => {
      if (!signedIn) return undefined;
      const who = userId ?? currentUser.id;
      return claims.find((claim) => claim.listingId === listingId && claim.fromUserId === who);
    },
    [claims, currentUser.id, signedIn],
  );

  const claimsForListing = useCallback(
    (listingId: string) => claims.filter((claim) => claim.listingId === listingId),
    [claims],
  );

  const sendClaim = useCallback(
    (input: SendClaimInput) => {
      const existing = claims.find(
        (claim) => claim.listingId === input.listingId && claim.fromUserId === currentUser.id,
      );
      if (existing) return existing;
      const ts = Date.now();
      const claim: Claim = {
        id: `claim-${ts}-${Math.random().toString(36).slice(2, 7)}`,
        fromUserId: currentUser.id,
        createdAt: ts,
        ...input,
      };
      const threadId = threadIdFor(input.listingId, currentUser.id);
      setStored((prev) => {
        if (!prev) return prev;
        const hasThread = prev.threads.some((thread) => thread.id === threadId);
        return {
          ...prev,
          claims: [...prev.claims, claim],
          threads: hasThread
            ? prev.threads.map((thread) =>
                thread.id === threadId ? { ...thread, updatedAt: ts } : thread,
              )
            : [
                ...prev.threads,
                {
                  id: threadId,
                  listingId: input.listingId,
                  askerId: currentUser.id,
                  createdAt: ts,
                  updatedAt: ts,
                },
              ],
          threadReads: {
            ...prev.threadReads,
            [threadId]: { ...(prev.threadReads[threadId] ?? {}), [currentUser.id]: ts },
          },
        };
      });
      return claim;
    },
    [claims, currentUser.id],
  );

  const setListingStatus = useCallback(
    (listingId: string, status: 'available' | ListingOverride) => {
      setStored((prev) => {
        if (!prev || !prev.signedIn) return prev;
        const seed = SEED_LISTINGS.find((item) => item.id === listingId);
        const custom = prev.customListings.find((item) => item.id === listingId);
        const baseStatus = custom?.status ?? seed?.status;
        const giverId = custom?.giverId ?? seed?.giverId;
        if (!baseStatus || giverId !== prev.currentUserId) return prev;
        const hasOverride = listingId in prev.statusOverrides;
        if (baseStatus !== 'active' && !hasOverride) return prev;
        const nextOverrides = { ...prev.statusOverrides };
        if (status === 'available') delete nextOverrides[listingId];
        else nextOverrides[listingId] = status;
        return { ...prev, statusOverrides: nextOverrides };
      });
    },
    [],
  );

  const addListing = useCallback(
    (input: NewListingInput): string | null => {
      if (!stored?.signedIn || !currentUser) return null;
      const ts = Date.now();
      const slug =
        input.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '')
          .slice(0, 28) || 'item';
      const id = `${slug}-${ts.toString(36)}`;
      const listing: Listing = {
        id,
        title: input.title.trim(),
        description: input.description.trim(),
        category: input.category,
        condition: input.condition,
        tags: cleanTags(input.tags),
        dealType: input.dealType,
        price: input.dealType === 'sale' ? input.price : undefined,
        swapFor: input.dealType === 'swap' ? input.swapFor?.trim() : undefined,
        area: input.area.trim(),
        city: input.city,
        pickupNote: input.pickupNote.trim(),
        giverId: currentUser.id,
        photos: input.photos,
        createdAt: ts,
        endsAt: input.endsAt,
        graceEndsAt: null,
        status: 'active',
      };
      setStored((prev) =>
        prev ? { ...prev, customListings: [listing, ...prev.customListings] } : prev,
      );
      return id;
    },
    [stored?.signedIn, currentUser],
  );

  const ensureThread = useCallback(
    (listingId: string, askerId?: string) => {
      if (!signedIn) return null;
      const who = askerId ?? currentUser.id;
      const seed = SEED_LISTINGS.find((item) => item.id === listingId);
      const custom = stored?.customListings.some((item) => item.id === listingId);
      if (!seed && !custom) return null;
      const id = threadIdFor(listingId, who);
      setStored((prev) => {
        if (!prev) return prev;
        if (prev.threads.some((thread) => thread.id === id)) return prev;
        const ts = Date.now();
        return {
          ...prev,
          threads: [
            ...prev.threads,
            { id, listingId, askerId: who, createdAt: ts, updatedAt: ts },
          ],
        };
      });
      return id;
    },
    [signedIn, currentUser.id, stored?.customListings],
  );

  const sendMessage = useCallback(
    (threadId: string, body: string) => {
      const text = body.trim().slice(0, 1000);
      if (!text || !signedIn) return;
      const ts = Date.now();
      const message: Message = {
        id: `msg-${ts}-${Math.random().toString(36).slice(2, 7)}`,
        threadId,
        senderId: currentUser.id,
        body: text,
        createdAt: ts,
      };
      setStored((prev) => {
        if (!prev || !prev.signedIn) return prev;
        const thread = prev.threads.find((item) => item.id === threadId);
        if (!thread) return prev;
        const giverId = giverIdFor(thread.listingId, prev.customListings);
        if (prev.currentUserId !== thread.askerId && prev.currentUserId !== giverId) return prev;
        return {
          ...prev,
          messages: [...prev.messages, message],
          threads: prev.threads.map((item) =>
            item.id === threadId ? { ...item, updatedAt: ts } : item,
          ),
          threadReads: {
            ...prev.threadReads,
            [threadId]: { ...(prev.threadReads[threadId] ?? {}), [prev.currentUserId]: ts },
          },
        };
      });
    },
    [signedIn, currentUser.id],
  );

  const markThreadRead = useCallback((threadId: string) => {
    setStored((prev) => {
      if (!prev || !prev.signedIn) return prev;
      const thread = prev.threads.find((item) => item.id === threadId);
      if (!thread) return prev;
      const giverId = giverIdFor(thread.listingId, prev.customListings);
      if (prev.currentUserId !== thread.askerId && prev.currentUserId !== giverId) return prev;
      const reads = prev.threadReads[threadId] ?? {};
      const readAt = reads[prev.currentUserId] ?? 0;
      if (latestIncoming(prev, thread, prev.currentUserId) <= readAt) return prev;
      return {
        ...prev,
        threadReads: {
          ...prev.threadReads,
          [threadId]: { ...reads, [prev.currentUserId]: Date.now() },
        },
      };
    });
  }, []);

  const resetDemo = useCallback(() => {
    const fresh = makeSeed(Date.now());
    setStored(fresh);
    setNow(Date.now());
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  }, []);

  const value = useMemo<GreenListContextValue>(
    () => ({
      ready,
      now,
      users: USERS,
      currentUser,
      listings,
      publicListings,
      savedIds,
      listingStats,
      claims,
      threads,
      messages,
      unreadCount,
      isThreadUnread,
      signedIn,
      switchUser,
      signIn,
      signOut,
      toggleSaved,
      isSaved,
      recordListingView,
      recordListingClick,
      claimFor,
      claimsForListing,
      sendClaim,
      setListingStatus,
      addListing,
      ensureThread,
      sendMessage,
      markThreadRead,
      resetDemo,
    }),
    [
      ready,
      now,
      currentUser,
      signedIn,
      switchUser,
      signIn,
      signOut,
      listings,
      publicListings,
      savedIds,
      listingStats,
      claims,
      threads,
      messages,
      unreadCount,
      isThreadUnread,
      toggleSaved,
      isSaved,
      recordListingView,
      recordListingClick,
      claimFor,
      claimsForListing,
      sendClaim,
      setListingStatus,
      addListing,
      ensureThread,
      sendMessage,
      markThreadRead,
      resetDemo,
    ],
  );

  return <GreenListContext.Provider value={value}>{children}</GreenListContext.Provider>;
}

export function useGreenList(): GreenListContextValue {
  const value = useContext(GreenListContext);
  if (!value) {
    throw new Error('useGreenList must be used inside GreenListProvider');
  }
  return value;
}
