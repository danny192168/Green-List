'use client';

import { useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Avatar } from '@astryxdesign/core/Avatar';
import { Button } from '@astryxdesign/core/Button';
import {
  ArrowLeft,
  ArrowLeftRight,
  BadgeDollarSign,
  CalendarClock,
  Check,
  Clock3,
  Copy,
  HandHeart,
  Heart,
  Info,
  MapPin,
  SearchX,
  ShieldCheck,
} from 'lucide-react';
import { ClaimDialog } from '@/components/ClaimDialog';
import { DealTag } from '@/components/DealTag';
import { categoryLabel, giverFor } from '@/lib/display';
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
import type { Claim, MockUser } from '@/lib/types';

function deadlineDetail(endsAt: number | null, timing: Timing, status: string): string {
  if (timing.kind === 'closed') {
    if (status === 'reserved') {
      return endsAt ? `Stopped when reserved · was ${exactEnd(endsAt)}` : 'Stopped when reserved';
    }
    return endsAt ? `Ended ${exactEnd(endsAt)}` : "Until it's gone";
  }
  if (timing.kind === 'expired' && endsAt != null) return `Ended ${exactEnd(endsAt)}`;
  if (timing.effectiveEndsAt == null) return "Until it's gone — no deadline";
  if (timing.inGrace) return `Extra day · ${exactEnd(timing.effectiveEndsAt)}`;
  return exactEnd(timing.effectiveEndsAt);
}

interface StatusBoxProps {
  tone: 'marker' | 'coral' | 'muted';
  icon?: ReactNode;
  title: string;
  body: string;
}

function StatusBox({ tone, icon, title, body }: StatusBoxProps) {
  const toneClass =
    tone === 'marker'
      ? 'bg-marker/60'
      : tone === 'coral'
        ? 'bg-coral-soft'
        : 'bg-paper-deep/70';

  return (
    <div className={`rounded-[10px] px-4 py-4 ${toneClass}`}>
      <p className="flex items-center gap-2 font-heading text-[15px] font-extrabold leading-tight tracking-[-0.01em] text-ink">
        <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink bg-paper-soft text-ink">
          {icon ?? <span className="size-2 rounded-full bg-ink" aria-hidden />}
        </span>
        {title}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-ink">{body}</p>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading listing"
      className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="h-4 w-36 animate-pulse rounded bg-rule motion-reduce:animate-none" />
      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(440px,540px)]">
        <div className="aspect-[4/3] animate-pulse rounded-[14px] border-[1.5px] border-rule bg-paper-soft motion-reduce:animate-none" />
        <div className="flex flex-col gap-4">
          <div className="h-8 w-28 animate-pulse rounded bg-rule motion-reduce:animate-none" />
          <div className="h-14 w-full animate-pulse rounded-lg bg-rule motion-reduce:animate-none" />
          <div className="h-4 w-2/3 animate-pulse rounded bg-rule motion-reduce:animate-none" />
          <div className="h-24 w-full animate-pulse rounded bg-rule motion-reduce:animate-none" />
          <div className="h-12 w-full animate-pulse rounded-[10px] bg-rule motion-reduce:animate-none" />
        </div>
      </div>
    </main>
  );
}

function MissingListing() {
  return (
    <main className="mx-auto flex max-w-[1360px] flex-col items-center px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="gl-sheet flex max-w-lg flex-col items-center gap-4 px-6 py-10 text-center sm:px-10 sm:py-12">
        <span className="inline-flex size-14 items-center justify-center rounded-full border-[1.5px] border-ink bg-coral-soft text-ink">
          <SearchX className="size-6" aria-hidden />
        </span>
        <h1 className="font-heading text-[2rem] font-black leading-[1.05] tracking-[-0.035em] text-ink">
          This one&apos;s not on the board
        </h1>
        <p className="max-w-sm text-[15px] leading-relaxed text-ink-soft">
          The listing may have ended, or the link might be a little off. Have a look at what&apos;s
          up right now.
        </p>
        <Button
          label="Back to the board"
          variant="primary"
          href="/"
          as={Link}
          icon={<ArrowLeft className="size-4" aria-hidden />}
        />
      </div>
    </main>
  );
}

