'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Clock3 } from 'lucide-react';
import { DealTag } from '@/components/DealTag';
import { giverFor } from '@/lib/display';
import { useGreenList } from '@/lib/store';
import { deadlineFlag, getTiming } from '@/lib/time';
import type { Listing } from '@/lib/types';

interface DeadlineTicketProps {
  listing: Listing;
  now: number;
}

/** A compact deadline ticket: photo, title, who it's from, and the coral clock strip. */
function DeadlineTicket({ listing, now }: DeadlineTicketProps) {
  const timing = getTiming(listing, now);
  const flag = deadlineFlag(timing);
  const giver = giverFor(listing);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[12px] border-[1.5px] border-ink bg-paper-soft shadow-[2px_2px_0_0_var(--gl-ink)] transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_var(--gl-ink)] has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="flex flex-1 items-stretch">
        <figure className="relative w-[88px] shrink-0 overflow-hidden border-r-[1.5px] border-ink bg-paper-deep sm:w-[96px]">
          <Image
            src={listing.photos[0].src}
            alt={listing.photos[0].alt}
            fill
            sizes="96px"
            className="object-cover"
          />
          <span className="absolute left-1.5 top-1.5 inline-flex">
            <DealTag dealType={listing.dealType} price={listing.price} size="sm" />
          </span>
        </figure>

        <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 px-3 py-3">
          <h3 className="font-heading text-[15px] font-extrabold leading-[1.14] tracking-[-0.015em] text-ink">
            <Link
              href={`/listing/${listing.id}`}
              className="line-clamp-2 outline-none after:absolute after:inset-0 after:z-10"
            >
              {listing.title}
            </Link>
          </h3>
          <p className="truncate text-[12.5px] leading-snug text-ink-soft">
            {giver.shortName} · {listing.area}
          </p>
        </div>
      </div>

      <p className="flex items-center gap-1.5 border-t-[1.5px] border-ink bg-coral px-3 py-2 font-heading text-[12.5px] font-extrabold leading-tight tracking-[-0.005em] text-ink">
        <Clock3 className="size-3.5 shrink-0" strokeWidth={2.6} aria-hidden />
        <span>{flag}</span>
      </p>
    </article>
  );
}

export function EndingSoonShelf({ listings }: { listings: Listing[] }) {
  const { now } = useGreenList();
  if (listings.length === 0) return null;

  return (
    <section
      id="ending-soon"
      aria-labelledby="ending-soon-heading"
      className="scroll-mt-24 border-b-[1.5px] border-ink bg-paper-deep"
    >
      <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8 lg:py-11">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <h2
            id="ending-soon-heading"
            className="font-heading text-[1.9rem] font-black leading-none tracking-[-0.035em] text-ink sm:text-[2.25rem]"
          >
            <span className="gl-marker-coral">Ending soon</span>
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-ink-soft">
            These have a clock on them. When the time runs out they come off the board — unless
            someone&apos;s already waiting, and the giver gets one extra day.
          </p>
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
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
