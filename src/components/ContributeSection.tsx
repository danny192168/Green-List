"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Check,
  Copy,
  ExternalLink,
  HeartHandshake,
  Lightbulb,
  Wallet,
} from "lucide-react";
import { BackdropShapes } from "@/components/BackdropShapes";
import { GitHubMark } from "@/components/GitHubMark";
import { SuggestionsBoard } from "@/components/SuggestionsBoard";
import { copyText } from "@/lib/clipboard";
import { SUPPORT_CONFIG } from "@/lib/support";

type CopyKey = "gcash" | "gotyme";

const QUICK_LINK =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-white/[0.07] px-3.5 font-heading text-[13px] font-bold text-white transition-colors hover:border-lime hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime";

const CARD =
  "flex flex-col rounded-[12px] border border-white/15 bg-white/[0.07] p-4";

const SAMPLE_PILL =
  "rounded-full border border-white/25 px-2.5 py-1 font-heading text-[11px] font-bold leading-none text-white/80";

const COPY_BUTTON =
  "mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] border border-white/25 bg-white/10 px-3 font-heading text-[13px] font-bold text-white transition-colors hover:border-lime hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime";

export function ContributeSection() {
  const [copied, setCopied] = useState<CopyKey | null>(null);
  const { githubUrl, githubLabel, buyMeACoffee, gcash, gotyme } = SUPPORT_CONFIG;
  const anyPlaceholder =
    buyMeACoffee.isPlaceholder || gcash.isPlaceholder || gotyme.isPlaceholder;

  const copyNumber = async (key: CopyKey, number: string) => {
    const ok = await copyText(number);
    if (!ok) return;
    setCopied(key);
    window.setTimeout(() => {
      setCopied((current) => (current === key ? null : current));
    }, 2200);
  };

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
            few ways you can help — share an idea, make a donation, or contribute on GitHub. Pick
            whichever fits.
          </p>
        </div>

        <nav aria-label="Ways to contribute" className="mt-5 flex flex-wrap gap-2">
          <a href="#share-an-idea" className={QUICK_LINK}>
            <Lightbulb className="size-4 text-lime" strokeWidth={2.4} aria-hidden />
            Share an idea
          </a>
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
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
              <Lightbulb className="size-5" strokeWidth={2.3} aria-hidden />
            </span>
            <div>
              <h3
                id="share-an-idea-heading"
                className="font-heading text-[1.35rem] font-black leading-tight tracking-[-0.03em] text-white sm:text-[1.5rem]"
              >
                Share an idea
              </h3>
              <p className="mt-1 max-w-2xl text-[14px] leading-relaxed text-white/80">
                Have a suggestion, a fix, or something that doesn&apos;t make sense yet? Post it
                here and upvote ideas you&apos;d like to see. Sign in to post or vote — you can
                post anonymously.
              </p>
            </div>
          </div>
          <SuggestionsBoard />
        </section>

        {/* Make a donation */}
        <section
          id="make-a-donation"
          aria-labelledby="donation-heading"
          className="mt-10 scroll-mt-24 border-t border-white/15 pt-8"
        >
          <div className="flex items-start gap-3">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
              <HeartHandshake className="size-5" strokeWidth={2.3} aria-hidden />
            </span>
            <div>
              <h3
                id="donation-heading"
                className="font-heading text-[1.35rem] font-black leading-tight tracking-[-0.03em] text-white sm:text-[1.5rem]"
              >
                Make a donation
              </h3>
              <p className="mt-1 max-w-[60ch] text-[14px] leading-relaxed text-white/80">
                GreenList is free to use, and donating is optional. Keeping the site online and
                making it bigger takes funds, and the team behind it is really small — so anything
                you can give is a huge help and very much appreciated. ❤️
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {/* Buy Me a Coffee */}
            <article className={CARD}>
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] bg-ink">
                  <Image
                    src="/brand/bmc.svg"
                    alt=""
                    width={26}
                    height={26}
                    className="size-[26px]"
                  />
                </span>
                {buyMeACoffee.isPlaceholder ? (
                  <span className={SAMPLE_PILL}>Sample</span>
                ) : null}
              </div>
              <h4 className="mt-3 font-heading text-[1.05rem] font-extrabold tracking-[-0.01em] text-white">
                Buy Me a Coffee
              </h4>
              <p className="mt-1 flex-1 text-[13px] leading-relaxed text-white/80">
                A one-off tip for the team. Opens in a new tab.
              </p>
              {buyMeACoffee.isPlaceholder ? (
                <span className="mt-4 inline-flex min-h-12 items-center justify-center rounded-[8px] border border-dashed border-white/30 px-3 font-heading text-[12.5px] font-bold text-white/70">
                  Link goes here soon
                </span>
              ) : (
                <a
                  href={buyMeACoffee.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] bg-lime px-3 font-heading text-[13px] font-extrabold text-ink transition-colors hover:bg-lime-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                >
                  Open Buy Me a Coffee
                  <ExternalLink className="size-4" aria-hidden />
                </a>
              )}
            </article>

            {/* GCash */}
            <article className={CARD}>
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] bg-white">
                  <Image
                    src="/brand/gcash.svg"
                    alt=""
                    width={30}
                    height={30}
                    className="size-[30px]"
                  />
                </span>
                {gcash.isPlaceholder ? <span className={SAMPLE_PILL}>Sample</span> : null}
              </div>
              <h4 className="mt-3 font-heading text-[1.05rem] font-extrabold tracking-[-0.01em] text-white">
                GCash
              </h4>
              <p className="mt-1 text-[13px] leading-relaxed text-white/80">
                Send a tip from your GCash app.
              </p>
              <div className="mt-3 flex-1">
                <p className="font-heading text-[13.5px] font-bold text-white">{gcash.name}</p>
                <p className="mt-0.5 text-[12px] text-white/70">GCash number</p>
                <p className="mt-0.5 font-heading text-[1.1rem] font-black tracking-[0.01em] text-lime">
                  {gcash.number}
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyNumber("gcash", gcash.number)}
                aria-label={
                  copied === "gcash"
                    ? "GCash number copied"
                    : `Copy GCash number ${gcash.number}`
                }
                className={COPY_BUTTON}
              >
                {copied === "gcash" ? (
                  <Check className="size-4 text-lime" strokeWidth={2.8} aria-hidden />
                ) : (
                  <Copy className="size-4" aria-hidden />
                )}
                {copied === "gcash" ? "Copied" : "Copy number"}
              </button>
            </article>

            {/* GoTyme */}
            <article className={CARD}>
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex h-12 w-[104px] shrink-0 items-center justify-center rounded-[10px] bg-white px-2.5">
                  <Image
                    src="/brand/gotyme.svg"
                    alt=""
                    width={168}
                    height={42}
                    className="h-[21px] w-auto"
                  />
                </span>
                {gotyme.isPlaceholder ? <span className={SAMPLE_PILL}>Sample</span> : null}
              </div>
              <h4 className="mt-3 font-heading text-[1.05rem] font-extrabold tracking-[-0.01em] text-white">
                GoTyme
              </h4>
              <p className="mt-1 text-[13px] leading-relaxed text-white/80">
                Bank transfer from your GoTyme app.
              </p>
              <div className="mt-3 flex-1">
                <p className="font-heading text-[13.5px] font-bold text-white">{gotyme.name}</p>
                <p className="mt-0.5 text-[12px] text-white/70">GoTyme account number</p>
                <p className="mt-0.5 font-heading text-[1.1rem] font-black tracking-[0.01em] text-lime">
                  {gotyme.number}
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyNumber("gotyme", gotyme.number)}
                aria-label={
                  copied === "gotyme"
                    ? "GoTyme account number copied"
                    : `Copy GoTyme account number ${gotyme.number}`
                }
                className={COPY_BUTTON}
              >
                {copied === "gotyme" ? (
                  <Check className="size-4 text-lime" strokeWidth={2.8} aria-hidden />
                ) : (
                  <Copy className="size-4" aria-hidden />
                )}
                {copied === "gotyme" ? "Copied" : "Copy number"}
              </button>
            </article>
          </div>

          <p role="status" className="sr-only">
            {copied === "gcash"
              ? "GCash number copied."
              : copied === "gotyme"
                ? "GoTyme account number copied."
                : ""}
          </p>

          {anyPlaceholder ? (
            <p className="mt-3 flex items-start gap-2 text-[12.5px] leading-relaxed text-white/75">
              <Wallet className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden />
              <span>
                Sample details for now. The real donation link and numbers will be swapped in
                before launch.
              </span>
            </p>
          ) : null}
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
                  Can&apos;t donate? You can still help a lot by reporting bugs, sharing ideas as
                  issues, or sending code. GreenList is open on GitHub.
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
