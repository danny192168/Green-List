'use client';

import { useMemo, useState, type Ref } from 'react';
import { ArrowUpDown, ChevronDown, Search, SearchX } from 'lucide-react';
import { Button } from '@astryxdesign/core/Button';
import { DropdownMenu, type DropdownMenuOption } from '@astryxdesign/core/DropdownMenu';
import { TextInput } from '@astryxdesign/core/TextInput';
import { EndingSoonShelf } from '@/components/EndingSoonShelf';
import { ListingCard } from '@/components/ListingCard';
import { CATEGORIES } from '@/lib/mock-data';
import { useGreenList } from '@/lib/store';
import { getTiming, isEndingSoon } from '@/lib/time';
import type { CategoryId, Listing } from '@/lib/types';

const SORTS = [
  {
    id: 'ending',
    label: 'Ending soon first',
    description: 'Deadlines at the top, then the newest',
  },
  {
    id: 'newest',
    label: 'Newest first',
    description: 'Freshly posted at the top',
  },
  {
    id: 'price',
    label: 'Lowest price first',
    description: 'Free things first, swaps last',
  },
] as const;

type SortId = (typeof SORTS)[number]['id'];
type CategoryFilter = 'all' | CategoryId;

function timeRank(listing: Listing, now: number): { group: number; key: number } {
  const timing = getTiming(listing, now);
  if (isEndingSoon(timing.kind) && timing.effectiveEndsAt != null) {
    return { group: 0, key: timing.effectiveEndsAt };
  }
  if (timing.kind === 'scheduled' && timing.effectiveEndsAt != null) {
    return { group: 1, key: timing.effectiveEndsAt };
  }
  return { group: 2, key: -listing.createdAt };
}

function priceValue(listing: Listing): number {
  if (listing.dealType === 'free') return 0;
  if (listing.dealType === 'sale') return listing.price ?? 0;
  return Number.MAX_SAFE_INTEGER;
}

function sortListings(listings: Listing[], sort: SortId, now: number): Listing[] {
  const copy = [...listings];
  if (sort === 'newest') return copy.sort((a, b) => b.createdAt - a.createdAt);
  if (sort === 'price') {
    return copy.sort(
      (a, b) => priceValue(a) - priceValue(b) || b.createdAt - a.createdAt,
    );
  }
  return copy.sort((a, b) => {
    const ra = timeRank(a, now);
    const rb = timeRank(b, now);
    return ra.group - rb.group || ra.key - rb.key || b.createdAt - a.createdAt;
  });
}

