"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import { DealTag } from "@/components/DealTag";
import { giverFor } from "@/lib/display";
import { useGreenList } from "@/lib/store";
import { deadlineFlag, getTiming } from "@/lib/time";
import type { Listing } from "@/lib/types";

interface DeadlineTicketProps {
  listing: Listing;
  now: number;
}

/** A compact deadline ticket: photo, deal tag, title, who it's from, and the coral clock pill. */
export function DeadlineTicket({ listing, now }: DeadlineTicketProps) {
  const timing = getTiming(listing, now);
  const flag = deadlineFlag(timing);
  const giver = giverFor(listing);

  return (
    <article className="group relative isolate flex h-full flex-col overflow-hidden rounded-[10px] border border-line bg-white shadow-card transition-[transform,box-shadow,border-color] duration-150 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card-hover has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-pine motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="flex flex-1 items-start gap-2.5 p-2.5">
        <figure className="relative size-[64px] shrink-0 overflow-hidden rounded-[9px] bg-pine-soft sm:size-[72px]">
          <Image
            src={listing.photos[0].src}
            alt={listing.photos[0].alt}
            fill
            unoptimized={listing.photos[0].src.startsWith('data:')}
            sizes="72px"
            className="object-cover"
          />
        </figure>

        <div className="flex min-w-0 flex-1 flex-col items-start gap-1 py-0.5">
          <DealTag dealType={listing.dealType} price={listing.price} size="sm" />
          <h3 className="font-heading text-[14px] font-extrabold leading-[1.18] tracking-[-0.015em] text-ink">
            <Link
              href={`/listing/${listing.id}`}
              className="line-clamp-2 outline-none after:absolute after:inset-0 after:z-10"
            >
              {listing.title}
            </Link>
          </h3>
          <p className="w-full truncate text-[12px] leading-snug text-ink-soft">
            {giver.shortName} · {listing.area}
          </p>
        </div>
      </div>

      {flag ? (
        <p className="flex items-center gap-1.5 border-t border-coral-ink/10 bg-coral px-2.5 py-1.5 font-heading text-[12px] font-bold leading-tight text-ink">
          <Clock3 className="size-3.5 shrink-0" strokeWidth={2.6} aria-hidden />
          <span className="truncate">{flag}</span>
        </p>
      ) : null}
    </article>
  );
}

export function EndingSoonShelf({
  listings,
  showAllLink = false,
}: {
  listings: Listing[];
  showAllLink?: boolean;
}) {
  const { now } = useGreenList();
  if (listings.length === 0) return null;

  return (
    <section
      id="ending-soon"
      aria-labelledby="ending-soon-heading"
      className="scroll-mt-20 border-y border-line bg-pine-soft"
    >
      <div className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <div>
            <h2
              id="ending-soon-heading"
              className="flex items-center gap-2 font-heading text-[1.35rem] font-black leading-none tracking-[-0.03em] text-ink sm:text-[1.55rem]"
            >
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-coral text-ink">
                <Clock3 className="size-4" strokeWidth={2.6} aria-hidden />
              </span>
              Ending soon
            </h2>
            <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-ink-soft sm:text-[14px]">
              These have a clock on them. When the time runs out they come off the board, unless
              someone&apos;s already waiting. In that case the giver gets one extra day.
            </p>
          </div>
          {showAllLink ? (
            <Link
              href="/browse?sort=ending"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-pine/25 bg-white px-3.5 font-heading text-[13px] font-bold text-pine transition-colors hover:border-pine hover:bg-pine hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:min-h-9"
            >
              See all ending soon
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          ) : null}
        </div>

        <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {listings.map((listing) => (
            <li key={listing.id}>
              <DeadlineTicket listing={listing} now={now} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
