"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bug,
  ExternalLink,
  HeartHandshake,
  Lightbulb,
} from "lucide-react";
import { BackdropShapes } from "@/components/BackdropShapes";
import { FeedbackBoard } from "@/components/FeedbackBoard";
import { GitHubMark } from "@/components/GitHubMark";
import { SUPPORT_CONFIG } from "@/lib/support";

const QUICK_LINK =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-white/[0.07] px-3.5 font-heading text-[13px] font-bold text-white transition-colors hover:border-lime hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime";

const SECTION_ICON =
  "inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-lime text-ink";

const SECTION_TITLE =
  "font-heading text-[1.35rem] font-black leading-tight tracking-[-0.03em] text-white sm:text-[1.5rem]";

export function ContributeSection() {
  const { githubUrl, githubLabel } = SUPPORT_CONFIG;

  return (
    <section
      id="contribute"
      aria-labelledby="contribute-heading"
      className="relative scroll-mt-20 overflow-hidden bg-pine-deep text-white"
    >
      <BackdropShapes variant="contribute" />
      <div className="relative mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="max-w-2xl">
          <h2
            id="contribute-heading"
            className="gl-display text-[2rem] leading-[1.03] text-white sm:text-[2.45rem]"
          >
            Contribute to the <span className="gl-mark">Project</span>
          </h2>
          <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-white/85">
            GreenList is still new, and it&apos;s being built by a really small team. There are a
            few ways you can help: share an idea, report a bug, make a donation, or contribute on
            GitHub. Pick whichever fits.
          </p>
        </div>

        <nav aria-label="Ways to contribute" className="mt-5 flex flex-wrap gap-2">
          <a href="#share-an-idea" className={QUICK_LINK}>
            <Lightbulb className="size-4 text-lime" strokeWidth={2.4} aria-hidden />
            Share an idea
          </a>
          <Link href="/report-bug" className={QUICK_LINK}>
            <Bug className="size-4 text-lime" strokeWidth={2.4} aria-hidden />
            Report a bug
          </Link>
          <a href="#make-a-donation" className={QUICK_LINK}>
            <HeartHandshake className="size-4 text-lime" strokeWidth={2.4} aria-hidden />
            Make a donation
          </a>
          <a href="#github" className={QUICK_LINK}>
            <GitHubMark className="size-4 text-lime" />
            Contribute on GitHub
          </a>
        </nav>

        {/* Share an idea */}
        <section
          id="share-an-idea"
          aria-labelledby="share-an-idea-heading"
          className="mt-8 scroll-mt-24 border-t border-white/15 pt-8"
        >
          <div className="flex items-start gap-3">
            <span className={SECTION_ICON}>
              <Lightbulb className="size-5" strokeWidth={2.3} aria-hidden />
            </span>
            <div>
              <h3 id="share-an-idea-heading" className={SECTION_TITLE}>
                Share an idea
              </h3>
              <p className="mt-1 max-w-2xl text-[14px] leading-relaxed text-white/80">
                Have a suggestion, a new feature, or a small improvement in mind? Post it here and
                like ideas you&apos;d like to see. Sign in to post or like. You can post
                anonymously.
              </p>
            </div>
          </div>
          <FeedbackBoard kind="idea" />
        </section>

        {/* Report a bug (simple card; the board lives on /report-bug) */}
        <section
          id="report-a-bug"
          aria-labelledby="report-a-bug-heading"
          className="mt-10 scroll-mt-24 border-t border-white/15 pt-8"
        >
          <div className="flex flex-col gap-4 rounded-[14px] border border-white/15 bg-white/[0.06] p-4 sm:p-5 md:flex-row md:items-center md:justify-between md:gap-6">
            <div className="flex items-start gap-3">
              <span className={SECTION_ICON}>
                <Bug className="size-5" strokeWidth={2.3} aria-hidden />
              </span>
              <div>
                <h3 id="report-a-bug-heading" className={SECTION_TITLE}>
                  Report a bug
                </h3>
                <p className="mt-1 max-w-xl text-[14px] leading-relaxed text-white/80">
                  Something broken or confusing? Tell us what happened on the bug report page.
                  Sign in to post, and you can post anonymously.
                </p>
              </div>
            </div>
            <Link
              href="/report-bug"
              className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-[8px] bg-white px-5 font-heading text-[13.5px] font-extrabold text-ink transition-colors hover:bg-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime md:w-auto"
            >
              Report a bug
              <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden />
            </Link>
          </div>
          <p className="mt-2.5 text-[12.5px] leading-relaxed text-white/65">
            Found a security problem? Read the{" "}
            <Link
              href="/security"
              className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-lime decoration-2 underline-offset-4 transition-colors hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              responsible disclosure
            </Link>{" "}
            page.
          </p>
        </section>

        {/* Make a donation (compact; details live on /donate) */}
        <section
          id="make-a-donation"
          aria-labelledby="donation-heading"
          className="mt-10 scroll-mt-24 border-t border-white/15 pt-8"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className="flex items-start gap-3">
              <span className={SECTION_ICON}>
                <HeartHandshake className="size-5" strokeWidth={2.3} aria-hidden />
              </span>
              <div>
                <h3 id="donation-heading" className={SECTION_TITLE}>
                  Make a donation
                </h3>
                <p className="mt-1 max-w-[60ch] text-[14px] leading-relaxed text-white/80">
                  GreenList is free to use, and donating is optional. Any amount is very much
                  appreciated ❤️.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <div aria-hidden className="flex items-center gap-1.5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-ink">
                  <Image
                    src="/brand/bmc.svg"
                    alt=""
                    width={22}
                    height={22}
                    className="size-[22px]"
                  />
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-white">
                  <Image
                    src="/brand/gcash.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="size-6"
                  />
                </span>
                <span className="inline-flex h-10 w-[68px] items-center justify-center rounded-[8px] bg-white px-2">
                  <Image
                    src="/brand/gotyme.svg"
                    alt=""
                    width={168}
                    height={42}
                    className="h-[15px] w-auto"
                  />
                </span>
              </div>
              <Link
                href="/donate"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-[8px] bg-white px-4 font-heading text-[13.5px] font-extrabold text-ink transition-colors hover:bg-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
              >
                Donation details
                <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden />
              </Link>
            </div>
          </div>
          <p className="mt-2.5 text-[12.5px] leading-snug text-white/65">
            Buy Me a Coffee, GCash, or GoTyme. Sample details for now.
          </p>
        </section>

        {/* GitHub */}
        <section
          id="github"
          aria-labelledby="github-heading"
          className="mt-10 scroll-mt-24 border-t border-white/15 pt-8"
        >
          <div className="flex flex-col gap-4 rounded-[14px] border border-white/15 bg-white/[0.06] p-4 sm:p-5 md:flex-row md:items-center md:justify-between md:gap-6">
            <div className="flex items-start gap-3">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-ink">
                <GitHubMark className="size-5" />
              </span>
              <div>
                <h3
                  id="github-heading"
                  className="font-heading text-[1.2rem] font-extrabold leading-tight tracking-[-0.02em] text-white"
                >
                  Contribute on GitHub
                </h3>
                <p className="mt-1 max-w-xl text-[13.5px] leading-relaxed text-white/80">
                  Can&apos;t donate? Report bugs, suggest features, or send code on GitHub.
                  GreenList is open source.
                </p>
                <p className="mt-1.5 break-all text-[12.5px] font-semibold text-white/65">
                  {githubLabel}
                </p>
              </div>
            </div>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-[8px] bg-white px-5 font-heading text-[13.5px] font-extrabold text-ink transition-colors hover:bg-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime md:w-auto"
            >
              <GitHubMark className="size-4" />
              View on GitHub
              <ExternalLink className="size-3.5" aria-hidden />
            </a>
          </div>
        </section>
      </div>
    </section>
  );
}
