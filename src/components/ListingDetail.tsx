'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode, type Ref } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Avatar } from '@astryxdesign/core/Avatar';
import { Button } from '@astryxdesign/core/Button';
import { DropdownMenu, type DropdownMenuOption } from '@astryxdesign/core/DropdownMenu';
import {
  ArrowLeft,
  ArrowLeftRight,
  BadgeDollarSign,
  CalendarClock,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Copy,
  Eye,
  HandHeart,
  Heart,
  Info,
  MapPin,
  MessageCircle,
  MousePointerClick,
  PackageCheck,
  SearchX,
  Settings2,
  ShieldCheck,
} from 'lucide-react';
import { ClaimDialog } from '@/components/ClaimDialog';
import { DealTag } from '@/components/DealTag';
import { copyText } from '@/lib/clipboard';
import { categoryLabel, formatPeso, giverFor } from '@/lib/display';
import { useLastBrowseHref } from '@/lib/browse-history';
import { threadIdFor } from '@/lib/messaging';
import { useGreenList } from '@/lib/store';
import {
  deadlineBanner,
  deadlineFlag,
  exactEnd,
  fullDate,
  getTiming,
  isEndingSoon,
  listingAge,
  relativeEndPhrase,
  sentAgo,
  type Timing,
} from '@/lib/time';
import type { Claim, DealType, MockUser, Photo } from '@/lib/types';

function deadlineDetail(endsAt: number | null, timing: Timing, status: string): string {
  if (status === 'pending') return 'Paused while marked as pending';
  if (status === 'given') return 'Handed over, off the board';
  if (timing.kind === 'closed') {
    if (status === 'reserved') {
      return endsAt ? `Stopped when reserved · was ${exactEnd(endsAt)}` : 'Stopped when reserved';
    }
    return endsAt ? `Ended ${exactEnd(endsAt)}` : "Until it's gone";
  }
  if (timing.kind === 'expired' && endsAt != null) return `Ended ${exactEnd(endsAt)}`;
  if (timing.effectiveEndsAt == null) return "Stays up until it's gone";
  if (timing.inGrace) return `Extra day · ${exactEnd(timing.effectiveEndsAt)}`;
  return exactEnd(timing.effectiveEndsAt);
}

interface StatusBoxProps {
  tone: 'positive' | 'coral' | 'muted';
  icon?: ReactNode;
  title: string;
  body: string;
}

function StatusBox({ tone, icon, title, body }: StatusBoxProps) {
  const boxClass =
    tone === 'positive' ? 'bg-pine-soft' : tone === 'coral' ? 'bg-coral-soft' : 'bg-line/45';
  const iconClass =
    tone === 'positive'
      ? 'bg-lime text-ink'
      : tone === 'coral'
        ? 'bg-coral text-ink'
        : 'bg-white text-ink';

  return (
    <div className={`rounded-[10px] px-3.5 py-3.5 ${boxClass}`}>
      <p className="flex items-center gap-2.5 font-heading text-[15px] font-extrabold leading-tight tracking-[-0.01em] text-ink">
        <span
          className={`inline-flex size-7 shrink-0 items-center justify-center rounded-full ${iconClass}`}
        >
          {icon ?? <span className="size-2 rounded-full bg-ink" aria-hidden />}
        </span>
        {title}
      </p>
      <p className="mt-1.5 pl-9 text-[13.5px] leading-relaxed text-ink">{body}</p>
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading listing"
      className="mx-auto max-w-[1360px] px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="h-4 w-36 gl-skeleton rounded bg-line motion-reduce:animate-none" />
      <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(420px,500px)]">
        <div className="aspect-[4/3] gl-skeleton rounded-[12px] border border-line bg-white motion-reduce:animate-none" />
        <div className="flex flex-col gap-3.5 lg:rounded-[12px] lg:border lg:border-line lg:bg-white lg:p-5">
          <div className="h-8 w-28 gl-skeleton rounded-full bg-line motion-reduce:animate-none" />
          <div className="h-12 w-full gl-skeleton rounded-lg bg-line motion-reduce:animate-none" />
          <div className="h-4 w-2/3 gl-skeleton rounded bg-line motion-reduce:animate-none" />
          <div className="h-24 w-full gl-skeleton rounded-[8px] bg-line motion-reduce:animate-none" />
          <div className="h-12 w-full gl-skeleton rounded-[8px] bg-line motion-reduce:animate-none" />
        </div>
      </div>
    </main>
  );
}

