"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Bike,
  BookOpen,
  Camera,
  ChevronDown,
  CookingPot,
  Headphones,
  ListFilter,
  Search,
  SearchX,
  Shirt,
  SlidersHorizontal,
  Sofa,
  X,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { ListingCard } from "@/components/ListingCard";
import { rememberBrowseHref } from "@/lib/browse-history";
import { AREAS_BY_CITY, CATEGORIES, CITIES } from "@/lib/mock-data";
import { useGreenList } from "@/lib/store";
import { getTiming, isEndingSoon } from "@/lib/time";
import type { CategoryId, Listing } from "@/lib/types";

const SORTS = [
  {
    id: "ending",
    label: "Ending soon first",
    short: "Ending soon",
  },
  {
    id: "newest",
    label: "Newest first",
    short: "Newest",
  },
  {
    id: "price",
    label: "Lowest price first",
    short: "Lowest price",
  },
] as const;

const DEALS = [
  { id: "all", label: "Any" },
  { id: "free", label: "Free" },
  { id: "sale", label: "For sale" },
  { id: "swap", label: "Swap" },
] as const;

const CATEGORY_ICONS: Record<CategoryId, LucideIcon> = {
  furniture: Sofa,
  electronics: Headphones,
  home: CookingPot,
  books: BookOpen,
  clothing: Shirt,
  outdoors: Bike,
  hobbies: Camera,
};

type SortId = (typeof SORTS)[number]["id"];
type DealFilter = (typeof DEALS)[number]["id"];
type CategoryFilter = "all" | CategoryId;

/** Areas available for a city filter (or every area when no city is picked). */
function areaOptions(city: string): readonly string[] {
  if (city && city in AREAS_BY_CITY) return AREAS_BY_CITY[city as keyof typeof AREAS_BY_CITY];
  return Array.from(new Set(Object.values(AREAS_BY_CITY).flat()));
}

function timeRank(listing: Listing, now: number): { group: number; key: number } {
  const timing = getTiming(listing, now);
  if (isEndingSoon(timing.kind) && timing.effectiveEndsAt != null) {
    return { group: 0, key: timing.effectiveEndsAt };
  }
  if (timing.kind === "scheduled" && timing.effectiveEndsAt != null) {
    return { group: 1, key: timing.effectiveEndsAt };
  }
  return { group: 2, key: -listing.createdAt };
}

function priceValue(listing: Listing): number {
  if (listing.dealType === "free") return 0;
  if (listing.dealType === "sale") return listing.price ?? 0;
  return Number.MAX_SAFE_INTEGER;
}

function sortListings(listings: Listing[], sort: SortId, now: number): Listing[] {
  const copy = [...listings];
  if (sort === "newest") return copy.sort((a, b) => b.createdAt - a.createdAt);
  if (sort === "price") {
    return copy.sort((a, b) => priceValue(a) - priceValue(b) || b.createdAt - a.createdAt);
  }
  return copy.sort((a, b) => {
    const ra = timeRank(a, now);
    const rb = timeRank(b, now);
    return ra.group - rb.group || ra.key - rb.key || b.createdAt - a.createdAt;
  });
}

