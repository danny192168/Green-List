"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock3, LoaderCircle } from "lucide-react";
import { DealTag } from "@/components/DealTag";
import { SaveButton } from "@/components/SaveButton";
import { useGreenList } from "@/lib/store";
import { deadlineShortFlag, getTiming } from "@/lib/time";
import type { Listing } from "@/lib/types";

interface ListingCardProps {
  listing: Listing;
  /** Cards sit under an h2 section on browse and landing (h3) and directly under the h1 on Saved (h2). */
  headingLevel?: 2 | 3;
  /** First-row cards on desktop load eagerly. */
  priority?: boolean;
}

export function ListingCard({ listing, headingLevel = 3, priority = false }: ListingCardProps) {
  const { now } = useGreenList();
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const timing = getTiming(listing, now);
  const pending = listing.status === "pending";
  const flag = pending ? null : deadlineShortFlag(timing);
  const href = `/listing/${listing.id}`;

  return (
    <article className="gl-card group relative isolate flex flex-col overflow-hidden has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-pine">
      <figure className="relative aspect-[4/3] overflow-hidden bg-pine-soft">
        <Image
          src={listing.photos[0].src}
          alt={listing.photos[0].alt}
          fill
          priority={priority}
          unoptimized={listing.photos[0].src.startsWith('data:')}
          sizes="(min-width: 1280px) 280px, (min-width: 1024px) 30vw, (min-width: 640px) 31vw, 48vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        {pending ? (
          <span className="absolute left-2 top-2 z-10 inline-flex items-center gap-1 rounded-full bg-pine px-2.5 py-1 font-heading text-[11px] font-bold uppercase leading-none tracking-[0.06em] text-white shadow-card">
            <LoaderCircle className="size-3" strokeWidth={2.8} aria-hidden />
            Pending
          </span>
        ) : flag ? (
          <span className="absolute bottom-2 left-2 z-10 inline-flex max-w-[calc(100%-1rem)] items-center gap-1 rounded-full bg-coral px-2 py-1 font-heading text-[11px] font-bold leading-none text-ink shadow-card">
            <Clock3 className="size-3 shrink-0" strokeWidth={2.6} aria-hidden />
            <span className="truncate">{flag}</span>
          </span>
        ) : null}
        <span className="absolute right-2 top-2 z-20 inline-flex">
          <SaveButton listingId={listing.id} title={listing.title} />
        </span>
      </figure>

      <section className="flex flex-1 flex-col gap-1 p-2.5 sm:p-3">
        <div className="flex">
          <DealTag dealType={listing.dealType} price={listing.price} size="md" />
        </div>
        <Heading className="font-heading text-[14.5px] font-extrabold leading-[1.22] tracking-[-0.015em] text-ink sm:text-[15.5px]">
          <Link
            href={href}
            className="line-clamp-2 outline-none after:absolute after:inset-0 after:z-0"
          >
            {listing.title}
          </Link>
        </Heading>
        <p className="truncate text-[12px] leading-snug text-ink-soft sm:text-[12.5px]">
          {listing.area}, {listing.city} · {listing.condition}
        </p>
      </section>
    </article>
  );
}