function matchesQuery(listing: Listing, query: string): boolean {
  if (!query) return true;
  const category = CATEGORIES.find((item) => item.id === listing.category)?.label ?? '';
  const haystack = [
    listing.title,
    listing.description,
    listing.area,
    listing.condition,
    listing.pickupNote,
    category,
    listing.dealType === 'free' ? 'free' : listing.dealType === 'swap' ? 'swap' : 'for sale',
  ]
    .join(' ')
    .toLowerCase();
  return query
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

function chipClass(active: boolean): string {
  return `inline-flex min-h-11 shrink-0 items-center rounded-full border-[1.5px] px-4 font-heading text-[13px] font-bold leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:min-h-9 ${
    active
      ? 'border-ink bg-ink text-paper'
      : 'border-rule-strong bg-paper text-ink-soft hover:border-ink hover:bg-marker hover:text-ink'
  }`;
}

function BrowseSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading the board">
      <div className="gl-paper border-b-[1.5px] border-ink">
        <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="h-3 w-56 animate-pulse rounded bg-rule motion-reduce:animate-none" />
          <div className="mt-6 h-14 w-[min(100%,460px)] animate-pulse rounded-lg bg-rule motion-reduce:animate-none sm:h-24" />
          <div className="mt-6 h-5 w-full max-w-xl animate-pulse rounded bg-rule motion-reduce:animate-none" />
          <div className="mt-2.5 h-5 w-full max-w-md animate-pulse rounded bg-rule motion-reduce:animate-none" />
        </div>
      </div>
      <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="h-[330px] animate-pulse rounded-[12px] border-[1.5px] border-rule bg-paper-soft motion-reduce:animate-none"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function BrowseView() {
  const { ready, now, publicListings } = useGreenList();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [sort, setSort] = useState<SortId>('ending');

  const endingSoon = useMemo(
    () =>
      publicListings
        .filter((listing) => isEndingSoon(getTiming(listing, now).kind))
        .sort((a, b) => {
          const ea = getTiming(a, now).effectiveEndsAt ?? Infinity;
          const eb = getTiming(b, now).effectiveEndsAt ?? Infinity;
          return ea - eb;
        }),
    [publicListings, now],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const matches = publicListings.filter((listing) => {
      if (category !== 'all' && listing.category !== category) return false;
      return matchesQuery(listing, needle);
    });
    return sortListings(matches, sort, now);
  }, [publicListings, category, query, sort, now]);

  const hasFilters = query.trim() !== '' || category !== 'all';
  const activeSort = SORTS.find((option) => option.id === sort) ?? SORTS[0];

  const stats = useMemo(
    () => [
      { value: publicListings.length, label: 'Up on the board' },
      { value: endingSoon.length, label: 'Ending soon' },
      {
        value: publicListings.filter((listing) => listing.dealType === 'free').length,
        label: 'Free right now',
      },
    ],
    [publicListings, endingSoon.length],
  );

  const sortItems: DropdownMenuOption[] = SORTS.map((option) => ({
    id: option.id,
    label: option.label,
    description: option.description,
    icon:
      option.id === sort ? (
        <span className="inline-block size-2 rounded-full bg-accent ring-1 ring-ink" aria-hidden />
      ) : (
        <span className="inline-block size-2 rounded-full border border-rule-strong" aria-hidden />
      ),
    onClick: () => setSort(option.id),
  }));

  if (!ready) return <BrowseSkeleton />;

  const clearFilters = () => {
    setQuery('');
    setCategory('all');
  };

  return (
    <main>
      {/* Masthead */}
      <section className="gl-paper relative overflow-hidden border-b-[1.5px] border-ink">
        <div className="mx-auto max-w-[1360px] px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:px-8 lg:pb-16 lg:pt-14">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(340px,0.85fr)] lg:gap-14 xl:gap-20">
            <div>
              <p className="inline-flex items-center gap-2 font-heading text-[13px] font-bold leading-none text-ink-soft">
                <span className="inline-block size-2.5 rounded-full border-[1.5px] border-ink bg-marker" aria-hidden />
                Portland, OR <span className="text-rule-strong" aria-hidden>/</span> Neighborhood board
              </p>
              <h1 className="gl-display mt-4 text-[2.7rem] text-ink sm:text-[3.9rem] lg:text-[4.65rem] xl:text-[5.2rem]">
                Good stuff,
                <br />
                <span className="gl-marker">going spare.</span>
              </h1>
              <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-ink-soft sm:text-[17.5px]">
                Give it away, sell it cheap, or swap it. Add a deadline if you need it gone by
                Friday — we&apos;ll show it to neighbors before time runs out.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href="#ending-soon"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-md font-heading text-sm font-extrabold text-ink underline decoration-marker decoration-[3px] underline-offset-4 transition-colors hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  See what&apos;s ending soon
                  <span aria-hidden>↓</span>
                </a>
                <a
                  href="#board"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-md font-heading text-sm font-bold text-ink-soft transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  Browse the whole board
                </a>
              </div>
            </div>

            {/* Today's slip */}
            <aside
              aria-label="Today on the board"
              className="relative mx-auto w-full max-w-[480px] lg:mx-0 lg:justify-self-end lg:rotate-[-1.1deg]"
            >
              <span className="absolute -top-3 left-5 z-10 inline-flex -rotate-2 items-center gap-1.5 rounded-[5px] border-[1.5px] border-ink bg-marker px-2.5 py-1 font-heading text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink shadow-[1.5px_1.5px_0_0_var(--gl-ink)]">
                Today on the board
              </span>
              <div className="gl-sheet overflow-hidden">
                <dl className="grid grid-cols-3 divide-x-[1.5px] divide-ink border-b-[1.5px] border-ink bg-paper-soft">
                  {stats.map((stat) => (
                    <div key={stat.label} className="px-3 pb-4 pt-7 sm:px-4">
                      <dd className="font-heading text-[2rem] font-black leading-none tracking-[-0.04em] text-ink sm:text-[2.2rem]">
                        {stat.value}
                      </dd>
                      <dt className="mt-1.5 text-[12px] font-semibold leading-snug text-ink-soft">
                        {stat.label}
                      </dt>
                    </div>
                  ))}
                </dl>
                <div className="hidden bg-paper-soft px-5 py-5 sm:block">
                  <p className="font-heading text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink-soft">
                    How it goes
                  </p>
                  <ol className="mt-3.5 flex flex-col gap-3">
                    {[
                      'Spot something you like.',
                      'Send a request, an offer, or a swap idea.',
                      'Agree on a pickup and hand it over.',
                    ].map((step, index) => (
                      <li key={step} className="flex items-start gap-3 text-[15px] leading-snug text-ink">
                        <span className="mt-px inline-flex size-6 shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink bg-marker font-heading text-[12px] font-extrabold text-ink">
                          {index + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                  <p className="mt-5 border-t border-dashed border-rule-strong pt-3.5 text-[13px] leading-relaxed text-ink-soft">
                    No shipping, and no payments through the site. You settle up in person when
                    you pick it up.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <EndingSoonShelf listings={endingSoon} />

      {/* The board */}
      <section id="board" aria-labelledby="board-heading" className="scroll-mt-24">
        <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
            <h2
              id="board-heading"
              className="font-heading text-[1.9rem] font-black leading-none tracking-[-0.035em] text-ink sm:text-[2.25rem]"
            >
              On the board <span className="gl-marker">right now</span>
            </h2>
            <p className="font-heading text-[12.5px] font-bold uppercase tracking-[0.08em] text-ink-soft">
              {hasFilters
                ? `${filtered.length} of ${publicListings.length} listings`
                : `${publicListings.length} listings`}
            </p>
          </div>

          {/* Filters */}
          <div className="mt-6 flex flex-col gap-4 rounded-[14px] border-[1.5px] border-ink bg-paper-soft p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <TextInput
                type="search"
                label="Search the board"
                isLabelHidden
                value={query}
                onChange={setQuery}
                placeholder="Search the board — try “lamp” or “free”"
                startIcon={<Search className="size-4" aria-hidden />}
                hasClear
                containerClassName="w-full sm:max-w-[360px]"
              />
              <div className="flex shrink-0 items-center gap-2">
                <DropdownMenu
                  items={sortItems}
                  placement="below"
                  alignment="end"
                  menuWidth={270}
                  header={
                    <div className="flex flex-col gap-1">
                      <p className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                        Sort the board
                      </p>
                      <p className="text-[13px] leading-relaxed text-ink-soft">
                        Ending soon first keeps deadlines at the top.
                      </p>
                    </div>
                  }
                  renderTrigger={(triggerProps) => {
                    const { ref, ...rest } = triggerProps;
                    return (
                      <button
                        {...rest}
                        ref={ref as Ref<HTMLButtonElement>}
                        type="button"
                        className="inline-flex min-h-11 items-center gap-2 rounded-[10px] border-[1.5px] border-ink bg-paper px-3.5 font-heading text-[13px] font-bold text-ink transition-colors hover:bg-marker focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-expanded:bg-marker sm:min-h-10"
                      >
                        <ArrowUpDown className="size-3.5 shrink-0" strokeWidth={2.4} aria-hidden />
                        <span className="text-ink-soft">Sort:</span>
                        <span>{activeSort.label}</span>
                        <ChevronDown className="size-4 shrink-0" aria-hidden />
                      </button>
                    );
                  }}
                />
              </div>
            </div>

            <div
              role="group"
              aria-label="Filter by category"
              className="gl-hide-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 py-0.5 lg:flex-wrap lg:overflow-visible"
            >
              <button
                type="button"
                aria-pressed={category === 'all'}
                onClick={() => setCategory('all')}
                className={chipClass(category === 'all')}
              >
                All
              </button>
              {CATEGORIES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={category === item.id}
                  onClick={() => setCategory(item.id)}
                  className={chipClass(category === item.id)}
                >
                  {item.shortLabel}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <div className="gl-sheet mt-7 flex flex-col items-center gap-4 px-6 py-12 text-center sm:py-16">
              <span className="inline-flex size-14 items-center justify-center rounded-full border-[1.5px] border-ink bg-coral-soft text-ink">
                <SearchX className="size-6" aria-hidden />
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-heading text-2xl font-extrabold tracking-[-0.025em] text-ink">
                  Nothing on the board matches that
                </h3>
                <p className="max-w-md text-[15px] leading-relaxed text-ink-soft">
                  Try a shorter search, or clear the filters to see everything that&apos;s up
                  right now.
                </p>
              </div>
              <Button label="Clear search and filters" variant="secondary" onClick={clearFilters} />
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
