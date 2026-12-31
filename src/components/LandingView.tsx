"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Camera,
  Check,
  Handshake,
  LayoutGrid,
  MessageCircle,
  Plus,
  Search,
  type LucideIcon,
} from "lucide-react";
import { BackdropShapes } from "@/components/BackdropShapes";
import { ContributeSection } from "@/components/ContributeSection";
import { useGreenList } from "@/lib/store";

const HOW_IT_WORKS: { title: string; body: string; Icon: LucideIcon }[] = [
  {
    title: "List it",
    body: "Snap a few photos, pick a condition, and choose Free, For sale, or Swap. Add a deadline only if it needs to go by a certain day.",
    Icon: Camera,
  },
  {
    title: "A neighbor asks",
    body: "They send a short note with when they could pick it up. You reply in the chat and decide who gets it.",
    Icon: MessageCircle,
  },
  {
    title: "Hand it over in person",
    body: "Meet at a porch, a lobby, or a public spot. The item moves on, your space opens up, and nothing useful goes to the trash.",
    Icon: Handshake,
  },
];

const STORY_PARAGRAPHS = [
  "I don't remember exactly where I first heard about it, but some people in Japan keep a small shared shelf in their apartment building, maybe by the lobby or the hallway. You leave something you don't need anymore. Someone else takes it. Nobody has to throw away something that still works, and the place stays a little less crowded.",
  "That idea stuck with me. I kept looking around and seeing the same thing everywhere: things that are still useful get thrown out, or they sit in a corner for years while we wish we had more space. It feels wasteful, but honestly, it's also just annoying.",
  "So GreenList is my attempt at moving that shared shelf online. Instead of one shelf in one building that only a few people walk past, the whole city can use it. Post something you're done with, and someone nearby can ask for it. Maybe someday there will be real shelf corners around Baguio too. For now, the shelf is here.",
  "GreenList is still a very new idea. It's not finished, and it probably doesn't have everything you'd expect yet. If you try it and something feels confusing or missing, tell me. The ideas board below and the bug report page are there for exactly that.",
];