function MissingListing() {
  return (
    <main className="mx-auto flex max-w-[1360px] flex-col items-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="gl-panel flex max-w-lg flex-col items-center gap-3.5 px-6 py-8 text-center sm:px-10 sm:py-10">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-pine-soft text-pine">
          <SearchX className="size-5" aria-hidden />
        </span>
        <h1 className="font-heading text-[1.7rem] font-black leading-[1.05] tracking-[-0.035em] text-ink">
          This one&apos;s not on the board
        </h1>
        <p className="max-w-sm text-[14.5px] leading-relaxed text-ink-soft">
          The listing may have ended, or the link might be a little off. Have a look at what&apos;s
          up right now.
        </p>
        <Button
          label="Back to the board"
          variant="primary"
          href="/browse"
          as={Link}
          icon={<ArrowLeft className="size-4" aria-hidden />}
        />
      </div>
    </main>
  );
}

function SentNote({
  claim,
  listing,
  giver,
  timing,
  now,
}: {
  claim: Claim;
  listing: { id: string };
  giver: MockUser;
  timing: Timing;
  now: number;
}) {
  const title =
    claim.kind === 'offer'
      ? 'Offer sent'
      : claim.kind === 'swap'
        ? 'Swap idea sent'
        : 'Request sent';

  let body =
    claim.kind === 'offer'
      ? `${giver.shortName} will see your ${formatPeso(claim.amount ?? 0)} offer. If they accept, you settle up in person when you pick it up.`
      : claim.kind === 'swap'
        ? `${giver.shortName} will see your swap idea. Nothing's settled until they say yes.`
        : `${giver.shortName} will see your request.`;

  if (timing.kind === 'grace' || timing.kind === 'graceLastCall') {
    body += ` There's already an extra day on this one while they catch up. If nothing's accepted by ${relativeEndPhrase(
      timing.effectiveEndsAt!,
      now,
    )}, it comes off the board and this request closes.`;
  } else if (timing.kind === 'endingSoon' || timing.kind === 'lastCall') {
    body += ` Your request doesn't stop the clock on its own. If ${giver.shortName} hasn't accepted by the deadline, it gets one extra day to reply.`;
  } else if (timing.kind === 'scheduled') {
    body += ` The listing stays up until they accept someone. If they haven't replied by ${relativeEndPhrase(
      timing.effectiveEndsAt!,
      now,
    )}, your request gets them one extra day.`;
  } else {
    body += ' The listing stays up until they accept someone, so there is no deadline ticking on this one.';
  }

  return (
    <div className="rounded-[10px] bg-pine-soft px-3.5 py-3.5">
      <p className="flex items-center gap-2.5 font-heading text-[15px] font-extrabold leading-tight tracking-[-0.01em] text-ink">
        <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
          <Check className="size-4" strokeWidth={3} aria-hidden />
        </span>
        {title}
      </p>
      <p className="mt-1.5 pl-9 text-[13.5px] leading-relaxed text-ink">{body}</p>

      {claim.amount != null || claim.swapOffer || claim.message ? (
        <div className="mt-2.5 ml-9 flex flex-col gap-1 border-t border-pine/15 pt-2.5 text-[13px] leading-relaxed text-ink">
          {claim.amount != null ? (
            <p>
              <span className="font-heading font-extrabold">Your offer:</span>{' '}
              {formatPeso(claim.amount)}
            </p>
          ) : null}
          {claim.swapOffer ? (
            <p>
              <span className="font-heading font-extrabold">You offered:</span> {claim.swapOffer}
            </p>
          ) : null}
          {claim.message ? <p>“{claim.message}”</p> : null}
        </div>
      ) : null}

      <div className="mt-3 ml-9 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Link
          href={`/inbox/${encodeURIComponent(threadIdFor(listing.id, claim.fromUserId))}`}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-[8px] bg-pine px-3.5 font-heading text-[13px] font-bold text-white transition-colors hover:bg-pine-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
        >
          <MessageCircle className="size-4" aria-hidden />
          Open chat with {giver.shortName}
        </Link>
        <p className="font-heading text-[11px] font-bold uppercase tracking-[0.1em] text-ink-soft">
          Sent {sentAgo(claim.createdAt, now)}
        </p>
      </div>
    </div>
  );
}


const AUTO_ADVANCE_MS = 4500;

function subscribeVisibility(onChange: () => void) {
  document.addEventListener('visibilitychange', onChange);
  return () => document.removeEventListener('visibilitychange', onChange);
}

interface ListingGalleryProps {
  photos: Photo[];
  dealType: DealType;
  price?: number;
  pending: boolean;
  given: boolean;
}

