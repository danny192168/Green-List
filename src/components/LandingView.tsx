"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@astryxdesign/core/Button";
import {
  ArrowRight,
  Camera,
  Check,
  Handshake,
  LayoutGrid,
  MapPin,
  MessageCircle,
  Plus,
  Search,
  Store,
  type LucideIcon,
} from "lucide-react";
import { PatternContours, PatternRipples } from "@/components/AbstractPatterns";
import { EarlyNeighborSection } from "@/components/EarlyNeighborSection";
import { SupportSection } from "@/components/SupportSection";
import { Wordmark } from "@/components/Wordmark";
import { LANDING_AREAS } from "@/lib/mock-data";
import { useGreenList } from "@/lib/store";

const HOW_IT_WORKS: { title: string; body: string; Icon: LucideIcon }[] = [
  {
    title: "Put it on the shelf",
    body: "Snap a few photos, pick a condition, and choose Free, For sale, or Swap. Add a deadline only if you need it gone by a certain day.",
    Icon: Camera,
  },
  {
    title: "A neighbor asks",
    body: "Someone nearby sends a short note with when they could pick it up. You reply in the chat and decide who gets it.",
    Icon: MessageCircle,
  },
  {
    title: "Hand it over in person",
    body: "Meet at a porch, a lobby, or a public spot. The item moves on, your space opens up, and nothing useful goes to the trash.",
    Icon: Handshake,
  },
];

const SHELF_FUTURES = [
  "A shelf by the counter of a neighborhood shop",
  "A corner in a barangay hall or community center",
  "A drop spot in a condo, office, or school lobby",
];

/** Decorative shelf illustration for the hero: things waiting to be passed on. */
function ShelfIllustration() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 440 380"
      fill="none"
      className="mx-auto h-auto w-full max-w-[300px] drop-shadow-[0_28px_36px_rgba(0,0,0,0.32)] sm:max-w-[360px] lg:max-w-[430px]"
    >
      <rect
        x="24"
        y="20"
        width="392"
        height="340"
        rx="28"
        className="fill-pine-deep stroke-white/15"
        strokeWidth="1.5"
      />

      {/* Shelf planks */}
      <g className="stroke-white/20" strokeWidth="6" strokeLinecap="round">
        <line x1="56" y1="130" x2="384" y2="130" />
        <line x1="56" y1="236" x2="384" y2="236" />
        <line x1="56" y1="336" x2="384" y2="336" />
      </g>

      {/* Top shelf: lamp */}
      <path d="M58 92 H122 L134 50 H46 Z" className="fill-lime" />
      <path
        d="M74 78 H112"
        className="stroke-pine-deep/25"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line
        x1="90"
        y1="92"
        x2="90"
        y2="124"
        className="stroke-white"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <line
        x1="70"
        y1="126"
        x2="110"
        y2="126"
        className="stroke-white"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="130" cy="99" r="3" className="fill-white/70" />

      {/* Top shelf: books */}
      <rect x="214" y="88" width="20" height="36" rx="4" className="fill-lime" />
      <rect x="238" y="80" width="18" height="44" rx="4" className="fill-white/85" />
      <rect
        x="260"
        y="92"
        width="26"
        height="32"
        rx="4"
        className="fill-white/15 stroke-white/50"
        strokeWidth="2"
      />
      <rect x="290" y="86" width="16" height="38" rx="4" className="fill-lime/60" />

      {/* Middle shelf: radio */}
      <rect
        x="60"
        y="176"
        width="108"
        height="54"
        rx="10"
        className="fill-white/10 stroke-white/70"
        strokeWidth="3"
      />
      <circle cx="92" cy="203" r="16" className="fill-lime/80" />
      <circle cx="92" cy="203" r="5" className="fill-pine-deep" />
      <circle cx="142" cy="194" r="4" className="fill-white/80" />
      <circle cx="142" cy="212" r="4" className="fill-white/80" />
      <line
        x1="148"
        y1="176"
        x2="164"
        y2="154"
        className="stroke-white/70"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Middle shelf: clock */}
      <circle cx="262" cy="200" r="28" className="fill-white/10 stroke-lime" strokeWidth="3" />
      <path
        d="M262 200 V182 M262 200 L276 208"
        className="stroke-white"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line
        x1="246"
        y1="228"
        x2="240"
        y2="233"
        className="stroke-lime/80"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line
        x1="278"
        y1="228"
        x2="284"
        y2="233"
        className="stroke-lime/80"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Middle shelf: crate */}
      <rect
        x="318"
        y="184"
        width="58"
        height="48"
        rx="8"
        className="fill-white/10 stroke-white/70"
        strokeWidth="3"
      />
      <line
        x1="330"
        y1="200"
        x2="364"
        y2="200"
        className="stroke-white/45"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="330"
        y1="214"
        x2="364"
        y2="214"
        className="stroke-white/45"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Bottom shelf: box with a label */}
      <rect
        x="64"
        y="279"
        width="150"
        height="54"
        rx="8"
        className="fill-white/10 stroke-white/70"
        strokeWidth="3"
      />
      <rect x="58" y="269" width="162" height="18" rx="7" className="fill-lime" />
      <rect x="84" y="299" width="46" height="20" rx="4" className="fill-white/85" />
      <line
        x1="92"
        y1="306"
        x2="120"
        y2="306"
        className="stroke-pine-deep/60"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="92"
        y1="312"
        x2="112"
        y2="312"
        className="stroke-pine-deep/60"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Bottom shelf: folded stack */}
      <rect x="252" y="320" width="116" height="12" rx="6" className="fill-white/20 stroke-white/50" strokeWidth="2" />
      <rect x="262" y="306" width="96" height="12" rx="6" className="fill-lime/70" />
      <rect x="256" y="292" width="108" height="12" rx="6" className="fill-white/20 stroke-white/50" strokeWidth="2" />

      {/* Soft handoff ripples */}
      <g className="stroke-lime/35" strokeWidth="2">
        <circle cx="408" cy="66" r="18" />
        <circle cx="408" cy="66" r="30" />
        <circle cx="32" cy="316" r="14" />
      </g>
      <circle cx="408" cy="66" r="4" className="fill-lime/70" />
    </svg>
  );
}

