"use client";

import { useMemo, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@astryxdesign/core/Button";
import {
  Bike,
  BookOpen,
  ArrowRight,
  Camera,
  Check,
  Clock3,
  CookingPot,
  Handshake,
  Headphones,
  MapPin,
  Plus,
  Search,
  Shirt,
  LayoutGrid,
  Sofa,
  type LucideIcon,
} from "lucide-react";
import { EndingSoonShelf } from "@/components/EndingSoonShelf";
import { ListingCard } from "@/components/ListingCard";
import { formatPeso } from "@/lib/display";
import { LANDING_AREAS } from "@/lib/mock-data";
import { useGreenList } from "@/lib/store";
import { deadlineFlag, getTiming, isEndingSoon } from "@/lib/time";
import type { CategoryId } from "@/lib/types";

const CATEGORY_TILES: { id: CategoryId; label: string; Icon: LucideIcon }[] = [
  { id: "furniture", label: "Furniture", Icon: Sofa },
  { id: "electronics", label: "Electronics", Icon: Headphones },
  { id: "home", label: "Home & kitchen", Icon: CookingPot },
  { id: "books", label: "Books & media", Icon: BookOpen },
  { id: "clothing", label: "Clothing", Icon: Shirt },
  { id: "outdoors", label: "Outdoors", Icon: Bike },
  { id: "hobbies", label: "Hobbies", Icon: Camera },
];

const POPULAR_SEARCHES = ["lamp", "chair", "books", "bike", "free"];

const STEPS: { title: string; body: string }[] = [
  {
    title: "Post what you're done with",
    body: "Snap a photo, write a line or two, and choose Free, For sale, or Swap. Leave the end date off if you're in no rush.",
  },
  {
    title: "Neighbors ask, offer, or propose a swap",
    body: "They send a note with when they could collect it. Nothing is locked in until you say yes.",
  },
  {
    title: "Hand it over and clear some space",
    body: "Agree on a porch pickup or a corner to meet. You settle up in person; GreenList doesn't take a cut.",
  },
];

export function LandingView() {
  const router = useRouter();
  const { ready, now, publicListings, signedIn } = useGreenList();
  const [query, setQuery] = useState("");

  // The collage is decorative, but its deadline pill reflects a real listing
  // so the time it shows stays honest as the clock ticks.
  const sofa = publicListings.find((listing) => listing.id === "emerald-sofa");
  const sofaFlag = sofa ? deadlineFlag(getTiming(sofa, now)) : null;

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

  const fresh = useMemo(
    () => [...publicListings].sort((a, b) => b.createdAt - a.createdAt).slice(0, 8),
    [publicListings],
  );

  const areaCounts = useMemo(
    () =>
      LANDING_AREAS.map((name) => ({
        name,
        count: publicListings.filter((listing) => listing.area === name).length,
      })),
    [publicListings],
  );

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const q = query.trim();
    router.push(q ? `/browse?q=${encodeURIComponent(q)}` : "/browse");
  };

  const handlePost = () => {
    if (signedIn) router.push("/post");
    else router.push("/sign-in?next=%2Fpost");
  };

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-pine text-white">
        <div className="relative mx-auto grid max-w-[1360px] items-center gap-8 px-4 pb-10 pt-8 sm:px-6 sm:pb-11 sm:pt-9 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10 lg:px-8 lg:pb-12 lg:pt-10">
          <div>
            <h1 className="gl-display text-[2.4rem] text-white sm:text-[3.15rem] lg:text-[3.65rem] xl:text-[4rem]">
              Give it away.
              <br />
              Sell it cheap.
              <br />
              <span className="gl-mark">Or swap it.</span>
            </h1>
            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-white/85 sm:text-[16.5px]">
              Your neighbors are looking for what you&apos;re done with. Post it with a photo,
              pick Free, For sale, or Swap, and add a deadline if you need it gone by Friday.
            </p>

            <form
              onSubmit={submitSearch}
              role="search"
              className="mt-5 flex max-w-xl items-center gap-1.5 rounded-[12px] bg-white p-1.5 shadow-[0_16px_36px_-18px_rgba(0,0,0,0.55)]"
            >
              <label htmlFor="hero-search" className="sr-only">
                Search the board
              </label>
              <Search className="ml-2 size-[18px] shrink-0 text-ink-soft" aria-hidden />
              <input
                id="hero-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="What are you looking for?"
                className="h-11 min-w-0 flex-1 bg-transparent px-1.5 text-[15px] text-ink outline-none placeholder:text-ink-soft"
              />
              <button
                type="submit"
                className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-[8px] bg-lime px-4 font-heading text-[14px] font-extrabold text-ink transition-colors hover:bg-lime-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:px-5"
              >
                <Search className="size-4" aria-hidden />
                Search
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <Link
                href="/browse"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-lime px-5 font-heading text-[15px] font-extrabold text-ink shadow-[inset_0_0_0_1px_rgba(14,75,54,0.28)] transition-colors hover:bg-lime-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
              >
                <LayoutGrid className="size-4" strokeWidth={2.4} aria-hidden />
                Browse all listings
                <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden />
              </Link>
              <span className="text-[13px] font-semibold text-white/85">
                {ready
                  ? `${publicListings.length} things on the board right now`
                  : "See everything neighbors have posted"}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[13px] text-white/80">
              <span className="font-semibold">Popular right now:</span>
              {POPULAR_SEARCHES.map((term) => (
                <Link
                  key={term}
                  href={`/browse?q=${encodeURIComponent(term)}`}
                  className="inline-flex min-h-11 items-center rounded-full bg-white/10 px-3 font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime sm:min-h-8 sm:px-2.5"
                >
                  {term}
                </Link>
              ))}
            </div>
          </div>

          {/* Decorative pile of recent finds */}
          <div
            aria-hidden
            className="relative mx-auto hidden aspect-[10/9] w-full max-w-[360px] sm:block lg:max-w-[400px]"
          >
            <div className="absolute right-0 top-[4%] w-[68%] rotate-[2.5deg] overflow-hidden rounded-[18px] border-[5px] border-white bg-white shadow-[0_26px_50px_-22px_rgba(0,0,0,0.65)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] bg-pine-deep">
                <Image
                  src="/photos/sofa.jpg"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 270px, 260px"
                  className="object-cover"
                />
                <span className="absolute bottom-2 left-2 rounded-full bg-lime px-2.5 py-1 font-heading text-[12px] font-extrabold leading-none text-ink">
                  Free
                </span>
              </div>
            </div>

            <div className="absolute bottom-[2%] left-0 z-10 w-[55%] -rotate-[3deg] overflow-hidden rounded-[14px] border-[5px] border-white bg-white shadow-[0_24px_46px_-22px_rgba(0,0,0,0.6)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-pine-deep">
                <Image
                  src="/photos/mustard-chair.jpg"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 210px, 200px"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-2 pb-1 pt-1.5">
                <span className="truncate font-heading text-[12.5px] font-extrabold text-ink">
                  Mustard reading chair
                </span>
                <span className="rounded-full bg-pine px-2 py-0.5 font-heading text-[12px] font-extrabold leading-none text-white">
                  {formatPeso(1200)}
                </span>
              </div>
            </div>

            {sofaFlag ? (
              <div className="absolute left-[2%] top-[2%] z-20 inline-flex items-center gap-1.5 rounded-full bg-coral px-3 py-1.5 font-heading text-[12px] font-extrabold text-ink shadow-[0_10px_20px_-10px_rgba(0,0,0,0.5)]">
                <Clock3 className="size-3.5" strokeWidth={2.6} />
                {sofaFlag}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section aria-labelledby="categories-heading" className="mx-auto max-w-[1360px] px-4 pt-7 sm:px-6 lg:px-8 lg:pt-9">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
          <h2
            id="categories-heading"
            className="font-heading text-[1.35rem] font-black tracking-[-0.03em] text-ink sm:text-[1.55rem]"
          >
            Shop by category
          </h2>
          <Link
            href="/browse"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-[8px] border border-line-strong bg-white px-3.5 font-heading text-[13.5px] font-bold text-pine shadow-card transition-colors hover:border-pine hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
          >
            <LayoutGrid className="size-4" strokeWidth={2.4} aria-hidden />
            Browse everything
            <ArrowRight className="size-3.5" strokeWidth={2.4} aria-hidden />
          </Link>
        </div>
        <div className="gl-hide-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-2.5 sm:overflow-visible sm:px-0 lg:grid-cols-7">
          {CATEGORY_TILES.map(({ id, label, Icon }) => (
            <Link
              key={id}
              href={`/browse?category=${id}`}
              className="group flex min-w-[88px] shrink-0 flex-col items-center gap-1.5 rounded-[10px] border border-line bg-white px-2 py-2.5 text-center shadow-card transition-[transform,box-shadow,border-color] hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-pine-soft text-pine transition-colors group-hover:bg-lime group-hover:text-ink">
                <Icon className="size-[18px]" strokeWidth={2.2} aria-hidden />
              </span>
              <span className="font-heading text-[12px] font-bold leading-tight text-ink">
                {label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Ending soon shelf */}
      <div className="mt-7 lg:mt-9">
        {ready ? (
          <EndingSoonShelf listings={endingSoon} showAllLink />
        ) : (
          <div
            className="h-[196px] gl-skeleton border-y border-line bg-pine-soft motion-reduce:animate-none"
            aria-hidden
          />
        )}
      </div>

      {/* Fresh on the board */}
      <section aria-labelledby="fresh-heading" className="mx-auto max-w-[1360px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            <h2
              id="fresh-heading"
              className="font-heading text-[1.4rem] font-black tracking-[-0.03em] text-ink sm:text-[1.65rem]"
            >
              Fresh on the board
            </h2>
            <p className="mt-1 max-w-xl text-[13.5px] leading-relaxed text-ink-soft sm:text-[14.5px]">
              The newest things neighbors in Baguio have posted.
            </p>
          </div>
          <span className="hidden sm:inline-flex">
            <Button
              label={ready ? `See all ${publicListings.length} listings` : "See all listings"}
              variant="secondary"
              href="/browse"
              as={Link}
              className="bg-white"
            />
          </span>
        </div>

        {ready ? (
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 xl:grid-cols-4">
            {fresh.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <div
            className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 xl:grid-cols-4"
            aria-hidden
          >
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="h-[228px] gl-skeleton rounded-[10px] border border-line bg-white motion-reduce:animate-none sm:h-[250px]"
              />
            ))}
          </div>
        )}

        <div className="mt-4 flex sm:hidden">
          <Button
            label={ready ? `See all ${publicListings.length} listings` : "See all listings"}
            variant="secondary"
            href="/browse"
            as={Link}
            className="w-full bg-white"
          />
        </div>
      </section>

      {/* How it goes */}
      <section aria-labelledby="how-heading" className="border-y border-line bg-pine-soft">
        <div className="mx-auto max-w-[1360px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
          <h2
            id="how-heading"
            className="font-heading text-[1.4rem] font-black tracking-[-0.03em] text-ink sm:text-[1.65rem]"
          >
            How it goes
          </h2>
          <p className="mt-1 max-w-xl text-[13.5px] leading-relaxed text-ink-soft sm:text-[14.5px]">
            Three steps, no shipping, and no fees on Free or Swap.
          </p>
          <ol className="mt-4 grid gap-2.5 sm:gap-3 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="flex flex-col rounded-[12px] border border-line bg-white p-4 shadow-card"
              >
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-pine font-heading text-[13.5px] font-extrabold text-lime">
                  {index + 1}
                </span>
                <h3 className="mt-2.5 font-heading text-[1.02rem] font-extrabold leading-snug tracking-[-0.015em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-ink-soft">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Neighborhoods + handoff note */}
      <section className="mx-auto grid max-w-[1360px] gap-3 px-4 py-7 sm:gap-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-9">
        <div className="gl-panel flex flex-col justify-center p-4 sm:p-5">
          <h2 className="font-heading text-[1.3rem] font-black leading-tight tracking-[-0.03em] text-ink sm:text-[1.45rem]">
            Around Baguio
          </h2>
          <p className="mt-1.5 max-w-lg text-[14px] leading-relaxed text-ink-soft">
            Start with the areas closest to you. Every listing shows its barangay and pickup notes,
            never an exact address.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {areaCounts.map(({ name, count }) => (
              <Link
                key={name}
                href={`/browse?area=${encodeURIComponent(name)}`}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line-strong bg-white px-3.5 font-heading text-[13px] font-bold text-ink transition-colors hover:border-pine hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
              >
                <MapPin className="size-4 text-pine" aria-hidden />
                {name}
                {ready ? (
                  <span className="font-sans text-[12px] font-semibold text-ink-soft">
                    {count}
                  </span>
                ) : null}
              </Link>
            ))}
          </div>
        </div>

        <div className="gl-panel flex flex-col justify-center p-4 sm:p-5">
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-pine-soft text-pine">
            <Handshake className="size-[18px]" strokeWidth={2.2} aria-hidden />
          </span>
          <h2 className="mt-3 font-heading text-[1.3rem] font-black leading-tight tracking-[-0.03em] text-ink sm:text-[1.45rem]">
            Handoffs happen in person
          </h2>
          <p className="mt-1.5 max-w-lg text-[14px] leading-relaxed text-ink-soft">
            GreenList doesn&apos;t take payments, hold money, or arrange shipping. You agree on a
            pickup spot, check the item over, and settle up when you meet.
          </p>
          <ul className="mt-3 flex flex-col gap-1.5">
            {[
              "No fees on Free or Swap listings",
              "For sale items are paid in person or by GCash",
              "Porch pickups and public meetups both work",
            ].map((line) => (
              <li key={line} className="flex items-start gap-2.5 text-[13.5px] leading-snug text-ink">
                <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                  <Check className="size-3" strokeWidth={3} aria-hidden />
                </span>
                {line}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="relative overflow-hidden bg-pine-deep text-white">
        <div className="relative mx-auto flex max-w-[1360px] flex-col items-start gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-8 lg:py-10">
          <div>
            <h2 className="gl-display text-[1.8rem] text-white sm:text-[2.15rem]">
              Clear some space.
              <br />
              <span className="gl-mark">Pass something on.</span>
            </h2>
            <p className="mt-2.5 max-w-lg text-[14.5px] leading-relaxed text-white/85">
              It takes a couple of minutes to post something, and someone nearby is probably
              already looking for it.
            </p>
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center">
            <Button
              label="Post something"
              variant="primary"
              size="lg"
              icon={<Plus className="size-4.5" aria-hidden />}
              onClick={handlePost}
              className="focus-visible:outline-lime"
            />
            <Link
              href="/browse"
              className="inline-flex min-h-12 items-center justify-center rounded-[8px] border border-white/45 px-5 font-heading text-[15px] font-bold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              Browse the board
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
