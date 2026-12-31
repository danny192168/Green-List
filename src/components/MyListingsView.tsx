"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@astryxdesign/core/Button";
import {
  ArrowRight,
  Clock3,
  Eye,
  LayoutList,
  MessageCircle,
  MousePointerClick,
  PackageCheck,
  Search,
} from "lucide-react";
import { DealTag } from "@/components/DealTag";
import { formatPeso } from "@/lib/display";
import { useGreenList } from "@/lib/store";
import { deadlineFlag, getTiming } from "@/lib/time";
import type { Claim, Listing, Thread } from "@/lib/types";

interface RowProps {
  listing: Listing;
  onAvailable: () => void;
  onPending: () => void;
  onGiven: () => void;
}

function statusLabel(listing: Listing, expired: boolean): string {
  if (listing.status === "pending") return "Pending";
  if (listing.status === "given") return "Given";
  if (listing.status === "reserved") return "Reserved";
  if (listing.status === "expired" || expired) return "Ended";
  return "On the board";
}

function ClaimLine({ claim }: { claim: Claim }) {
  if (claim.kind === "offer") {
    return (
      <>
        Offer{claim.amount != null ? ` · ${formatPeso(claim.amount)}` : ""}
      </>
    );
  }
  if (claim.kind === "swap") return <>Swap idea</>;
  return <>Request</>;
}