/** Decorative product preview: real UI pieces, no live listing cards. */
function BoardPeek() {
  return (
    <div
      aria-hidden
      className="relative mx-auto w-full max-w-[560px] overflow-hidden rounded-[14px] border border-line bg-white shadow-panel"
    >
      {/* Browser bar */}
      <div className="flex items-center gap-2 border-b border-line bg-paper px-3 py-2.5">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </span>
        <span className="mx-auto inline-flex items-center rounded-full border border-line bg-white px-3 py-1 font-heading text-[11px] font-bold text-ink-soft">
          greenlist — the neighborhood shelf
        </span>
      </div>

      {/* Mini header */}
      <div className="flex items-center gap-2 bg-pine px-3 py-2.5">
        <Wordmark tone="light" />
        <span className="ml-auto rounded-full bg-white/15 px-2.5 py-1 font-heading text-[11px] font-bold text-white/90">
          Browse
        </span>
        <span className="rounded-full bg-lime px-2.5 py-1 font-heading text-[11px] font-extrabold text-ink">
          + Post
        </span>
      </div>

      {/* Mini search + filters */}
      <div className="px-3 pt-3">
        <div className="flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-2 text-[12px] text-ink-soft">
          <Search className="size-3.5" aria-hidden />
          Search the shelf — try &ldquo;lamp&rdquo;
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {["All", "Free", "For sale", "Swap", "Furniture", "Ending soon"].map((label, index) => (
            <span
              key={label}
              className={`rounded-full px-2.5 py-1 font-heading text-[11px] font-bold leading-none ${
                index === 0
                  ? "bg-pine text-white"
                  : index === 4
                    ? "bg-pine-soft text-pine"
                    : "border border-line bg-white text-ink-soft"
              }`}
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* UI fragments: photo viewer, ask panel, chat bubble */}
      <div className="grid grid-cols-[1.08fr_0.92fr] gap-2.5 p-3">
        <div className="flex flex-col gap-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] border border-line bg-pine-soft">
            <span className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/80" />
            <span className="absolute bottom-7 left-1/2 h-2 w-24 -translate-x-1/2 rounded-full bg-pine/25" />
            <span className="absolute left-2 top-2 rounded-full bg-lime px-2 py-1 font-heading text-[11px] font-extrabold leading-none text-ink">
              Free
            </span>
            <span className="absolute right-2 top-1/2 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 font-heading text-[12px] font-bold text-ink shadow-card">
              ‹
            </span>
            <span className="absolute right-2 bottom-2 rounded-full bg-white/95 px-2 py-1 font-heading text-[11px] font-bold leading-none text-ink shadow-card">
              1 of 3
            </span>
          </div>
          <div className="flex gap-1.5">
            <span className="h-9 flex-1 rounded-[6px] border-2 border-pine bg-pine-soft" />
            <span className="h-9 flex-1 rounded-[6px] border border-line bg-paper" />
            <span className="h-9 flex-1 rounded-[6px] border border-line bg-paper" />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="rounded-[10px] border border-line bg-white p-2.5 shadow-card">
            <span className="inline-flex rounded-full bg-pine-soft px-2 py-1 font-heading text-[11px] font-bold leading-none text-pine">
              Trancoville, Baguio
            </span>
            <div className="mt-2 h-2.5 w-4/5 rounded-full bg-line-strong" />
            <div className="mt-1.5 h-2.5 w-3/5 rounded-full bg-line" />
            <div className="mt-2 flex flex-wrap gap-1">
              <span className="rounded-full border border-line bg-paper px-2 py-1 font-heading text-[11px] font-bold leading-none text-ink-soft">
                Repairable
              </span>
              <span className="rounded-full border border-line bg-paper px-2 py-1 font-heading text-[11px] font-bold leading-none text-ink-soft">
                Good
              </span>
            </div>
            <span className="mt-2.5 inline-flex h-8 w-full items-center justify-center rounded-[6px] bg-lime font-heading text-[11px] font-extrabold text-ink">
              Ask for it
            </span>
          </div>

          <div className="rounded-[10px] border border-line bg-pine-soft p-2 shadow-card">
            <div className="flex items-start gap-1.5">
              <span className="mt-1 size-4 shrink-0 rounded-full bg-pine/25" />
              <p className="rounded-[8px] rounded-tl-none bg-white px-2 py-1.5 text-[11px] leading-snug text-ink shadow-card">
                Hi! Could I pick this up Saturday morning?
              </p>
            </div>
            <div className="mt-1.5 flex items-start justify-end gap-1.5">
              <p className="rounded-[8px] rounded-tr-none bg-pine px-2 py-1.5 text-[11px] leading-snug text-white">
                Sure. I&apos;m home until noon.
              </p>
            </div>
            <div className="mt-2 flex items-center gap-1.5 rounded-full border border-line bg-white px-2.5 py-1.5">
              <span className="text-[11px] text-ink-soft">Write a reply…</span>
              <span className="ml-auto size-4 rounded-full bg-lime" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LandingView() {
  const router = useRouter();
  const { ready, publicListings, signedIn } = useGreenList();
  const [query, setQuery] = useState("");

  const areaCounts = LANDING_AREAS.map((name) => ({
    name,
    count: ready ? publicListings.filter((listing) => listing.area === name).length : 0,
  }));

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const q = query.trim();
    router.push(q ? `/browse?q=${encodeURIComponent(q)}` : "/browse");
  };

  const handlePost = () => {
    if (signedIn) router.push("/post");
    else router.push("/sign-in?next=%2Fpost");
  };

  const primaryLinkClass =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] bg-lime px-5 font-heading text-[15px] font-extrabold text-ink shadow-[inset_0_0_0_1px_rgba(14,75,54,0.28)] transition-colors hover:bg-lime-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime";

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-pine text-white">
        <PatternContours className="text-lime opacity-[0.13]" />
        <div className="relative mx-auto grid max-w-[1360px] items-center gap-8 px-4 pb-11 pt-9 sm:px-6 sm:pb-12 sm:pt-11 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-10 lg:px-8 lg:pb-14 lg:pt-12">
          <div>
            <h1 className="gl-display text-[2.45rem] text-white sm:text-[3.15rem] lg:text-[3.45rem] xl:text-[3.85rem]">
              A shelf for the things you&apos;re{" "}
              <span className="gl-mark">done with</span>.
            </h1>
            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-white/85 sm:text-[16.5px]">
              GreenList is a shared shelf for Baguio. Put the things you no longer need up for
              neighbors to take, buy cheap, or swap. Or find something you do need, without buying
              new.
            </p>

            <form
              onSubmit={submitSearch}
              role="search"
              className="mt-5 flex max-w-xl items-center gap-1.5 rounded-[12px] bg-white p-1.5 shadow-[0_16px_36px_-18px_rgba(0,0,0,0.55)]"
            >
              <label htmlFor="hero-search" className="sr-only">
                Search the shelf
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

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <Link href="/browse" className={primaryLinkClass}>
                <LayoutGrid className="size-4" strokeWidth={2.4} aria-hidden />
                Browse the board
                <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden />
              </Link>
              <button
                type="button"
                onClick={handlePost}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] border border-white/40 px-5 font-heading text-[15px] font-bold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
              >
                <Plus className="size-4" strokeWidth={2.6} aria-hidden />
                Post something
              </button>
            </div>

            <p className="mt-3 text-[13px] font-semibold text-white/80">
              {ready
                ? `${publicListings.length} things on the shelf right now · Free, for sale, or swap`
                : "Free, for sale, or swap. Pick whatever fits."}
            </p>
          </div>

          <div className="relative">
            <ShelfIllustration />
          </div>
        </div>
      </section>

      {/* Story */}
      <section
        aria-labelledby="story-heading"
        className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14"
      >
        <div className="grid gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
          <div>
            <h2
              id="story-heading"
              className="gl-display text-[2rem] leading-[1.04] text-ink sm:text-[2.5rem]"
            >
              It started with a <span className="gl-mark">shelf</span>.
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-soft">
              Useful to you once. Still useful to someone else. The idea is old, simple, and easy
              to join.
            </p>
          </div>

          <div className="flex flex-col gap-4 text-[15.5px] leading-[1.65] text-ink">
            <p>
              Look around your place. Some things still work, but you don&apos;t use them anymore.
              Throwing them out feels wrong. Keeping them just takes up room.
            </p>
            <p>
              In Japan, some neighbors share a small shelf in a hallway or lobby. You leave
              something you&apos;re done with on the shelf. Someone who needs it takes it. No one
              has to throw away something that still works, and homes stay a little lighter.
            </p>
            <p>
              GreenList is that shelf, moved online. Instead of one corner that only a few people
              walk past, the shelf is open to more neighbors across Baguio. You post what you&apos;re
              ready to pass on. Someone nearby sees it, asks for it, and you arrange a pickup.
            </p>
            <p>
              Free, for sale, or swap. Add a deadline if you need it gone before the weekend.
              Leave it off if you&apos;re in no hurry.
            </p>
            <p>
              One day, we&apos;d like to set up real shelf corners too: a small spot in a shop, a
              barangay hall, or a building lobby where things can be dropped off and picked up. The
              online board can point to them. For now, the shelf lives here.
            </p>

            <aside className="rounded-[12px] border border-line bg-pine-soft p-4 sm:p-5">
              <p className="font-heading text-[15px] font-extrabold leading-snug tracking-[-0.01em] text-ink">
                GreenList is new, and that&apos;s on purpose.
              </p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">
                It hasn&apos;t figured everything out yet. It&apos;s meant to be shaped by the
                people who live here, so if you see a way to make it better, tell us.
              </p>
              <Link
                href="#participate"
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-[8px] font-heading text-[13.5px] font-extrabold text-pine underline decoration-lime decoration-[3px] underline-offset-4 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
              >
                Add your note to the shelf
                <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        aria-labelledby="how-heading"
        className="relative overflow-hidden bg-pine-deep text-white"
      >
        <PatternRipples className="text-lime opacity-[0.12]" />
        <div className="relative mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="max-w-2xl">
            <h2
              id="how-heading"
              className="gl-display text-[2rem] leading-[1.04] text-white sm:text-[2.45rem]"
            >
              How the shelf <span className="gl-mark">works</span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-white/80">
              Post it, talk it over, meet up. No shipping, no fees on Free or Swap, and GreenList
              never holds your money.
            </p>
          </div>

          <ol className="mt-6 grid gap-3 md:grid-cols-3">
            {HOW_IT_WORKS.map((step, index) => (
              <li
                key={step.title}
                className="flex flex-col rounded-[12px] border border-white/15 bg-white/[0.06] p-4 sm:p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-lime text-ink">
                    <step.Icon className="size-5" strokeWidth={2.2} aria-hidden />
                  </span>
                  <span className="font-heading text-[12px] font-extrabold text-white/55">
                    Step {index + 1}
                  </span>
                </div>
                <h3 className="mt-3 font-heading text-[1.08rem] font-extrabold leading-snug tracking-[-0.015em] text-white">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/80">{step.body}</p>
              </li>
            ))}
          </ol>

          <p className="mt-4 flex max-w-3xl items-start gap-2.5 rounded-[10px] border border-white/15 bg-white/[0.06] px-3.5 py-3 text-[13px] leading-relaxed text-white/85">
            <Check className="mt-0.5 size-4 shrink-0 text-lime" strokeWidth={3} aria-hidden />
            <span>
              GreenList doesn&apos;t take payments, hold money, or arrange shipping. You agree on a
              pickup spot, check the item over, and settle up when you meet.
            </span>
          </p>
        </div>
      </section>

      {/* Made for Baguio + future shelf corners */}
      <section
        aria-labelledby="baguio-heading"
        className="relative overflow-hidden border-b border-line bg-pine-soft"
      >
        <PatternContours className="text-pine opacity-[0.08]" />
        <div className="relative mx-auto grid max-w-[1360px] gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 lg:px-8 lg:py-14">
          <div>
            <h2
              id="baguio-heading"
              className="gl-display text-[2rem] leading-[1.04] text-ink sm:text-[2.4rem]"
            >
              Made for <span className="gl-mark">Baguio</span>, one pickup at a time.
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-soft">
              GreenList starts here because the city is a patchwork of close-knit barangays and
              nearby towns. Passing something on works best when the handoff is short: a few
              streets away, on the way home, or at a spot you both already know.
            </p>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-soft">
              Listings show your barangay or area and a pickup note, never an exact address. You
              decide where to meet.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {areaCounts.map(({ name, count }) => (
                <Link
                  key={name}
                  href={`/browse?area=${encodeURIComponent(name)}`}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line-strong bg-white px-3.5 font-heading text-[13px] font-bold text-ink transition-colors hover:border-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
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
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-pine-soft text-pine">
              <Store className="size-5" strokeWidth={2.2} aria-hidden />
            </span>
            <h3 className="mt-3 font-heading text-[1.3rem] font-black leading-tight tracking-[-0.03em] text-ink sm:text-[1.45rem]">
              Future shelf corners
            </h3>
            <p className="mt-1.5 max-w-lg text-[14px] leading-relaxed text-ink-soft">
              An online board can only do so much. The longer idea is to pair it with small
              physical shelves around town, so someone without a phone or a stable address can
              still take part. A few shapes that could work:
            </p>
            <ul className="mt-3 flex flex-col gap-1.5">
              {SHELF_FUTURES.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2.5 text-[13.5px] leading-snug text-ink"
                >
                  <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                    <Check className="size-3" strokeWidth={3} aria-hidden />
                  </span>
                  {line}
                </li>
              ))}
            </ul>
            <Link
              href="#participate"
              className="mt-4 inline-flex min-h-11 w-fit items-center gap-1.5 rounded-[8px] font-heading text-[13.5px] font-extrabold text-pine underline decoration-lime decoration-[3px] underline-offset-4 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
            >
              Suggest a shelf spot
              <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Subtle site preview */}
      <section
        aria-labelledby="peek-heading"
        className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14"
      >
        <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-10">
          <div>
            <h2
              id="peek-heading"
              className="gl-display text-[2rem] leading-[1.04] text-ink sm:text-[2.4rem]"
            >
              A small peek at the <span className="gl-mark">board</span>
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-soft">
              No live listings on this page right now. This is the feel of the place: a search
              bar, simple filters, photos you can flip through, and a quiet chat to arrange a
              pickup.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <Link href="/browse" className={primaryLinkClass}>
                Browse the real board
                <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden />
              </Link>
              <Link
                href="/post"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] border border-line-strong bg-white px-5 font-heading text-[15px] font-bold text-pine transition-colors hover:border-pine hover:bg-pine-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
              >
                <Plus className="size-4" strokeWidth={2.6} aria-hidden />
                Post something
              </Link>
            </div>
            <p className="mt-3 text-[13px] leading-snug text-ink-soft">
              You land already signed in as a demo neighbor, so you can click around right away.
            </p>
          </div>

          <div className="min-w-0">
            <BoardPeek />
            <p className="sr-only">
              A small preview of the GreenList interface: a search bar, category and deal filters,
              a photo viewer with thumbnails, an Ask for it button, and a sample chat thread.
            </p>
          </div>
        </div>
      </section>

      {/* Early neighbors + note wall */}
      <EarlyNeighborSection />

      {/* Fund the project */}
      <SupportSection />

      {/* Closing call to action */}
      <section className="relative overflow-hidden bg-pine-deep text-white">
        <PatternContours className="text-lime opacity-[0.12]" />
        <div className="relative mx-auto flex max-w-[1360px] flex-col items-start gap-6 px-4 py-9 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-8 lg:py-11">
          <div>
            <h2 className="gl-display text-[1.85rem] text-white sm:text-[2.2rem]">
              Clear some space.
              <br />
              <span className="gl-mark">Pass something on.</span>
            </h2>
            <p className="mt-2.5 max-w-lg text-[14.5px] leading-relaxed text-white/85">
              Post one thing you&apos;re ready to let go of, or browse what neighbors have on the
              shelf. Someone nearby is probably already looking for it.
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
