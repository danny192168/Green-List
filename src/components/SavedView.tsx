'use client';

import Link from 'next/link';
import { Button } from '@astryxdesign/core/Button';
import { Heart } from 'lucide-react';
import { ListingCard } from '@/components/ListingCard';
import { useGreenList } from '@/lib/store';

export function SavedView() {
  const { ready, savedIds, publicListings } = useGreenList();

  if (!ready) {
    return (
      <main className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8" aria-busy="true">
        <div className="h-12 w-72 animate-pulse rounded-lg bg-rule motion-reduce:animate-none" />
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-[330px] animate-pulse rounded-[12px] border-[1.5px] border-rule bg-paper-soft motion-reduce:animate-none"
            />
          ))}
        </div>
      </main>
    );
  }

  const saved = publicListings.filter((listing) => savedIds.has(listing.id));
  const offBoardCount = [...savedIds].filter(
    (id) => !publicListings.some((listing) => listing.id === id),
  ).length;

  return (
    <main className="mx-auto max-w-[1360px] px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pb-24 lg:pt-12">
      <h1 className="gl-display mt-3 text-[2.5rem] text-ink sm:text-[3.2rem]">
        Saved for <span className="gl-marker">later</span>
      </h1>
      <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-ink-soft">
        A shortlist of things you might want. Saving doesn&apos;t hold an item — someone else can
        still ask for it — so don&apos;t wait too long if it has a deadline.
      </p>
      <p className="mt-3 font-heading text-[12.5px] font-bold uppercase tracking-[0.08em] text-ink-soft">
        {saved.length === 0 ? 'Nothing saved yet' : `${saved.length} saved`}
      </p>

      {saved.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {saved.map((listing) => (
            <ListingCard key={listing.id} listing={listing} headingLevel={2} />
          ))}
        </div>
      ) : (
        <div className="gl-sheet mt-8 flex max-w-xl flex-col items-center gap-4 px-6 py-10 text-center sm:py-12">
          <span className="inline-flex size-14 items-center justify-center rounded-full border-[1.5px] border-ink bg-marker text-ink">
            <Heart className="size-6" strokeWidth={2.4} aria-hidden />
          </span>
          <div className="flex flex-col gap-1.5">
            <h2 className="font-heading text-2xl font-extrabold tracking-[-0.025em] text-ink">
              Nothing saved yet
            </h2>
            <p className="text-[15px] leading-relaxed text-ink-soft">
              Tap the heart on anything you&apos;d like to come back to. It&apos;ll wait for you
              here while it&apos;s still on the board.
            </p>
          </div>
          <Button
            label="Browse the board"
            variant="primary"
            href="/"
            as={Link}
            icon={<Heart className="size-4" aria-hidden />}
          />
        </div>
      )}

      {offBoardCount > 0 ? (
        <p className="mt-8 max-w-xl text-sm leading-relaxed text-ink-soft">
          {offBoardCount === 1
            ? 'One saved item is no longer on the board, so it has been tucked away.'
            : `${offBoardCount} saved items are no longer on the board, so they have been tucked away.`}
        </p>
      ) : null}
    </main>
  );
}
