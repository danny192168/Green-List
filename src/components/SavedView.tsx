'use client';

import Link from 'next/link';
import { Button } from '@astryxdesign/core/Button';
import { ArrowRight, Heart, Search } from 'lucide-react';
import { ListingCard } from '@/components/ListingCard';
import { useGreenList } from '@/lib/store';

export function SavedView() {
  const { ready, signedIn, savedIds, publicListings } = useGreenList();

  if (!ready) {
    return (
      <main className="mx-auto max-w-[1360px] px-4 pb-12 pt-5 sm:px-6 lg:px-8 lg:pb-16 lg:pt-6" aria-busy="true">
        <div className="h-10 w-64 gl-skeleton rounded-lg bg-line motion-reduce:animate-none" />
        <div className="mt-2 h-4 w-96 max-w-full gl-skeleton rounded bg-line motion-reduce:animate-none" />
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-[228px] gl-skeleton rounded-[10px] border border-line bg-white motion-reduce:animate-none sm:h-[250px]"
            />
          ))}
        </div>
      </main>
    );
  }

  if (!signedIn) {
    return (
      <main className="mx-auto max-w-[1360px] px-4 pb-12 pt-5 sm:px-6 lg:px-8 lg:pb-16 lg:pt-6">
        <div className="gl-panel mx-auto flex max-w-xl flex-col items-center gap-3.5 px-6 py-9 text-center sm:px-10 sm:py-11">
          <span className="inline-flex size-14 items-center justify-center rounded-full bg-pine-soft text-pine">
            <Heart className="size-6" strokeWidth={2.3} aria-hidden />
          </span>
          <div className="flex flex-col gap-2">
            <h1 className="font-heading text-[1.6rem] font-black leading-[1.08] tracking-[-0.035em] text-ink sm:text-[1.85rem]">
              Sign in to see what you&apos;ve saved
            </h1>
            <p className="mx-auto max-w-md text-[14px] leading-relaxed text-ink-soft">
              Saved items live with your account. Pick a demo account and your shortlist comes
              right back.
            </p>
          </div>
          <div className="mt-1 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <Button
              label="Sign in"
              variant="primary"
              size="lg"
              href="/sign-in?next=%2Fsaved"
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

  const saved = publicListings.filter((listing) => savedIds.has(listing.id));
  const offBoardCount = [...savedIds].filter(
    (id) => !publicListings.some((listing) => listing.id === id),
  ).length;

  return (
    <main className="mx-auto max-w-[1360px] px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pb-24 lg:pt-11">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <h1 className="gl-display text-[1.8rem] text-ink sm:text-[2.1rem]">
            Saved for <span className="gl-mark">later</span>
          </h1>
          <p className="mt-1 max-w-xl text-[13.5px] leading-relaxed text-ink-soft sm:text-[14.5px]">
            A shortlist of things you might want. Saving doesn&apos;t hold an item — someone else
            can still ask for it — so don&apos;t wait too long if it has a deadline.
          </p>
        </div>
        <p
          role="status"
          className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-ink-soft"
        >
          {saved.length === 0 ? 'Nothing saved yet' : `${saved.length} saved`}
        </p>
      </div>

      {saved.length > 0 ? (
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-4">
          {saved.map((listing, index) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              headingLevel={2}
              priority={index < 4}
            />
          ))}
        </div>
      ) : (
        <div className="gl-panel mt-4 flex max-w-xl flex-col items-center gap-3.5 px-6 py-9 text-center sm:px-10 sm:py-10">
          <span className="inline-flex size-14 items-center justify-center rounded-full bg-pine-soft text-pine">
            <Heart className="size-6" strokeWidth={2.3} aria-hidden />
          </span>
          <div className="flex flex-col gap-2">
            <h2 className="font-heading text-[1.35rem] font-extrabold tracking-[-0.025em] text-ink">
              Nothing saved yet
            </h2>
            <p className="mx-auto max-w-sm text-[14px] leading-relaxed text-ink-soft">
              Tap the heart on anything you&apos;d like to come back to. It&apos;ll wait for you
              here while it&apos;s still on the board.
            </p>
          </div>
          <Button
            label="Browse the board"
            variant="primary"
            href="/browse"
            as={Link}
            icon={<Search className="size-4" aria-hidden />}
          />
        </div>
      )}

      {offBoardCount > 0 ? (
        <p className="mt-5 max-w-xl text-[13px] leading-relaxed text-ink-soft">
          {offBoardCount === 1
            ? 'One saved item is no longer on the board, so it has been tucked away.'
            : `${offBoardCount} saved items are no longer on the board, so they have been tucked away.`}
        </p>
      ) : null}
    </main>
  );
}