function matchesQuery(listing: Listing, query: string): boolean {
  if (!query) return true;
  const category = CATEGORIES.find((item) => item.id === listing.category)?.label ?? "";
  const haystack = [
    listing.title,
    listing.description,
    listing.area,
    listing.city,
    listing.condition,
    listing.pickupNote,
    category,
    listing.dealType === "free" ? "free" : listing.dealType === "swap" ? "swap" : "for sale",
  ]
    .join(" ")
    .toLowerCase();
  return query
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

function chipClass(active: boolean): string {
  return `inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-full border px-3 font-heading text-[12.5px] font-bold leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:min-h-10 ${
    active
      ? "border-pine bg-pine text-white"
      : "border-line-strong bg-white text-ink-soft hover:border-pine hover:bg-pine-soft hover:text-ink"
  }`;
}

const SELECT_CLASS =
  "h-11 w-full appearance-none rounded-[8px] border border-line-strong bg-white pl-3 pr-8 text-[13.5px] font-semibold text-ink transition-colors hover:border-pine focus:border-pine focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-pine lg:h-10";

function FilterSelect({
  id,
  label,
  value,
  onChange,
  children,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={id}
        className="font-heading text-[11px] font-bold uppercase tracking-[0.1em] text-ink-soft"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={SELECT_CLASS}
        >
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-soft"
          aria-hidden
        />
      </div>
    </div>
  );
}

function RadioDot({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden
      className={`inline-flex size-4 shrink-0 items-center justify-center rounded-full border ${
        active ? "border-pine bg-pine" : "border-line-strong bg-white"
      }`}
    >
      {active ? <span className="size-1.5 rounded-full bg-lime" /> : null}
    </span>
  );
}

export function BrowseSkeleton() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading the board"
      className="mx-auto max-w-[1360px] px-4 pb-12 pt-5 sm:px-6 lg:px-8 lg:pb-16 lg:pt-6"
    >
      <div className="h-9 w-56 gl-skeleton rounded-lg bg-line motion-reduce:animate-none" />
      <div className="mt-2 h-4 w-80 max-w-full gl-skeleton rounded bg-line motion-reduce:animate-none" />
      <div className="mt-4 grid gap-4 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-5">
        <div className="hidden h-[480px] gl-skeleton rounded-[12px] border border-line bg-white motion-reduce:animate-none lg:block" />
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="h-[228px] gl-skeleton rounded-[10px] border border-line bg-white motion-reduce:animate-none sm:h-[250px]"
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export function BrowseView() {
  const { ready, now, publicListings } = useGreenList();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);

  // URL is the source of truth for every filter, so landing links, back/forward,
  // and shared links all land on the same board.
  const rawCategory = searchParams.get("category");
  const category: CategoryFilter = CATEGORIES.some((item) => item.id === rawCategory)
    ? (rawCategory as CategoryId)
    : "all";
  const rawDeal = searchParams.get("deal");
  const deal: DealFilter = DEALS.some((item) => item.id === rawDeal)
    ? (rawDeal as DealFilter)
    : "all";
  const rawSort = searchParams.get("sort");
  const sort: SortId = SORTS.some((item) => item.id === rawSort)
    ? (rawSort as SortId)
    : "ending";
  const rawCity = searchParams.get("city");
  const city = (CITIES as readonly string[]).includes(rawCity ?? "") ? (rawCity as string) : "";
  const areaChoices = areaOptions(city);
  const rawArea = searchParams.get("area");
  const area = rawArea && areaChoices.includes(rawArea) ? rawArea : "";
  const query = searchParams.get("q") ?? "";

  // Typing stays instant in a local field; the URL catches up alongside it.
  const [searchText, setSearchText] = useState(query);
  const [syncedQuery, setSyncedQuery] = useState(query);
  if (query !== syncedQuery) {
    setSyncedQuery(query);
    setSearchText(query);
  }

  const searchString = searchParams.toString();

  // Keep the current board URL so a listing's back link returns here.
  useEffect(() => {
    rememberBrowseHref(searchString ? `${pathname}?${searchString}` : pathname);
  }, [pathname, searchString]);

  useEffect(() => {
    if (!filtersOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFiltersOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    sheetRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [filtersOpen]);

  const needle = query.trim().toLowerCase();
  const filtered = sortListings(
    publicListings.filter((listing) => {
      if (category !== 'all' && listing.category !== category) return false;
      if (deal !== 'all' && listing.dealType !== deal) return false;
      if (city && listing.city !== city) return false;
      if (area && listing.area !== area) return false;
      return matchesQuery(listing, needle);
    }),
    sort,
    now,
  );

  const endingCount = useMemo(
    () => publicListings.filter((listing) => isEndingSoon(getTiming(listing, now).kind)).length,
    [publicListings, now],
  );

  const updateParams = (patch: Record<string, string>) => {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(patch)) {
      const isDefault =
        value === "" || value === "all" || (key === "sort" && value === "ending");
      if (isDefault) next.delete(key);
      else next.set(key, value);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const changeCity = (value: string) => {
    const nextAreas = areaOptions(value);
    const keepArea = area && nextAreas.includes(area);
    updateParams({ city: value, area: keepArea ? area : "" });
  };

  const activeFilterCount =
    (category !== "all" ? 1 : 0) +
    (deal !== "all" ? 1 : 0) +
    (city ? 1 : 0) +
    (area ? 1 : 0) +
    (sort !== "ending" ? 1 : 0);

  const hasFilters = query.trim() !== "" || activeFilterCount > 0;

  if (!ready) return <BrowseSkeleton />;

  const clearFilters = () => {
    setSearchText("");
    setSyncedQuery("");
    router.replace(pathname, { scroll: false });
  };

  const sidebar = (
    <div className="flex flex-col gap-4">
      <div>
        <p
          id="filter-category-label"
          className="font-heading text-[11px] font-bold uppercase tracking-[0.1em] text-ink-soft"
        >
          Category
        </p>
        <div role="group" aria-labelledby="filter-category-label" className="mt-1.5 flex flex-col gap-0.5">
          <button
            type="button"
            aria-pressed={category === "all"}
            onClick={() => updateParams({ category: "all" })}
            className={`flex min-h-11 w-full items-center gap-2.5 rounded-[8px] px-2.5 text-left font-heading text-[13.5px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine lg:min-h-10 ${
              category === "all" ? "bg-pine text-white" : "text-ink hover:bg-pine-soft"
            }`}
          >
            <ListFilter className="size-4 shrink-0" strokeWidth={2.3} aria-hidden />
            All categories
          </button>
          {CATEGORIES.map((item) => {
            const Icon = CATEGORY_ICONS[item.id];
            const active = category === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => updateParams({ category: item.id })}
                className={`flex min-h-11 w-full items-center gap-2.5 rounded-[8px] px-2.5 text-left font-heading text-[13.5px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine lg:min-h-10 ${
                  active ? "bg-pine text-white" : "text-ink hover:bg-pine-soft"
                }`}
              >
                <Icon
                  className={`size-4 shrink-0 ${active ? "text-lime" : "text-pine"}`}
                  strokeWidth={2.3}
                  aria-hidden
                />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-line pt-3.5">
        <p
          id="filter-deal-label"
          className="font-heading text-[11px] font-bold uppercase tracking-[0.1em] text-ink-soft"
        >
          Deal type
        </p>
        <div role="group" aria-labelledby="filter-deal-label" className="mt-1.5 flex flex-col gap-0.5">
          {DEALS.map((option) => {
            const active = deal === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => updateParams({ deal: option.id })}
                className={`flex min-h-11 w-full items-center gap-2.5 rounded-[8px] px-2.5 text-left font-heading text-[13.5px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine lg:min-h-10 ${
                  active ? "bg-pine-soft text-pine" : "text-ink hover:bg-pine-soft/60"
                }`}
              >
                <RadioDot active={active} />
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-line pt-3.5">
        <FilterSelect id="filter-city" label="City" value={city} onChange={changeCity}>
          <option value="">All cities</option>
          {CITIES.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </FilterSelect>
        <FilterSelect
          id="filter-area"
          label="Area"
          value={area}
          onChange={(value) => updateParams({ area: value })}
        >
          <option value="">All areas</option>
          {areaChoices.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </FilterSelect>
        <FilterSelect
          id="filter-sort"
          label="Sort"
          value={sort}
          onChange={(value) => updateParams({ sort: value })}
        >
          {SORTS.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </FilterSelect>
      </div>

    </div>
  );

  return (
    <main className="mx-auto max-w-[1360px] px-4 pb-10 pt-4 sm:px-6 lg:px-8 lg:pb-14 lg:pt-6">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <div>
          <h1 className="gl-display text-[1.8rem] text-ink sm:text-[2.1rem]">
            On the <span className="gl-mark">board</span>
          </h1>
          <p className="mt-1 max-w-2xl text-[13.5px] leading-relaxed text-ink-soft sm:text-[14.5px]">
            Everything neighbors are passing on in Baguio right now.{" "}
            {endingCount > 0 ? (
              <span className="font-semibold text-ink">
                {endingCount === 1 ? "1 listing is" : `${endingCount} listings are`} ending within
                24 hours.
              </span>
            ) : null}
          </p>
        </div>
        <p
          role="status"
          className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-ink-soft"
        >
          {hasFilters
            ? `${filtered.length} of ${publicListings.length} listings`
            : `${publicListings.length} listings`}
        </p>
      </div>

      {/* Mobile search + category strip + filter trigger */}
      <div className="mt-3 flex flex-col gap-2.5 lg:hidden">
        <TextInput
          type="search"
          label="Search the board"
          isLabelHidden
          size="lg"
          value={searchText}
          onChange={(value) => {
            setSearchText(value);
            updateParams({ q: value.trim() ? value : "" });
          }}
          placeholder="Try “lamp” or “free”"
          startIcon={<Search className="size-4" aria-hidden />}
          hasClear
          containerClassName="w-full"
        />
        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Filter by category"
            className="gl-hide-scrollbar gl-scroll-fade -ml-1 flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto px-1 py-0.5"
          >
            <button
              type="button"
              aria-pressed={category === "all"}
              onClick={() => updateParams({ category: "all" })}
              className={chipClass(category === "all")}
            >
              All
            </button>
            {CATEGORIES.map((item) => {
              const Icon = CATEGORY_ICONS[item.id];
              const active = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateParams({ category: item.id })}
                  className={chipClass(active)}
                >
                  <Icon className="size-3.5" aria-hidden />
                  {item.shortLabel}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            aria-haspopup="dialog"
            className="relative inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-pine bg-white px-3.5 font-heading text-[13px] font-bold text-pine transition-colors hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
          >
            <SlidersHorizontal className="size-4" strokeWidth={2.4} aria-hidden />
            Filters
            {activeFilterCount > 0 ? (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-pine px-1 font-heading text-[11px] font-extrabold leading-none text-lime">
                {activeFilterCount}
              </span>
            ) : null}
          </button>
        </div>
      </div>

      <div className="mt-3 lg:mt-4 lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start lg:gap-5">
        {/* Desktop filter sidebar */}
        <aside className="gl-panel sticky top-[72px] hidden max-h-[calc(100dvh-88px)] overflow-y-auto p-3.5 lg:block">
          <h2 className="mb-3 font-heading text-[15px] font-extrabold tracking-[-0.01em] text-ink">
            Filters
          </h2>
          {sidebar}
          {hasFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-[8px] border border-line-strong bg-white px-3 font-heading text-[13px] font-bold text-pine transition-colors hover:border-pine hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
            >
              <X className="size-3.5" aria-hidden />
              Clear filters
            </button>
          ) : null}
        </aside>

        <div className="min-w-0">
          {query.trim() ? (
            <div className="mb-3 flex items-center gap-2">
              <p className="text-[13px] text-ink-soft">
                Searching for{" "}
                <span className="font-heading font-extrabold text-ink">“{query.trim()}”</span>
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchText("");
                  updateParams({ q: "" });
                }}
                className="inline-flex min-h-11 items-center gap-1 rounded-full px-2 font-heading text-[12.5px] font-bold text-pine underline decoration-pine/40 underline-offset-4 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine lg:min-h-9"
              >
                <X className="size-3.5" aria-hidden />
                Clear
              </button>
            </div>
          ) : null}

          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-3 lg:gap-3.5 xl:grid-cols-4">
              {filtered.map((listing, index) => (
                <ListingCard
                  key={listing.id}
                  listing={listing}
                  headingLevel={2}
                  priority={index < 4}
                />
              ))}
            </div>
          ) : (
            <div className="gl-panel flex flex-col items-center gap-3 px-5 py-10 text-center sm:py-12">
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-pine-soft text-pine">
                <SearchX className="size-5" aria-hidden />
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="font-heading text-[1.3rem] font-extrabold tracking-[-0.02em] text-ink">
                  Nothing on the board matches that
                </h2>
                <p className="mx-auto max-w-md text-[14px] leading-relaxed text-ink-soft">
                  Try a shorter search, or clear the filters to see everything that&apos;s up
                  right now.
                </p>
              </div>
              <Button label="Clear search and filters" variant="primary" onClick={clearFilters} />
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter sheet */}
      {filtersOpen ? (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="filters-sheet-title"
        >
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setFiltersOpen(false)}
            className="absolute inset-0 cursor-default bg-ink/55"
          />
          <div
            ref={sheetRef}
            tabIndex={-1}
            className="absolute inset-x-0 bottom-0 flex max-h-[86dvh] flex-col rounded-t-[16px] bg-white pb-[env(safe-area-inset-bottom)] shadow-panel focus:outline-none"
          >
            <div className="shrink-0 px-4 pt-3">
              <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-line-strong" aria-hidden />
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2
                  id="filters-sheet-title"
                  className="font-heading text-[1.15rem] font-black tracking-[-0.02em] text-ink"
                >
                  Filters
                </h2>
                <button
                  type="button"
                  onClick={() => setFiltersOpen(false)}
                  aria-label="Close filters"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                >
                  <X className="size-5" aria-hidden />
                </button>
              </div>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-1">{sidebar}</div>
            <div className="flex shrink-0 gap-2 border-t border-line bg-white px-4 pb-4 pt-3">
              {hasFilters ? (
                <button
                  type="button"
                  onClick={() => {
                    clearFilters();
                    setFiltersOpen(false);
                  }}
                  className="inline-flex min-h-12 flex-1 items-center justify-center rounded-[8px] border border-line-strong bg-white px-3 font-heading text-[14px] font-bold text-pine transition-colors hover:border-pine hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                >
                  Clear all
                </button>
              ) : null}
              <Button
                label={`Show ${filtered.length} ${filtered.length === 1 ? "listing" : "listings"}`}
                variant="primary"
                size="lg"
                onClick={() => setFiltersOpen(false)}
                className="flex-1"
              />
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