export function LandingView() {
  const router = useRouter();
  const { ready, publicListings, signedIn } = useGreenList();
  const [query, setQuery] = useState("");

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
    "inline-flex min-h-12 w-full min-[460px]:w-auto items-center justify-center gap-2 rounded-[8px] bg-lime px-5 font-heading text-[15px] font-extrabold text-ink shadow-[inset_0_0_0_1px_rgba(14,75,54,0.28)] transition-colors hover:bg-lime-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime";

  const secondaryLinkClass =
    "inline-flex min-h-12 w-full min-[460px]:w-auto items-center justify-center gap-2 rounded-[8px] border px-5 font-heading text-[15px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-pine text-white">
        <BackdropShapes variant="hero" />
        <div className="relative mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-7 px-4 pb-9 pt-7 sm:gap-8 sm:px-6 sm:pb-12 sm:pt-11 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-12 lg:px-8 lg:pb-14 lg:pt-12">
          <div className="min-w-0">
            <h1 className="gl-display text-[clamp(2.05rem,10.6vw,2.45rem)] text-white sm:text-[3.15rem] lg:text-[3.45rem] xl:text-[3.85rem]">
              A shelf for the things you&apos;re{" "}
              <span className="gl-mark">done with</span>.
            </h1>
            <p className="mt-3.5 max-w-xl text-[15.5px] leading-[1.65] text-white/85 sm:mt-4 sm:text-[16.5px] sm:leading-relaxed">
              GreenList is a shared board for Baguio. Give away what you no longer need, sell it
              cheap, or swap it with a neighbor. Or find something you do need without buying it
              new.
            </p>

            <form
              onSubmit={submitSearch}
              role="search"
              className="mt-5 flex max-w-xl flex-col gap-1.5 rounded-[12px] bg-white p-1.5 shadow-[0_16px_36px_-18px_rgba(0,0,0,0.55)] min-[400px]:flex-row min-[400px]:items-center"
            >
              <div className="flex min-h-11 min-w-0 flex-1 items-center gap-1.5">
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
              </div>
              <button
                type="submit"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-[8px] bg-lime px-4 font-heading text-[14px] font-extrabold text-ink transition-colors hover:bg-lime-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine min-[400px]:px-5"
              >
                <Search className="size-4" aria-hidden />
                Search
              </button>
            </form>

            <div className="mt-4 flex flex-col gap-2.5 min-[460px]:flex-row min-[460px]:flex-wrap min-[460px]:items-center">
              <Link href="/browse" className={primaryLinkClass}>
                <LayoutGrid className="size-4" strokeWidth={2.4} aria-hidden />
                Browse the board
                <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden />
              </Link>
              <button
                type="button"
                onClick={handlePost}
                className={`${secondaryLinkClass} border-white/40 text-white hover:border-white hover:bg-white/10`}
              >
                <Plus className="size-4" strokeWidth={2.6} aria-hidden />
                Post something
              </button>
            </div>

            <p className="mt-3 text-[13px] font-semibold text-white/80">
              {ready
                ? `${publicListings.length} things listed right now · Free, for sale, or swap`
                : "Free, for sale, or swap. Pick whatever fits."}
            </p>
          </div>

          <figure className="relative mx-auto w-full min-w-0 max-w-[560px] lg:justify-self-end">
            <div className="rotate-[-1.5deg] rounded-[16px] bg-white p-2 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.65)] sm:p-2.5">
              <Image
                src="/photos/hero-freecycle.jpg"
                alt="Second-hand clothes, baby items, textbooks, and a sofa: examples of things neighbors pass on instead of throwing away."
                width={1080}
                height={561}
                priority
                sizes="(min-width: 640px) 560px, 92vw"
                className="h-auto w-full rounded-[10px] object-cover"
              />
            </div>
            <figcaption className="mx-auto mt-5 max-w-[440px] text-center text-[13px] leading-snug text-white/80 sm:mt-6">
              Clothes, baby gear, textbooks, furniture. All things neighbors pass on.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Story */}
      <section aria-labelledby="story-heading" className="bg-paper">
        <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="max-w-[740px]">
            <h2
              id="story-heading"
              className="gl-display text-[2rem] leading-[1.04] text-ink sm:text-[2.5rem]"
            >
              Why it <span className="gl-mark">started</span>?
            </h2>
            <div className="mt-5 flex max-w-[560px] flex-col gap-4 text-[15.5px] leading-[1.7] text-ink sm:text-[16.5px]">
              {STORY_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        aria-labelledby="how-heading"
        className="relative overflow-hidden bg-pine-deep text-white"
      >
        <BackdropShapes variant="steps" />
        <div className="relative mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="max-w-2xl">
            <h2
              id="how-heading"
              className="gl-display text-[2rem] leading-[1.04] text-white sm:text-[2.45rem]"
            >
              How the board <span className="gl-mark">works</span>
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

      {/* Screenshot preview */}
      <section aria-labelledby="preview-heading" className="relative overflow-hidden bg-white">
        <BackdropShapes variant="preview" />
        <div className="relative mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <h2 id="preview-heading" className="sr-only">
            GreenList on a laptop and a phone
          </h2>
          <figure className="mx-auto max-w-[940px]">
            <div className="relative pb-8 sm:pb-12">
              <div className="w-full rotate-[-0.8deg] overflow-hidden rounded-[12px] border border-line bg-white shadow-[0_36px_70px_-32px_rgba(14,75,54,0.5)] sm:w-[88%] sm:rotate-[-1.1deg] sm:rounded-[16px]">
                <div
                  aria-hidden
                  className="flex items-center gap-2 border-b border-line bg-paper px-3 py-2 sm:px-4 sm:py-2.5"
                >
                  <span className="flex gap-1.5">
                    <span className="size-2 rounded-full bg-line-strong" />
                    <span className="size-2 rounded-full bg-line-strong" />
                    <span className="size-2 rounded-full bg-line-strong" />
                  </span>
                  <span className="mx-auto inline-flex items-center rounded-full border border-line bg-white px-3 py-1 font-heading text-[11px] font-bold leading-none text-ink-soft">
                    greenlist · browse
                  </span>
                </div>
                <Image
                  src="/preview/board-desktop.webp"
                  alt="The GreenList board on a laptop: a search bar and filter sidebar beside rows of neighbor listings."
                  width={2880}
                  height={1800}
                  sizes="(min-width: 1024px) 800px, (min-width: 640px) 82vw, 92vw"
                  className="h-auto w-full"
                />
              </div>

              <div className="absolute bottom-0 right-0 w-[34%] max-w-[170px] rotate-[2deg] sm:w-[23%] sm:max-w-[210px] sm:rotate-[2.4deg]">
                <div className="rounded-[1.4rem] border-[4px] border-ink bg-ink p-0.5 shadow-[0_26px_50px_-18px_rgba(14,75,54,0.65)] sm:rounded-[2rem] sm:border-[6px] sm:p-1">
                  <Image
                    src="/preview/listing-mobile.webp"
                    alt="A GreenList listing on a phone: a free emerald sofa with photos, details, and an Ask for it button."
                    width={1170}
                    height={2532}
                    sizes="(min-width: 640px) 210px, 34vw"
                    className="h-auto w-full rounded-[1.1rem] sm:rounded-[1.55rem]"
                  />
                </div>
              </div>
            </div>

            <figcaption className="mx-auto mt-5 max-w-[560px] text-center text-[13.5px] leading-relaxed text-ink-soft sm:mt-6">
              Real screens from the board: browse on a laptop, a listing on a phone.
            </figcaption>
          </figure>

          <div className="mt-4 flex flex-col gap-2.5 min-[460px]:flex-row min-[460px]:flex-wrap min-[460px]:items-center min-[460px]:justify-center sm:mt-5">
            <Link href="/browse" className={primaryLinkClass}>
              Browse the board
              <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden />
            </Link>
            <Link
              href="/post"
              className={`${secondaryLinkClass} border-line-strong bg-white text-pine hover:border-pine hover:bg-pine-soft focus-visible:outline-pine`}
            >
              <Plus className="size-4" strokeWidth={2.6} aria-hidden />
              Post something
            </Link>
          </div>
        </div>
      </section>

      {/* Contribute: ideas, bugs, donations, GitHub */}
      <ContributeSection />
    </main>
  );
}