function SentNote({
  claim,
  giver,
  timing,
  now,
}: {
  claim: Claim;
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
      ? `${giver.shortName} will see your $${claim.amount} offer. If they accept, you settle up in person when you pick it up.`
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
    <div className="flex flex-col gap-2.5">
      <p className="flex items-center gap-2 font-heading text-[15px] font-extrabold leading-tight tracking-[-0.01em] text-ink">
        <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink bg-marker text-ink">
          <Check className="size-3.5" strokeWidth={3} aria-hidden />
        </span>
        {title}
      </p>
      <p className="text-sm leading-relaxed text-ink">{body}</p>

      {claim.amount != null || claim.swapOffer || claim.message ? (
        <div className="flex flex-col gap-1.5 border-t border-dashed border-rule-strong pt-2.5 text-[13.5px] leading-relaxed text-ink">
          {claim.amount != null ? (
            <p>
              <span className="font-heading font-extrabold">Your offer:</span> ${claim.amount}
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

      <p className="font-heading text-[11px] font-bold uppercase tracking-[0.1em] text-ink-soft">
        Sent {sentAgo(claim.createdAt, now)}
      </p>
    </div>
  );
}

export function ListingDetail({ listingId }: { listingId: string }) {
  const { ready, now, listings, users, currentUser, savedIds, toggleSaved, claimFor } =
    useGreenList();
  const [photoIndex, setPhotoIndex] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!ready) return <DetailSkeleton />;

  const listing = listings.find((item) => item.id === listingId);
  if (!listing) return <MissingListing />;

  const giver = giverFor(listing);
  const isGiver = listing.giverId === currentUser.id;
  const timing = getTiming(listing, now);
  const flag = deadlineFlag(timing);
  const urgent = isEndingSoon(timing.kind);
  const myClaim = claimFor(listing.id);
  const saved = savedIds.has(listing.id);
  const reserver = users.find((user) => user.id === listing.reservedForUserId);
  const photos = listing.photos;
  const activePhoto = photos[Math.min(photoIndex, photos.length - 1)];

  const copyLink = async () => {
    const url = window.location.href;
    let didCopy = false;
    try {
      await navigator.clipboard.writeText(url);
      didCopy = true;
    } catch {
      // Older browsers or a denied permission: fall back to a temporary field.
      const field = document.createElement('textarea');
      field.value = url;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      didCopy = document.execCommand('copy');
      document.body.removeChild(field);
    }
    if (didCopy) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  // --- Sign-in / status zone -------------------------------------------------
  let actionZone: ReactNode;

  if (isGiver) {
    if (listing.status === 'reserved') {
      actionZone = (
        <StatusBox
          tone="marker"
          icon={<Check className="size-3.5" strokeWidth={3} aria-hidden />}
          title={`Reserved for ${reserver?.shortName ?? 'someone'}`}
          body="The clock is stopped on this one. Arrange the handoff with them directly — Inbox and My listings arrive in the next slice."
        />
      );
    } else if (listing.status === 'expired' || timing.kind === 'expired') {
      actionZone = (
        <StatusBox
          tone="coral"
          icon={<CalendarClock className="size-3.5" aria-hidden />}
          title="No one claimed this one"
          body="That's alright — it happens. It's off the public board now. Listing it again with a fresh window, or marking it as discarded, comes with My listings in the next slice."
        />
      );
    } else {
      actionZone = (
        <StatusBox
          tone="marker"
          title="This is your listing"
          body="Requests and offers land in your Inbox. Accepting one reserves the item for that person and stops the clock. Managing your listings comes in the next slice."
        />
      );
    }
  } else if (listing.status === 'reserved') {
    if (listing.reservedForUserId === currentUser.id) {
      actionZone = (
        <StatusBox
          tone="marker"
          icon={<Check className="size-3.5" strokeWidth={3} aria-hidden />}
          title="Reserved for you"
          body={`${giver.shortName} said yes, and the clock is stopped. Message ${giver.shortName} to agree on a pickup — ${giver.replyTime.toLowerCase()}.`}
        />
      );
    } else {
      actionZone = (
        <StatusBox
          tone="muted"
          icon={<Clock3 className="size-3.5" aria-hidden />}
          title="Reserved for someone else"
          body="This one's off the board for now. If it falls through, it may come back up."
        />
      );
    }
  } else if (listing.status === 'expired' || timing.kind === 'expired') {
    actionZone = (
      <StatusBox
        tone="muted"
        icon={<CalendarClock className="size-3.5" aria-hidden />}
        title="This one's time ran out"
        body="It came off the board when the deadline passed, and requests are closed."
      />
    );
  } else if (myClaim) {
    actionZone = <SentNote claim={myClaim} giver={giver} timing={timing} now={now} />;
  } else {
    const primary =
      listing.dealType === 'free'
        ? { label: 'Ask for it', Icon: HandHeart }
        : listing.dealType === 'sale'
          ? { label: 'Make an offer', Icon: BadgeDollarSign }
          : { label: 'Offer a swap', Icon: ArrowLeftRight };

    let helper: string;
    if (listing.dealType === 'free') {
      helper = urgent
        ? `Asking doesn't lock it in. If ${giver.shortName} hasn't accepted by the deadline, your request gets them one extra day to reply.`
        : `Asking doesn't lock it in. ${giver.shortName} has to accept first — then it's reserved for you and the clock stops.`;
    } else if (listing.dealType === 'sale') {
      helper = `Offers are just messages until ${giver.shortName} accepts. You pay in person when you pick it up.`;
    } else {
      helper = `Nothing's settled until ${giver.shortName} says yes. After that, you two arrange the handoff.`;
    }

    actionZone = (
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <Button
            label={primary.label}
            variant="primary"
            size="lg"
            icon={<primary.Icon className="size-4.5" aria-hidden />}
            onClick={() => setDialogOpen(true)}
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
            className={saved ? 'bg-marker' : ''}
          />
        </div>
        <p className="text-[13px] leading-relaxed text-ink-soft">{helper}</p>
        <div>
          <button
            type="button"
            onClick={copyLink}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-md font-heading text-[13px] font-bold text-ink-soft underline decoration-rule-strong underline-offset-4 transition-colors hover:text-ink hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:min-h-8"
          >
            {copied ? (
              <Check className="size-3.5" aria-hidden />
            ) : (
              <Copy className="size-3.5" aria-hidden />
            )}
            {copied ? 'Link copied' : 'Copy link to this listing'}
          </button>
        </div>
      </div>
    );
  }

  const details: { label: string; value: string; wide?: boolean }[] = [
    { label: 'Pickup', value: listing.pickupNote, wide: true },
    { label: 'Condition', value: listing.condition },
    { label: 'Posted', value: fullDate(listing.createdAt) },
    { label: 'Deadline', value: deadlineDetail(listing.endsAt, timing, listing.status), wide: true },
  ];

  return (
    <main className="mx-auto max-w-[1360px] px-4 pb-16 pt-5 sm:px-6 lg:px-8 lg:pb-24 lg:pt-7">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-md font-heading text-sm font-bold text-ink transition-colors hover:text-ink-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to the board
        </Link>
        <p className="inline-flex items-center gap-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
          <MapPin className="size-3.5" aria-hidden />
          {listing.area} · {listing.city}
        </p>
      </div>

      {/* Deadline banner */}
      {urgent && flag ? (
        <div
          role="note"
          className="mt-4 flex items-start gap-3 rounded-[12px] border-[1.5px] border-ink bg-coral px-4 py-3.5 shadow-[3px_3px_0_0_var(--gl-ink)] sm:mt-5 sm:items-center sm:px-5"
        >
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink bg-paper-soft text-ink">
            <Clock3 className="size-4" strokeWidth={2.6} aria-hidden />
          </span>
          <div>
            <p className="font-heading text-[15px] font-extrabold leading-tight tracking-[-0.01em] text-ink">
              {flag}
            </p>
            <p className="mt-0.5 text-sm leading-snug text-ink">
              {deadlineBanner(timing, now, isGiver)}
            </p>
          </div>
        </div>
      ) : timing.kind === 'scheduled' ? (
        <div className="mt-4 flex items-start gap-2.5 rounded-[12px] border-[1.5px] border-ink/20 bg-paper-soft px-4 py-3 sm:mt-5 sm:items-center sm:px-5">
          <CalendarClock className="size-4 shrink-0 text-ink-soft" aria-hidden />
          <p className="text-sm leading-snug text-ink-soft">
            {deadlineBanner(timing, now, isGiver)}
          </p>
        </div>
      ) : null}

      <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(440px,540px)]">
        {/* Gallery */}
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          <figure className="gl-sheet relative aspect-[4/3] overflow-hidden bg-paper-deep">
            <Image
              key={activePhoto.src}
              src={activePhoto.src}
              alt={activePhoto.alt}
              fill
              priority
              sizes="(min-width: 1024px) 720px, 100vw"
              className="object-cover"
            />
            <span className="absolute left-4 top-4 inline-flex shadow-[1.5px_1.5px_0_0_var(--gl-ink)]">
              <DealTag dealType={listing.dealType} price={listing.price} size="lg" />
            </span>
            {photos.length > 1 ? (
              <span className="absolute bottom-4 right-4 rounded-full border-[1.5px] border-ink bg-paper-soft px-2.5 py-1 font-heading text-[11px] font-bold text-ink">
                Photo {Math.min(photoIndex, photos.length - 1) + 1} of {photos.length}
              </span>
            ) : null}
          </figure>

          {photos.length > 1 ? (
            <div className="mt-3 flex gap-3" role="group" aria-label="More photos">
              {photos.map((photo, index) => {
                const active = index === Math.min(photoIndex, photos.length - 1);
                return (
                  <button
                    key={photo.src}
                    type="button"
                    aria-label={`Show photo ${index + 1}: ${photo.alt}`}
                    aria-pressed={active}
                    onClick={() => setPhotoIndex(index)}
                    className={`relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-[10px] border-[1.5px] transition-[box-shadow,border-color,opacity] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-28 ${
                      active
                        ? 'border-ink shadow-[3px_3px_0_0_var(--gl-ink)]'
                        : 'border-rule-strong opacity-70 hover:border-ink hover:opacity-100'
                    }`}
                  >
                    <Image src={photo.src} alt="" fill sizes="112px" className="object-cover" />
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        {/* Summary sheet */}
        <aside className="min-w-0 lg:sticky lg:top-[100px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
          <div className="gl-sheet flex flex-col gap-5 p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2">
              <DealTag dealType={listing.dealType} price={listing.price} size="lg" />
              <span className="gl-tag gap-1 border-rule-strong bg-paper px-2.5 py-2 text-[12.5px] text-ink-soft">
                <MapPin className="size-3.5" aria-hidden />
                {listing.area}
              </span>
              <span className="gl-tag border-rule-strong bg-paper px-2.5 py-2 text-[12.5px] text-ink-soft">
                {categoryLabel(listing)}
              </span>
            </div>

            <div>
              <h1 className="font-heading text-[2rem] font-black leading-[1.03] tracking-[-0.035em] text-ink sm:text-[2.25rem]">
                {listing.title}
              </h1>
              <p className="mt-2.5 text-[13.5px] leading-snug text-ink-soft">
                {listingAge(listing.createdAt, now)} · {listing.condition}
              </p>
            </div>

            {listing.dealType === 'swap' && listing.swapFor ? (
              <p className="flex items-start gap-2.5 rounded-[10px] border border-dashed border-ink/45 bg-paper px-3.5 py-3 text-sm leading-relaxed text-ink">
                <ArrowLeftRight className="mt-0.5 size-4 shrink-0" strokeWidth={2.4} aria-hidden />
                <span>
                  <strong className="font-heading font-extrabold">Hoping to swap for</strong>{' '}
                  {listing.swapFor}.
                </span>
              </p>
            ) : null}

            <p className="max-w-[58ch] whitespace-pre-line text-[15.5px] leading-[1.62] text-ink">
              {listing.description}
            </p>

            <div className="flex items-start gap-3 border-t border-ink/15 pt-5">
              <Avatar name={giver.name} size="md" />
              <div className="min-w-0">
                <p className="font-heading text-[15px] font-extrabold leading-tight text-ink">
                  {giver.name}
                  {isGiver ? ' (you)' : ''}
                </p>
                <p className="mt-0.5 text-[13px] text-ink-soft">
                  {giver.area} · {giver.replyTime}
                </p>
                <p className="mt-1.5 max-w-[62ch] text-[13.5px] leading-relaxed text-ink-soft">{giver.bio}</p>
              </div>
            </div>

            <div className="border-t border-ink/15 pt-5">{actionZone}</div>
          </div>
        </aside>

        {/* Practical details */}
        <section className="min-w-0 lg:col-start-1 lg:row-start-2" aria-labelledby="practical-heading">
          <h2
            id="practical-heading"
            className="font-heading text-[1.5rem] font-black tracking-[-0.03em] text-ink"
          >
            The practical bits
          </h2>
          <dl className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-[12px] border-[1.5px] border-ink bg-ink sm:grid-cols-2">
            {details.map((row) => (
              <div
                key={row.label}
                className={`bg-paper-soft px-4 py-3.5 ${row.wide ? 'sm:col-span-2' : ''}`}
              >
                <dt className="font-heading text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink-soft">
                  {row.label}
                </dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[12px] border border-dashed border-ink/40 bg-paper-soft px-4 py-4">
              <p className="flex items-center gap-2 font-heading text-sm font-extrabold text-ink">
                <Info className="size-4 shrink-0" strokeWidth={2.4} aria-hidden />
                How deadlines work
              </p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-soft">
                No deadline means it stays up until it&apos;s gone. If there is one and someone
                is still waiting on a reply when time runs out, the giver gets one extra day.
                After that it comes off the board.
              </p>
            </div>
            <div className="rounded-[12px] border border-dashed border-ink/40 bg-paper-soft px-4 py-4">
              <p className="flex items-center gap-2 font-heading text-sm font-extrabold text-ink">
                <ShieldCheck className="size-4 shrink-0" strokeWidth={2.4} aria-hidden />
                Handoffs are in person
              </p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-soft">
                GreenList doesn&apos;t take payments, hold money, or arrange shipping. You agree
                on a pickup spot and settle up when you meet.
              </p>
            </div>
          </div>
        </section>
      </div>

      {!isGiver && listing.status === 'active' && !myClaim ? (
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