/** Main listing photo with thumbnails, prev/next arrows, and an idle auto-slide. */
function ListingGallery({ photos, dealType, price, pending, given }: ListingGalleryProps) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [idleTick, setIdleTick] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const pageHidden = useSyncExternalStore(
    subscribeVisibility,
    () => document.hidden,
    () => false,
  );

  const count = photos.length;
  const safeIndex = Math.min(photoIndex, count - 1);
  const activePhoto = photos[safeIndex];

  useEffect(() => {
    if (count < 2 || hovered || focused || pageHidden) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setTimeout(() => {
      setPhotoIndex((current) => (current + 1) % count);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [count, safeIndex, hovered, focused, pageHidden, idleTick]);

  const goTo = (next: number) => {
    setPhotoIndex(((next % count) + count) % count);
    setIdleTick((tick) => tick + 1);
  };

  const arrowClass =
    'absolute top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white/95 text-ink shadow-card backdrop-blur-sm transition-colors hover:border-pine hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine';

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Listing photos"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <figure className="relative isolate aspect-[4/3] overflow-hidden rounded-[12px] border border-line bg-pine-soft shadow-panel">
        <Image
          key={activePhoto.src}
          src={activePhoto.src}
          alt={activePhoto.alt}
          fill
          priority
          unoptimized={activePhoto.src.startsWith('data:')}
          sizes="(min-width: 1024px) 760px, 100vw"
          className="object-cover"
        />
        <span className="absolute left-3 top-3 z-10 inline-flex">
          <DealTag dealType={dealType} price={price} size="lg" />
        </span>
        {pending ? (
          <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 font-heading text-[12px] font-bold uppercase leading-none tracking-[0.06em] text-pine shadow-card backdrop-blur-sm">
            <Clock3 className="size-3.5" strokeWidth={2.6} aria-hidden />
            Pending
          </span>
        ) : given ? (
          <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 font-heading text-[12px] font-bold uppercase leading-none tracking-[0.06em] text-pine shadow-card backdrop-blur-sm">
            <PackageCheck className="size-3.5" strokeWidth={2.6} aria-hidden />
            Given
          </span>
        ) : null}
        {count > 1 ? (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              title="Previous photo"
              onClick={() => goTo(safeIndex - 1)}
              className={`${arrowClass} left-2 sm:left-3`}
            >
              <ChevronLeft className="size-5" strokeWidth={2.5} aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              title="Next photo"
              onClick={() => goTo(safeIndex + 1)}
              className={`${arrowClass} right-2 sm:right-3`}
            >
              <ChevronRight className="size-5" strokeWidth={2.5} aria-hidden />
            </button>
            <span className="absolute bottom-3 right-3 z-10 rounded-full bg-white/95 px-2.5 py-1 font-heading text-[11px] font-bold text-ink shadow-card backdrop-blur-sm">
              Photo {safeIndex + 1} of {count}
            </span>
          </>
        ) : null}
      </figure>

      {count > 1 ? (
        <div
          className="gl-hide-scrollbar mt-2.5 flex gap-2.5 overflow-x-auto pb-1"
          role="group"
          aria-label="More photos"
        >
          {photos.map((photo, index) => {
            const active = index === safeIndex;
            return (
              <button
                key={`${photo.src}-${index}`}
                type="button"
                aria-label={`Show photo ${index + 1}: ${photo.alt}`}
                aria-pressed={active}
                onClick={() => goTo(index)}
                className={`relative aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-[8px] border-2 transition-[border-color,opacity] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:w-24 ${
                  active
                    ? 'border-pine'
                    : 'border-transparent opacity-65 hover:border-line-strong hover:opacity-100'
                }`}
              >
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  unoptimized={photo.src.startsWith('data:')}
                  sizes="96px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

export function ListingDetail({ listingId }: { listingId: string }) {
  const router = useRouter();
  const {
    ready,
    now,
    listings,
    users,
    currentUser,
    signedIn,
    savedIds,
    listingStats,
    toggleSaved,
    claimFor,
    threads,
    setListingStatus,
    ensureThread,
    recordListingView,
    recordListingClick,
  } = useGreenList();
  const backHref = useLastBrowseHref();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const listing = ready ? listings.find((item) => item.id === listingId) : undefined;
  const viewerKey = signedIn ? currentUser.id : 'guest';
  const countedViewRef = useRef<string | null>(null);

  // Count one visit per viewer each time this detail page opens (the store skips owners).
  useEffect(() => {
    if (!ready || !listing) return;
    const key = `${listing.id}:${viewerKey}`;
    if (countedViewRef.current === key) return;
    countedViewRef.current = key;
    recordListingView(listing.id);
  }, [ready, listing, viewerKey, recordListingView]);

  if (!ready) return <DetailSkeleton />;
  if (!listing) return <MissingListing />;

  const stats = listingStats[listing.id] ?? { views: 0, clicks: 0 };

  const giver = giverFor(listing);
  const isGiver = signedIn && listing.giverId === currentUser.id;
  const pending = listing.status === 'pending';
  const given = listing.status === 'given';
  const timing = getTiming(listing, now);
  const flag = deadlineFlag(timing);
  const urgent = isEndingSoon(timing.kind);
  const myClaim = signedIn && !isGiver ? claimFor(listing.id) : undefined;
  const myThread =
    signedIn && !isGiver
      ? threads.find((thread) => thread.listingId === listing.id && thread.askerId === currentUser.id)
      : undefined;
  const saved = signedIn && savedIds.has(listing.id);
  const reserver = users.find((user) => user.id === listing.reservedForUserId);
  const signInHref = `/sign-in?next=${encodeURIComponent(`/listing/${listing.id}`)}`;

  const primary =
    listing.dealType === 'free'
      ? { label: 'Ask for it', Icon: HandHeart }
      : listing.dealType === 'sale'
        ? { label: 'Make an offer', Icon: BadgeDollarSign }
        : { label: 'Offer a swap', Icon: ArrowLeftRight };

  const isActionable =
    signedIn &&
    !isGiver &&
    listing.status === 'active' &&
    timing.kind !== 'expired' &&
    !myClaim;

  const copyLink = async () => {
    const didCopy = await copyText(window.location.href);
    if (didCopy) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const openMessage = () => {
    const id = ensureThread(listing.id);
    if (id) router.push(`/inbox/${encodeURIComponent(id)}`);
  };

  const openAskDialog = () => {
    recordListingClick(listing.id);
    setDialogOpen(true);
  };

  const countAskClick = () => recordListingClick(listing.id);

  // --- Manage menu for the giver ---------------------------------------------
  const manageItems: DropdownMenuOption[] = [];
  if (isGiver) {
    if (pending) {
      manageItems.push({
        id: 'available',
        label: 'Mark as available',
        description: 'Back on the board with the clock running again',
        icon: <Clock3 className="size-4" aria-hidden />,
        onClick: () => setListingStatus(listing.id, 'available'),
      });
    } else if (given) {
      manageItems.push({
        id: 'available',
        label: 'Put back on the board',
        description: 'List it again as available',
        icon: <Clock3 className="size-4" aria-hidden />,
        onClick: () => setListingStatus(listing.id, 'available'),
      });
    } else if (listing.status === 'active') {
      manageItems.push({
        id: 'pending',
        label: 'Mark as pending',
        description: 'Pause the clock and turn off new asks',
        icon: <Clock3 className="size-4" aria-hidden />,
        onClick: () => setListingStatus(listing.id, 'pending'),
      });
    }
    if ((listing.status === 'active' || pending) && manageItems.length > 0) {
      manageItems.push({
        id: 'given',
        label: 'Mark as given',
        description: 'Off the board because you handed it over',
        icon: <PackageCheck className="size-4" aria-hidden />,
        onClick: () => setListingStatus(listing.id, 'given'),
      });
    }
  }

  const manageMenu =
    manageItems.length > 0 ? (
      <div className="mt-3">
        <DropdownMenu
          items={manageItems}
          placement="below"
          alignment="start"
          menuWidth={290}
          renderTrigger={(triggerProps) => {
            const { ref, ...rest } = triggerProps;
            return (
              <button
                {...rest}
                ref={ref as Ref<HTMLButtonElement>}
                type="button"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[8px] border border-line-strong bg-white px-3.5 font-heading text-[13.5px] font-bold text-ink transition-colors hover:border-pine hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:min-h-10"
              >
                <Settings2 className="size-4 text-pine" aria-hidden />
                Manage listing
                <ChevronDown className="size-4 text-ink-soft" aria-hidden />
              </button>
            );
          }}
        />
      </div>
    ) : null;

  const openChatLink = myThread ? (
    <Link
      href={`/inbox/${encodeURIComponent(myThread.id)}`}
      className="inline-flex min-h-11 items-center gap-1.5 rounded-[8px] border border-line-strong bg-white px-3.5 font-heading text-[13px] font-bold text-pine transition-colors hover:border-pine hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:min-h-10"
    >
      <MessageCircle className="size-4" aria-hidden />
      Open chat with {giver.shortName}
    </Link>
  ) : null;

  // --- Sign-in / status zone -------------------------------------------------
  let actionZone: ReactNode;

  if (!signedIn) {
    const openForEveryone = listing.status === 'active' && timing.kind !== 'expired';
    if (pending) {
      actionZone = (
        <StatusBox
          tone="muted"
          icon={<Clock3 className="size-4" aria-hidden />}
          title="Pending pickup"
          body="The giver is sorting out a handoff for this one, so asking is paused for now. If it falls through, it may come back up."
        />
      );
    } else if (given) {
      actionZone = (
        <StatusBox
          tone="positive"
          icon={<PackageCheck className="size-4" aria-hidden />}
          title="This one found a home"
          body="It's been marked as given and is off the board. Have a look at what else neighbors are passing on right now."
        />
      );
    } else if (openForEveryone) {
      actionZone = (
        <div className="flex flex-col gap-2.5">
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              label={`Sign in to ${primary.label.toLowerCase()}`}
              variant="primary"
              size="lg"
              href={signInHref}
              as={Link}
              onClick={countAskClick}
              icon={<primary.Icon className="size-4.5" aria-hidden />}
              className="flex-1"
            />
            <Button
              label="Save"
              variant="secondary"
              size="lg"
              href={signInHref}
              as={Link}
              icon={<Heart className="size-4.5" strokeWidth={2.3} aria-hidden />}
            />
          </div>
          <p className="text-[12.5px] leading-relaxed text-ink-soft">
            Browsing is open to everyone. Sign in to {primary.label.toLowerCase()}, save it for
            later, and keep track of what you&apos;ve sent.
          </p>
        </div>
      );
    } else {
      actionZone = (
        <StatusBox
          tone="muted"
          icon={<CalendarClock className="size-4" aria-hidden />}
          title="This one's off the board"
          body="It's no longer up for grabs. Have a look at what else neighbors are passing on right now."
        />
      );
    }
  } else if (isGiver) {
    if (pending) {
      actionZone = (
        <div>
          <StatusBox
            tone="positive"
            icon={<Clock3 className="size-4" aria-hidden />}
            title="Marked as pending"
            body="The clock is paused and new requests are off. Once you've handed it over, mark it as given. If plans fall through, put it back on the board."
          />
          {manageMenu}
        </div>
      );
    } else if (given) {
      actionZone = (
        <div>
          <StatusBox
            tone="positive"
            icon={<PackageCheck className="size-4" strokeWidth={2.4} aria-hidden />}
            title="Marked as given"
            body="It's off the public board now. If it didn't work out, you can put it back on the board."
          />
          {manageMenu}
        </div>
      );
    } else if (listing.status === 'reserved') {
      actionZone = (
        <StatusBox
          tone="positive"
          icon={<Check className="size-4" strokeWidth={3} aria-hidden />}
          title={`Reserved for ${reserver?.shortName ?? 'someone'}`}
          body="The clock is stopped on this one. Message them from your Inbox to agree on the handoff."
        />
      );
    } else if (listing.status === 'expired' || timing.kind === 'expired') {
      actionZone = (
        <StatusBox
          tone="coral"
          icon={<CalendarClock className="size-4" aria-hidden />}
          title="No one claimed this one"
          body="That's alright, it happens. It's off the public board now, so neighbors can't ask for it anymore."
        />
      );
    } else {
      actionZone = (
        <div>
          <StatusBox
            tone="positive"
            title="This is your listing"
            body="Requests and offers land in your Inbox. Mark it as pending while you sort out a handoff, or as given once it's gone."
          />
          {manageMenu}
        </div>
      );
    }
  } else if (pending) {
    actionZone = (
      <div className="flex flex-col gap-3">
        <StatusBox
          tone="muted"
          icon={<Clock3 className="size-4" aria-hidden />}
          title="Pending pickup"
          body={`${giver.shortName} is sorting out a handoff for this one, so asking is paused for now. If it falls through, it may come back up.`}
        />
        {openChatLink}
      </div>
    );
  } else if (given) {
    actionZone = (
      <StatusBox
        tone="positive"
        icon={<PackageCheck className="size-4" strokeWidth={2.4} aria-hidden />}
        title="This one found a home"
        body="It's been marked as given and is off the board. Have a look at what else neighbors are passing on right now."
      />
    );
  } else if (listing.status === 'reserved') {
    if (listing.reservedForUserId === currentUser.id) {
      actionZone = (
        <div className="flex flex-col gap-3">
          <StatusBox
            tone="positive"
            icon={<Check className="size-4" strokeWidth={3} aria-hidden />}
            title="Reserved for you"
            body={`${giver.shortName} said yes, and the clock is stopped. Message ${giver.shortName} to agree on a pickup. ${giver.replyTime}.`}
          />
          {openChatLink}
        </div>
      );
    } else {
      actionZone = (
        <StatusBox
          tone="muted"
          icon={<Clock3 className="size-4" aria-hidden />}
          title="Reserved for someone else"
          body="This one's off the board for now. If it falls through, it may come back up."
        />
      );
    }
  } else if (listing.status === 'expired' || timing.kind === 'expired') {
    actionZone = (
      <StatusBox
        tone="muted"
        icon={<CalendarClock className="size-4" aria-hidden />}
        title="This one's time ran out"
        body="It came off the board when the deadline passed, and requests are closed."
      />
    );
  } else if (myClaim) {
    actionZone = <SentNote claim={myClaim} listing={listing} giver={giver} timing={timing} now={now} />;
  } else {
    let helper: string;
    if (listing.dealType === 'free') {
      helper = urgent
        ? `Asking doesn't lock it in. If ${giver.shortName} hasn't accepted by the deadline, your request gets them one extra day to reply.`
        : `Asking doesn't lock it in. ${giver.shortName} has to accept first. After that it's reserved for you and the clock stops.`;
    } else if (listing.dealType === 'sale') {
      helper = `Offers are just messages until ${giver.shortName} accepts. You pay in person or by GCash when you pick it up.`;
    } else {
      helper = `Nothing's settled until ${giver.shortName} says yes. After that, you two arrange the handoff.`;
    }

    actionZone = (
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button
            label={primary.label}
            variant="primary"
            size="lg"
            icon={<primary.Icon className="size-4.5" aria-hidden />}
            onClick={openAskDialog}
            className="flex-1"
          />
          <Button
            label={saved ? 'Saved' : 'Save'}
            variant="secondary"
            size="lg"
            icon={
              <Heart
                className="size-4.5"
                strokeWidth={2.3}
                fill={saved ? 'currentColor' : 'none'}
                aria-hidden
              />
            }
            onClick={() => toggleSaved(listing.id)}
            className={saved ? 'border-lime bg-lime text-ink hover:bg-lime-bright' : ''}
          />
        </div>
        <p className="text-[12.5px] leading-relaxed text-ink-soft">{helper}</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <button
            type="button"
            onClick={openMessage}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-md font-heading text-[13px] font-bold text-pine underline decoration-pine/35 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:min-h-8"
          >
            <MessageCircle className="size-3.5" aria-hidden />
            Message {giver.shortName}
          </button>
          <button
            type="button"
            onClick={copyLink}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-md font-heading text-[13px] font-bold text-ink-soft underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:min-h-8"
          >
            {copied ? (
              <Check className="size-3.5" aria-hidden />
            ) : (
              <Copy className="size-3.5" aria-hidden />
            )}
            {copied ? 'Link copied' : 'Copy link'}
          </button>
        </div>
      </div>
    );
  }

  // --- Compact mobile bar summary (when there's no action to take) -----------
  let barSummary: { icon: ReactNode; text: string } | null = null;
  if (!signedIn) {
    barSummary = pending
      ? { icon: <Clock3 className="size-4" aria-hidden />, text: 'Pending pickup' }
      : given
        ? { icon: <PackageCheck className="size-4" aria-hidden />, text: 'Given and off the board' }
        : listing.status === 'active' && timing.kind !== 'expired'
          ? null
          : { icon: <CalendarClock className="size-4" aria-hidden />, text: 'Off the board' };
  } else if (isGiver) {
    barSummary = pending
      ? { icon: <Clock3 className="size-4" aria-hidden />, text: 'Marked as pending' }
      : given
        ? { icon: <PackageCheck className="size-4" aria-hidden />, text: 'Marked as given' }
        : listing.status === 'reserved'
          ? {
              icon: <Check className="size-4" strokeWidth={3} aria-hidden />,
              text: `Reserved for ${reserver?.shortName ?? 'someone'}`,
            }
          : listing.status === 'expired' || timing.kind === 'expired'
            ? {
                icon: <CalendarClock className="size-4" aria-hidden />,
                text: 'Ended with no claim',
              }
            : {
                icon: <span className="size-2 rounded-full bg-ink" aria-hidden />,
                text: 'This is your listing',
              };
  } else if (pending) {
    barSummary = { icon: <Clock3 className="size-4" aria-hidden />, text: 'Pending pickup' };
  } else if (given) {
    barSummary = { icon: <PackageCheck className="size-4" aria-hidden />, text: 'Given and off the board' };
  } else if (listing.status === 'reserved') {
    barSummary =
      listing.reservedForUserId === currentUser.id
        ? { icon: <Check className="size-4" strokeWidth={3} aria-hidden />, text: 'Reserved for you' }
        : { icon: <Clock3 className="size-4" aria-hidden />, text: 'Reserved for someone else' };
  } else if (listing.status === 'expired' || timing.kind === 'expired') {
    barSummary = {
      icon: <CalendarClock className="size-4" aria-hidden />,
      text: 'Time ran out, so it left the board',
    };
  } else if (myClaim) {
    barSummary = {
      icon: <Check className="size-4" strokeWidth={3} aria-hidden />,
      text:
        myClaim.kind === 'offer'
          ? 'Offer sent'
          : myClaim.kind === 'swap'
            ? 'Swap idea sent'
            : 'Request sent',
    };
    if (urgent && flag) barSummary.text += ` · ${flag}`;
  }

  const details: { label: string; value: string; wide?: boolean }[] = [
    { label: 'Pickup', value: listing.pickupNote, wide: true },
    { label: 'Condition', value: listing.condition },
    { label: 'Posted', value: fullDate(listing.createdAt) },
    { label: 'Deadline', value: deadlineDetail(listing.endsAt, timing, listing.status), wide: true },
  ];

  return (
    <main className="mx-auto max-w-[1360px] px-4 pb-28 pt-4 sm:px-6 lg:px-8 lg:pb-14 lg:pt-5">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <Link
          href={backHref}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-[8px] border border-line bg-white px-3 font-heading text-[13.5px] font-bold text-ink transition-colors hover:border-pine hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine lg:min-h-9"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to results
        </Link>
        <p className="inline-flex items-center gap-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-ink-soft">
          <MapPin className="size-3.5" aria-hidden />
          {listing.area} · {listing.city}
        </p>
      </div>

      {/* Deadline banner */}
      {urgent && flag ? (
        <div
          role="note"
          className="mt-3 flex items-start gap-3 rounded-[10px] bg-coral px-4 py-3 text-ink sm:mt-4 sm:items-center"
        >
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-white/70 text-ink">
            <Clock3 className="size-4" strokeWidth={2.6} aria-hidden />
          </span>
          <div>
            <p className="font-heading text-[14.5px] font-extrabold leading-tight tracking-[-0.01em] text-ink">
              {flag}
            </p>
            <p className="mt-0.5 text-[13.5px] leading-snug text-ink">
              {deadlineBanner(timing, now, isGiver)}
            </p>
          </div>
        </div>
      ) : timing.kind === 'scheduled' && !pending && !given ? (
        <div className="mt-3 flex items-start gap-2.5 rounded-[10px] border border-line bg-white px-4 py-2.5 sm:mt-4 sm:items-center">
          <CalendarClock className="size-4 shrink-0 text-pine" aria-hidden />
          <p className="text-[13.5px] leading-snug text-ink-soft">
            {deadlineBanner(timing, now, isGiver)}
          </p>
        </div>
      ) : null}

      <div className="mt-4 grid grid-cols-1 gap-x-8 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(420px,500px)]">
        {/* Gallery */}
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          <ListingGallery
            key={listing.id}
            photos={listing.photos}
            dealType={listing.dealType}
            price={listing.price}
            pending={pending}
            given={given}
          />
        </div>

        {/* Summary sheet */}
        <aside className="min-w-0 lg:sticky lg:top-[76px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
          <div className="gl-panel flex flex-col gap-4 p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center rounded-full bg-pine-soft px-2.5 py-1 text-[12px] font-semibold leading-none text-pine">
                <MapPin className="mr-1 size-3.5" aria-hidden />
                {listing.area}, {listing.city}
              </span>
              <span className="inline-flex items-center rounded-full bg-pine-soft px-2.5 py-1 text-[12px] font-semibold leading-none text-pine">
                {categoryLabel(listing)}
              </span>
            </div>

            <div>
              <h1 className="font-heading text-[1.65rem] font-black leading-[1.05] tracking-[-0.035em] text-ink sm:text-[1.9rem]">
                {listing.title}
              </h1>
              <p className="mt-2 text-[13px] leading-snug text-ink-soft">
                {listingAge(listing.createdAt, now)} · {listing.condition}
              </p>
            </div>

            {listing.dealType === 'swap' && listing.swapFor ? (
              <p className="flex items-start gap-2.5 rounded-[8px] bg-pine-soft px-3 py-2.5 text-[13.5px] leading-relaxed text-ink">
                <ArrowLeftRight className="mt-0.5 size-4 shrink-0 text-pine" strokeWidth={2.4} aria-hidden />
                <span>
                  <strong className="font-heading font-extrabold">Hoping to swap for</strong>{' '}
                  {listing.swapFor}.
                </span>
              </p>
            ) : null}

            {listing.tags && listing.tags.length > 0 ? (
              <div className="flex flex-wrap gap-1.5" aria-label="Item tags">
                {listing.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full border border-line bg-paper px-2.5 py-1 font-heading text-[12px] font-bold leading-none text-ink-soft"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}

            <p className="max-w-[58ch] whitespace-pre-line text-[14.5px] leading-[1.6] text-ink">
              {listing.description}
            </p>

            <div className="flex items-start gap-3 border-t border-line pt-4">
              <Avatar name={giver.name} size="md" />
              <div className="min-w-0">
                <p className="font-heading text-[14.5px] font-extrabold leading-tight text-ink">
                  {giver.name}
                  {isGiver ? ' (you)' : ''}
                </p>
                <p className="mt-0.5 text-[12.5px] text-ink-soft">
                  {giver.area}, {giver.city} · {giver.replyTime}
                </p>
                <p className="mt-1 max-w-[62ch] text-[13px] leading-relaxed text-ink-soft">
                  {giver.bio}
                </p>
              </div>
            </div>

            <div className="border-t border-line pt-4">
              {isGiver ? (
                <div className="mb-4 rounded-[10px] bg-pine-soft px-3.5 py-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-heading text-[13px] font-extrabold text-ink">
                      Listing insights
                    </p>
                    <span className="rounded-full bg-white px-2 py-0.5 font-heading text-[11px] font-bold leading-none text-pine">
                      Only you
                    </span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    <div className="rounded-[8px] bg-white px-3 py-2.5">
                      <p className="flex items-center gap-1.5 text-[12px] font-semibold text-ink-soft">
                        <Eye className="size-3.5 text-pine" aria-hidden />
                        Views
                      </p>
                      <p className="mt-1 font-heading text-[1.35rem] font-black leading-none tabular-nums text-ink">
                        {stats.views}
                      </p>
                    </div>
                    <div className="rounded-[8px] bg-white px-3 py-2.5">
                      <p className="flex items-center gap-1.5 text-[12px] font-semibold text-ink-soft">
                        <MousePointerClick className="size-3.5 text-pine" aria-hidden />
                        Clicks
                      </p>
                      <p className="mt-1 font-heading text-[1.35rem] font-black leading-none tabular-nums text-ink">
                        {stats.clicks}
                      </p>
                    </div>
                  </div>
                  <p className="mt-2 text-[12px] leading-snug text-ink-soft">
                    Views are visits to this page from other people. Clicks are taps on the
                    “{primary.label}” button.
                  </p>
                </div>
              ) : null}
              {actionZone}
            </div>
          </div>
        </aside>

        {/* Practical details */}
        <section className="min-w-0 lg:col-start-1 lg:row-start-2" aria-labelledby="practical-heading">
          <h2
            id="practical-heading"
            className="font-heading text-[1.25rem] font-black tracking-[-0.025em] text-ink"
          >
            The practical bits
          </h2>
          <dl className="gl-panel mt-3 grid grid-cols-1 gap-px overflow-hidden bg-line sm:grid-cols-2">
            {details.map((row) => (
              <div key={row.label} className={`bg-white px-4 py-3 ${row.wide ? 'sm:col-span-2' : ''}`}>
                <dt className="font-heading text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink-soft">
                  {row.label}
                </dt>
                <dd className="mt-0.5 text-[14px] leading-relaxed text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
            <div className="rounded-[10px] bg-pine-soft px-3.5 py-3">
              <p className="flex items-center gap-2 font-heading text-[13px] font-extrabold text-ink">
                <Info className="size-4 shrink-0 text-pine" strokeWidth={2.4} aria-hidden />
                How deadlines work
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
                No deadline means it stays up until it&apos;s gone. If there is one and someone is
                still waiting on a reply when time runs out, the giver gets one extra day. After
                that it comes off the board.
              </p>
            </div>
            <div className="rounded-[10px] bg-pine-soft px-3.5 py-3">
              <p className="flex items-center gap-2 font-heading text-[13px] font-extrabold text-ink">
                <ShieldCheck className="size-4 shrink-0 text-pine" strokeWidth={2.4} aria-hidden />
                Handoffs are in person
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
                GreenList doesn&apos;t take payments, hold money, or arrange shipping. You agree on
                a pickup spot and settle up when you meet.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Mobile sticky action bar (replaces the tab bar on listing pages) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-16px_rgba(16,35,26,0.35)] backdrop-blur-md lg:hidden">
        <div className="mx-auto flex h-[64px] max-w-lg items-center gap-2.5 px-4">
          {isActionable ? (
            <>
              <Button
                label={primary.label}
                variant="primary"
                size="lg"
                icon={<primary.Icon className="size-4.5" aria-hidden />}
                onClick={openAskDialog}
                className="flex-1"
              />
              <button
                type="button"
                aria-pressed={saved}
                aria-label={saved ? 'Remove from saved' : 'Save for later'}
                onClick={() => toggleSaved(listing.id)}
                className={`inline-flex size-12 shrink-0 items-center justify-center rounded-[8px] border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
                  saved
                    ? 'border-lime bg-lime text-ink'
                    : 'border-line-strong bg-white text-ink hover:border-pine'
                }`}
              >
                <Heart
                  className="size-5"
                  strokeWidth={2.3}
                  fill={saved ? 'currentColor' : 'none'}
                  aria-hidden
                />
              </button>
            </>
          ) : !signedIn && listing.status === 'active' && timing.kind !== 'expired' ? (
            <>
              <Button
                label={`Sign in to ${primary.label.toLowerCase()}`}
                variant="primary"
                size="lg"
                href={signInHref}
                as={Link}
                onClick={countAskClick}
                icon={<primary.Icon className="size-4.5" aria-hidden />}
                className="flex-1"
              />
              <Link
                href={signInHref}
                aria-label="Sign in to save this for later"
                className="inline-flex size-12 shrink-0 items-center justify-center rounded-[8px] border border-line-strong bg-white text-ink transition-colors hover:border-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
              >
                <Heart className="size-5" strokeWidth={2.3} />
              </Link>
            </>
          ) : barSummary ? (
            <p className="flex min-w-0 flex-1 items-center gap-2.5 rounded-[8px] bg-pine-soft px-3.5 py-2.5 font-heading text-[13px] font-bold leading-snug text-ink">
              <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                {barSummary.icon}
              </span>
              <span className="min-w-0">{barSummary.text}</span>
            </p>
          ) : null}
        </div>
      </div>

      {signedIn && !isGiver && listing.status === 'active' && !myClaim && timing.kind !== 'expired' ? (
        <ClaimDialog
          listing={listing}
          giver={giver}
          isOpen={dialogOpen}
          onOpenChange={setDialogOpen}
        />
      ) : null}
    </main>
  );
}
