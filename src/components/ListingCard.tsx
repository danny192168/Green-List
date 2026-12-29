"use client";

import Image from "next/image";
import Link from "next/link";
import { Avatar } from "@astryxdesign/core/Avatar";
import { Clock3 } from "lucide-react";
import { DealTag } from "@/components/DealTag";
import { SaveButton } from "@/components/SaveButton";
import { CATEGORIES, USERS } from "@/lib/mock-data";
import { useGreenList } from "@/lib/store";
import {
  deadlineFlag,
  formatTimeLeft,
  getTiming,
  type Timing,
} from "@/lib/time";
import type { Listing } from "@/lib/types";

interface ListingCardProps {
  listing: Listing;
  /** Cards sit under an h2 section on the board (h3) and directly under the h1 on Saved (h2). */
  headingLevel?: 2 | 3;
}

function categoryLabel(listing: Listing): string {
  return CATEGORIES.find((category) => category.id === listing.category)?.label ?? "";
}

function giverFor(listing: Listing) {
  return USERS.find((user) => user.id === listing.giverId) ?? USERS[0];
}

/** The right-hand footer note: a soft deadline for long-running listings, otherwise the category. */
function footerNote(timing: Timing, listing: Listing): string {
  if (timing.kind === "none") return "Until it's gone";
  if (timing.kind === "scheduled" && timing.msLeft != null) {
    return `Ends in ${formatTimeLeft(timing.msLeft)}`;
  }
  return categoryLabel(listing);
}

export function ListingCard({ listing, headingLevel = 3 }: ListingCardProps) {
  const { now, currentUser } = useGreenList();
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const timing = getTiming(listing, now);
  const flag = deadlineFlag(timing);
  const giver = giverFor(listing);
  const own = listing.giverId === currentUser.id;
  const href = `/listing/${listing.id}`;

  return (
    <article className="gl-card group relative flex flex-col overflow-hidden has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-accent">
      <figure className="relative aspect-[4/3] overflow-hidden border-b border-ink/15 bg-paper-deep">
        <Image
          src={listing.photos[0].src}
          alt={listing.photos[0].alt}
          fill
          sizes="(min-width: 1280px) 330px, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span className="absolute left-3 top-3 z-10 inline-flex shadow-[1.5px_1.5px_0_0_var(--gl-ink)]">
          <DealTag dealType={listing.dealType} price={listing.price} size="md" />
        </span>
        <span className="absolute right-3 top-3 z-20 inline-flex">
          <SaveButton listingId={listing.id} title={listing.title} />
        </span>
      </figure>

      {flag ? (
        <p className="flex items-center gap-1.5 border-b border-ink/15 bg-coral px-4 py-2 font-heading text-[12.5px] font-bold leading-tight text-ink">
          <Clock3 className="size-3.5 shrink-0" strokeWidth={2.5} aria-hidden />
          <span>{flag}</span>
        </p>
      ) : null}

      <section className="flex flex-1 flex-col gap-2 p-4 pt-3.5">
        <Heading className="font-heading text-[1.12rem] font-extrabold leading-[1.16] tracking-[-0.02em] text-ink">
          <Link
            href={href}
            className="line-clamp-2 outline-none after:absolute after:inset-0 after:z-0"
          >
            {listing.title}
          </Link>
        </Heading>
        <p className="line-clamp-1 text-[13px] leading-snug text-ink-soft">
          {listing.area} · {listing.condition}
        </p>
        <footer className="mt-auto flex items-center justify-between gap-3 pt-2.5">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-[12.5px] font-semibold text-ink-soft">
            <Avatar name={giver.name} size="xsm" />
            <span className="truncate">
              {own ? `${giver.shortName} (you)` : giver.shortName}
            </span>
          </span>
          <span className="shrink-0 font-heading text-[11px] font-bold uppercase tracking-[0.055em] text-ink-soft">
            {footerNote(timing, listing)}
          </span>
        </footer>
      </section>
    </article>
  );
}
