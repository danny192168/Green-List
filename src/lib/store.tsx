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
import { SEED_LISTINGS, USERS } from './mock-data';
import { isPubliclyListed } from './time';
import type { Claim, ClaimKind, Listing, MockUser } from './types';

const STORAGE_KEY = 'greenlist:mock:v2';
const STALE_AFTER_MS = 48 * 60 * 60 * 1000;

interface StoredState {
  version: 1;
  baseAt: number;
  currentUserId: string;
  savedIds: string[];
  claims: Claim[];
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
  listings: Listing[];
  publicListings: Listing[];
  savedIds: Set<string>;
  claims: Claim[];
  switchUser: (userId: string) => void;
  toggleSaved: (listingId: string) => void;
  isSaved: (listingId: string) => boolean;
  claimFor: (listingId: string, userId?: string) => Claim | undefined;
  sendClaim: (input: SendClaimInput) => Claim;
  resetDemo: () => void;
}

const GreenListContext = createContext<GreenListContextValue | null>(null);

function makeSeed(baseAt: number): StoredState {
  return {
    version: 1,
    baseAt,
    currentUserId: 'maya',
    savedIds: ['emerald-sofa', 'mustard-chair'],
    claims: [
      {
        id: 'claim-seed-blue-stoneware',
        listingId: 'blue-stoneware',
        fromUserId: 'maya',
        kind: 'claim',
        message:
          "Hi Priya — I'd love these for our kitchen. I could pick them up tomorrow afternoon if that works.",
        createdAt: baseAt - 3 * 60 * 60 * 1000,
      },
    ],
  };
}

function materialize(baseAt: number): Listing[] {
  return SEED_LISTINGS.map((seed) => {
    const { createdAtMin, endsInMin, graceEndsInMin, ...rest } = seed;
    return {
      ...rest,
      createdAt: baseAt - createdAtMin * 60_000,
      endsAt: endsInMin == null ? null : baseAt + endsInMin * 60_000,
      graceEndsAt: graceEndsInMin == null ? null : baseAt + graceEndsInMin * 60_000,
    };
  });
}

function readStoredState(): StoredState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return makeSeed(Date.now());
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    const valid =
      parsed.version === 1 &&
      typeof parsed.baseAt === 'number' &&
      Date.now() - parsed.baseAt < STALE_AFTER_MS &&
      typeof parsed.currentUserId === 'string' &&
      USERS.some((user) => user.id === parsed.currentUserId) &&
      Array.isArray(parsed.savedIds) &&
      Array.isArray(parsed.claims);
    if (!valid) return makeSeed(Date.now());
    return {
      version: 1,
      baseAt: parsed.baseAt!,
      currentUserId: parsed.currentUserId!,
      savedIds: parsed.savedIds!.filter((id): id is string => typeof id === 'string'),
      claims: parsed.claims as Claim[],
    };
  } catch {
    return makeSeed(Date.now());
  }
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
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));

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
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  }, [stored]);

  const ready = stored !== null && now > 0;
  const baseAt = stored?.baseAt ?? 0;

  const listings = useMemo(() => (baseAt ? materialize(baseAt) : []), [baseAt]);

  const publicListings = useMemo(() => {
    if (!ready) return [];
    return listings.filter((listing) => isPubliclyListed(listing, now));
  }, [listings, now, ready]);

  const savedIds = useMemo(() => new Set(stored?.savedIds ?? []), [stored?.savedIds]);
  const claims = useMemo(() => stored?.claims ?? [], [stored?.claims]);
  const currentUser =
    USERS.find((user) => user.id === stored?.currentUserId) ?? USERS[0];

  const switchUser = useCallback((userId: string) => {
    if (!USERS.some((user) => user.id === userId)) return;
    setStored((prev) => (prev ? { ...prev, currentUserId: userId } : prev));
  }, []);

  const toggleSaved = useCallback((listingId: string) => {
    setStored((prev) => {
      if (!prev) return prev;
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

  const claimFor = useCallback(
    (listingId: string, userId?: string) => {
      const who = userId ?? currentUser.id;
      return claims.find((claim) => claim.listingId === listingId && claim.fromUserId === who);
    },
    [claims, currentUser.id],
  );

  const sendClaim = useCallback(
    (input: SendClaimInput) => {
      const existing = claims.find(
        (claim) => claim.listingId === input.listingId && claim.fromUserId === currentUser.id,
      );
      if (existing) return existing;
      const claim: Claim = {
        id: `claim-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        fromUserId: currentUser.id,
        createdAt: Date.now(),
        ...input,
      };
      setStored((prev) => (prev ? { ...prev, claims: [...prev.claims, claim] } : prev));
      return claim;
    },
    [claims, currentUser.id],
  );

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
      claims,
      switchUser,
      toggleSaved,
      isSaved,
      claimFor,
      sendClaim,
      resetDemo,
    }),
    [
      ready,
      now,
      currentUser,
      listings,
      publicListings,
      savedIds,
      claims,
      switchUser,
      toggleSaved,
      isSaved,
      claimFor,
      sendClaim,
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