function ListingRow({ listing, onAvailable, onPending, onGiven }: RowProps) {
  const { now, users, claims, threads, isThreadUnread, currentUser, listingStats } =
    useGreenList();
  const stats = listingStats[listing.id] ?? { views: 0, clicks: 0 };
  const timing = getTiming(listing, now);
  const expired = listing.status === "active" && timing.kind === "expired";
  const flag = listing.status === "active" ? deadlineFlag(timing) : null;
  const label = statusLabel(listing, expired);

  const listingThreads = threads
    .filter((thread) => thread.listingId === listing.id)
    .sort((a, b) => b.updatedAt - a.updatedAt);
  const askers = new Map<string, { thread: Thread; claim?: Claim }>();
  for (const thread of listingThreads) {
    if (thread.askerId === currentUser.id) continue;
    const claim = claims.find(
      (item) => item.listingId === listing.id && item.fromUserId === thread.askerId,
    );
    askers.set(thread.askerId, { thread, claim });
  }

  return (
    <li className="flex items-start gap-3 rounded-[10px] border border-line bg-white p-2.5 shadow-card sm:p-3">
      <Link
        href={`/listing/${listing.id}`}
        className="relative size-[76px] shrink-0 overflow-hidden rounded-[8px] bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:size-[92px]"
        aria-label={`View ${listing.title}`}
      >
        <Image src={listing.photos[0].src} alt="" fill sizes="92px" className="object-cover" />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-1 font-heading text-[11px] font-bold uppercase leading-none tracking-[0.05em] ${
              label === "Pending"
                ? "bg-pine text-white"
                : label === "On the board"
                  ? "bg-pine-soft text-pine"
                  : "bg-line/60 text-ink-soft"
            }`}
          >
            {label === "Pending" ? (
              <Clock3 className="size-3" strokeWidth={2.6} aria-hidden />
            ) : label === "Given" ? (
              <PackageCheck className="size-3" strokeWidth={2.6} aria-hidden />
            ) : null}
            {label}
          </span>
          <DealTag dealType={listing.dealType} price={listing.price} size="sm" />
          {flag ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-coral px-2 py-1 font-heading text-[11px] font-bold leading-none text-ink">
              <Clock3 className="size-3" strokeWidth={2.6} aria-hidden />
              {flag}
            </span>
          ) : null}
        </div>

        <h3 className="font-heading text-[15px] font-extrabold leading-tight tracking-[-0.015em] text-ink">
          <Link
            href={`/listing/${listing.id}`}
            className="inline-flex min-h-11 items-center rounded-sm outline-none hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine lg:min-h-0"
          >
            {listing.title}
          </Link>
        </h3>
        <p className="truncate text-[12.5px] leading-snug text-ink-soft">
          {listing.area}, {listing.city} · {listing.condition}
        </p>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[12px] font-semibold text-ink-soft">
          <span className="inline-flex items-center gap-1">
            <Eye className="size-3.5 text-pine" aria-hidden />
            {stats.views} {stats.views === 1 ? 'view' : 'views'}
          </span>
          <span className="inline-flex items-center gap-1">
            <MousePointerClick className="size-3.5 text-pine" aria-hidden />
            {stats.clicks} {stats.clicks === 1 ? 'click' : 'clicks'}
          </span>
        </p>

        {askers.size > 0 ? (
          <ul className="mt-0.5 flex flex-col gap-1" aria-label="People who asked about this">
            {Array.from(askers.entries()).map(([askerId, { thread, claim }]) => {
              const asker = users.find((user) => user.id === askerId);
              const unread = isThreadUnread(thread.id);
              return (
                <li key={thread.id}>
                  <Link
                    href={`/inbox/${encodeURIComponent(thread.id)}`}
                    className="inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-[8px] border border-line bg-paper px-2.5 font-heading text-[12.5px] font-bold text-pine transition-colors hover:border-pine hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine lg:min-h-9"
                  >
                    <MessageCircle className="size-3.5 shrink-0" aria-hidden />
                    <span className="truncate">
                      {asker?.shortName ?? "Neighbor"}
                      {claim ? (
                        <>
                          {" · "}
                          <ClaimLine claim={claim} />
                        </>
                      ) : (
                        " · Message"
                      )}
                    </span>
                    {unread ? (
                      <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-extrabold uppercase tracking-[0.05em] text-pine">
                        <span className="size-2 rounded-full bg-pine" aria-hidden />
                        New
                      </span>
                    ) : null}
                    <ArrowRight className="size-3.5 shrink-0" aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : listing.status === "pending" || listing.status === "active" ? (
          <p className="text-[12.5px] leading-snug text-ink-soft">
            No requests yet. It&apos;s on the board for neighbors to find.
          </p>
        ) : null}

        <div className="mt-1 flex flex-wrap gap-1.5">
          {listing.status === "active" && !expired ? (
            <>
              <button
                type="button"
                onClick={onPending}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-[8px] border border-line-strong bg-white px-3 font-heading text-[12.5px] font-bold text-ink transition-colors hover:border-pine hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine lg:min-h-9"
              >
                <Clock3 className="size-3.5 text-pine" aria-hidden />
                Mark as pending
              </button>
              <button
                type="button"
                onClick={onGiven}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-[8px] border border-line-strong bg-white px-3 font-heading text-[12.5px] font-bold text-ink transition-colors hover:border-pine hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine lg:min-h-9"
              >
                <PackageCheck className="size-3.5 text-pine" aria-hidden />
                Mark as given
              </button>
            </>
          ) : null}
          {listing.status === "pending" ? (
            <>
              <button
                type="button"
                onClick={onAvailable}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-[8px] border border-line-strong bg-white px-3 font-heading text-[12.5px] font-bold text-ink transition-colors hover:border-pine hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine lg:min-h-9"
              >
                <Clock3 className="size-3.5 text-pine" aria-hidden />
                Mark as available
              </button>
              <button
                type="button"
                onClick={onGiven}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-[8px] border border-line-strong bg-white px-3 font-heading text-[12.5px] font-bold text-ink transition-colors hover:border-pine hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine lg:min-h-9"
              >
                <PackageCheck className="size-3.5 text-pine" aria-hidden />
                Mark as given
              </button>
            </>
          ) : null}
          {listing.status === "given" ? (
            <button
              type="button"
              onClick={onAvailable}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[8px] border border-pine bg-pine px-3 font-heading text-[12.5px] font-bold text-white transition-colors hover:bg-pine-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine lg:min-h-9"
            >
              <Clock3 className="size-3.5 text-lime" aria-hidden />
              Put back on the board
            </button>
          ) : null}
        </div>
      </div>
    </li>
  );
}

export function MyListingsView() {
  const { ready, now, signedIn, currentUser, listings, setListingStatus } = useGreenList();

  if (!ready) {
    return (
      <main className="mx-auto max-w-[1100px] px-4 py-5 sm:px-6 lg:px-8" aria-busy="true">
        <div className="h-9 w-52 gl-skeleton rounded-lg bg-line motion-reduce:animate-none" />
        <div className="mt-2 h-4 w-80 max-w-full gl-skeleton rounded bg-line motion-reduce:animate-none" />
        <div className="mt-5 flex flex-col gap-2.5">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-[120px] gl-skeleton rounded-[10px] border border-line bg-white motion-reduce:animate-none"
            />
          ))}
        </div>
      </main>
    );
  }

  if (!signedIn) {
    return (
      <main className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <div className="gl-panel mx-auto flex max-w-xl flex-col items-center gap-3.5 px-6 py-9 text-center sm:px-10 sm:py-11">
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-pine-soft text-pine">
            <LayoutList className="size-5" aria-hidden />
          </span>
          <div className="flex flex-col gap-1.5">
            <h1 className="font-heading text-[1.6rem] font-black leading-[1.08] tracking-[-0.035em] text-ink sm:text-[1.85rem]">
              Sign in to see your listings
            </h1>
            <p className="mx-auto max-w-md text-[14px] leading-relaxed text-ink-soft">
              Everything you&apos;ve posted lives with your account: on the board, pending, or
              already handed over.
            </p>
          </div>
          <div className="mt-1 flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <Button
              label="Sign in"
              variant="primary"
              size="lg"
              href="/sign-in?next=%2Fmy-listings"
              as={Link}
              icon={<ArrowRight className="size-4" aria-hidden />}
            />
            <Button
              label="Browse the board"
              variant="secondary"
              size="lg"
              href="/browse"
              as={Link}
              icon={<Search className="size-4" aria-hidden />}
              className="bg-white"
            />
          </div>
        </div>
      </main>
    );
  }

  const mine = listings.filter((listing) => listing.giverId === currentUser.id);
  const pending = mine.filter((listing) => listing.status === "pending");
  const offBoard = mine.filter((listing) => {
    if (listing.status === "pending") return false;
    if (listing.status === "given" || listing.status === "reserved") return true;
    if (listing.status === "expired" || listing.status === "rehomed" || listing.status === "ended") {
      return true;
    }
    return getTiming(listing, now).kind === "expired";
  });
  const onBoard = mine.filter(
    (listing) => listing.status === "active" && getTiming(listing, now).kind !== "expired",
  );

  const groups = [
    {
      id: "on-board",
      title: "On the board",
      description: "Up for neighbors to find, ask for, or offer on.",
      items: onBoard,
      empty: "Nothing on the board right now.",
    },
    {
      id: "pending",
      title: "Pending",
      description: "Still visible, with the clock paused and new asks turned off.",
      items: pending,
      empty: "Nothing pending. Mark a listing as pending while you sort out a pickup.",
    },
    {
      id: "off-board",
      title: "Off the board",
      description: "Handed over, reserved, or past its deadline.",
      items: offBoard,
      empty: "Nothing off the board yet.",
    },
  ];

  return (
    <main className="mx-auto max-w-[1100px] px-4 pb-10 pt-4 sm:px-6 lg:px-8 lg:pb-14 lg:pt-6">
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <div>
          <h1 className="gl-display text-[1.8rem] text-ink sm:text-[2.1rem]">
            My <span className="gl-mark">listings</span>
          </h1>
          <p className="mt-1 max-w-xl text-[13.5px] leading-relaxed text-ink-soft sm:text-[14.5px]">
            What you&apos;ve posted as {currentUser.shortName}, grouped by where it is in the
            handoff.
          </p>
        </div>
        <p
          role="status"
          className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-ink-soft"
        >
          {mine.length} {mine.length === 1 ? "listing" : "listings"}
        </p>
      </div>

      {mine.length === 0 ? (
        <div className="gl-panel mt-5 flex flex-col items-center gap-3 px-6 py-10 text-center">
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-pine-soft text-pine">
            <LayoutList className="size-5" aria-hidden />
          </span>
          <h2 className="font-heading text-[1.3rem] font-extrabold tracking-[-0.02em] text-ink">
            Nothing posted yet
          </h2>
          <p className="max-w-sm text-[14px] leading-relaxed text-ink-soft">
            When you post something, it lands here with its status and anyone who has asked about
            it.
          </p>
          <Button
            label="Browse the board"
            variant="primary"
            href="/browse"
            as={Link}
            icon={<Search className="size-4" aria-hidden />}
          />
        </div>
      ) : (
        <div className="mt-5 flex flex-col gap-6">
          {groups.map((group) => (
            <section key={group.id} aria-labelledby={`group-${group.id}`}>
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <h2
                  id={`group-${group.id}`}
                  className="font-heading text-[1.15rem] font-black tracking-[-0.02em] text-ink"
                >
                  {group.title}
                </h2>
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-pine-soft px-1.5 font-heading text-[11px] font-extrabold text-pine">
                  {group.items.length}
                </span>
                <p className="w-full text-[12.5px] leading-snug text-ink-soft sm:w-auto">
                  {group.description}
                </p>
              </div>
              {group.items.length > 0 ? (
                <ul className="mt-2.5 flex flex-col gap-2.5">
                  {group.items.map((listing) => (
                    <ListingRow
                      key={listing.id}
                      listing={listing}
                      onAvailable={() => setListingStatus(listing.id, "available")}
                      onPending={() => setListingStatus(listing.id, "pending")}
                      onGiven={() => setListingStatus(listing.id, "given")}
                    />
                  ))}
                </ul>
              ) : (
                <p className="mt-2 rounded-[10px] border border-dashed border-line-strong bg-white/60 px-4 py-3 text-[13px] leading-relaxed text-ink-soft">
                  {group.empty}
                </p>
              )}
            </section>
          ))}
        </div>
      )}
    </main>
  );
}
